/**
 * <sortable-table>: a native custom element that enhances a plain <table>.
 *
 * Light DOM on purpose: the table is the page's own markup, so it renders and
 * reads without JavaScript, server templates (Django, Rails, htmx partials)
 * can send it as-is, and the page's styles reach it. Frameworks drive it
 * through properties instead.
 *
 * Markup contract (all in the element's light DOM):
 *   <table> whose <th scope="col" data-key data-type> cells describe the
 *     columns. data-type is text | number | currency | toggle. data-null
 *     labels a missing value ("Not listed"). data-label names a toggle button.
 *   [slot="loading" | "empty" | "error"] children, shown for that state.
 *   [data-st-retry] inside the error slot fires `retry`.
 *   [data-st-status] is the polite live region (created if missing).
 *
 * Attributes: state = ready | loading | empty | error (reflected).
 * Properties: rows (array of objects keyed by column), state.
 * Methods: sort(key, direction?).
 * Events (bubble): sort-change {key, direction}, row-toggle {key, row,
 *   pressed}, retry.
 */
import {
  type CellValue,
  type ColumnType,
  type SortDirection,
  type TableState,
  formatCell,
  isTableState,
  nextDirection,
  parseCellValue,
  sortMessage,
  sortOrder,
  stateMessage,
} from './sortable-table';

export type TableRow = Record<string, CellValue | boolean>;

interface Column {
  th: HTMLTableCellElement;
  index: number;
  key: string;
  type: ColumnType;
  label: string;
  nullLabel: string;
}

let uid = 0;

export class SortableTableElement extends HTMLElement {
  static observedAttributes = ['state'];

  #rows: TableRow[] | null = null;
  #rowData = new WeakMap<HTMLTableRowElement, TableRow>();
  #sortKey: string | null = null;
  #sortDirection: SortDirection | null = null;
  #ready = false;
  #quiet = false;
  #id = `st-${++uid}`;

  connectedCallback() {
    if (this.#ready) return;
    this.#ready = true;
    this.#quiet = true;
    this.#status();
    this.#upgradeHeaders();
    this.addEventListener('click', this.#onClick);
    // A framework may set `rows` before this element is defined; that value
    // sits on the instance and would shadow the setter, so re-apply it.
    this.#upgradeProperty('state');
    this.#upgradeProperty('rows');
    if (this.#rows) this.rows = this.#rows;
    this.#applyState(false);
    // Nothing is announced while the page loads; only later changes are.
    this.#quiet = false;
  }

  disconnectedCallback() {
    this.removeEventListener('click', this.#onClick);
    this.#ready = false;
  }

  attributeChangedCallback(_name: string, previous: string | null, next: string | null) {
    if (this.#ready && previous !== next) this.#applyState(true);
  }

  get state(): TableState {
    const value = this.getAttribute('state');
    return isTableState(value) ? value : 'ready';
  }

  set state(value: TableState) {
    this.setAttribute('state', isTableState(value) ? value : 'ready');
  }

  get rows(): TableRow[] {
    return this.#rows ?? [];
  }

  /** Renders the rows into <tbody>. An empty array shows the empty slot. */
  set rows(value: TableRow[]) {
    this.#rows = Array.isArray(value) ? value : [];
    if (!this.isConnected || !this.#ready) return;
    this.#renderRows();
    if (this.#sortKey && this.#sortDirection) this.#reorder(this.#sortKey, this.#sortDirection);
    const state: TableState = this.#rows.length ? 'ready' : 'empty';
    if (this.state === state) this.#applyState(true);
    else this.state = state;
  }

  /** Sorts by a column. Without a direction it flips the current one. */
  sort(key: string, direction?: SortDirection) {
    const column = this.#columns().find((c) => c.key === key && c.type !== 'toggle');
    if (!column) return;
    const dir = direction ?? nextDirection(this.#sortKey === key ? this.#sortDirection : null);
    this.#reorder(key, dir);
    this.#announce(sortMessage(column.label, dir, column.type));
    this.dispatchEvent(new CustomEvent('sort-change', { bubbles: true, detail: { key, direction: dir } }));
  }

  get #table() {
    return this.querySelector('table');
  }

  get #tbody() {
    const table = this.#table;
    if (!table) return null;
    return table.tBodies[0] ?? table.appendChild(document.createElement('tbody'));
  }

  #upgradeProperty(name: 'rows' | 'state') {
    if (Object.prototype.hasOwnProperty.call(this, name)) {
      const value = (this as unknown as Record<string, unknown>)[name];
      delete (this as unknown as Record<string, unknown>)[name];
      (this as unknown as Record<string, unknown>)[name] = value;
    }
  }

  #columns(): Column[] {
    const row = this.#table?.tHead?.rows[0];
    if (!row) return [];
    return Array.from(row.cells).flatMap((th, index) => {
      const key = th.dataset.key;
      if (!key) return [];
      const type = (th.dataset.type ?? 'text') as ColumnType;
      const label = (th.querySelector('[data-st-label]')?.textContent ?? th.textContent ?? '').trim();
      return [{ th, index, key, type, label, nullLabel: th.dataset.null ?? 'None' }];
    });
  }

  /** Wraps each sortable heading in a button; the heading cell keeps aria-sort. */
  #upgradeHeaders() {
    for (const column of this.#columns()) {
      const { th, type, key } = column;
      if (type === 'toggle' || th.querySelector('.st-sort')) continue;
      const button = document.createElement('button');
      button.type = 'button';
      button.className = 'st-sort';
      button.dataset.stSort = key;
      const label = document.createElement('span');
      label.dataset.stLabel = '';
      label.append(...Array.from(th.childNodes));
      const mark = document.createElement('span');
      mark.className = 'st-sort-mark';
      mark.setAttribute('aria-hidden', 'true');
      button.append(label, mark);
      th.append(button);
      const sorted = th.getAttribute('aria-sort');
      // Server markup may arrive already sorted; trust its aria-sort.
      if (sorted === 'ascending' || sorted === 'descending') {
        this.#sortKey = key;
        this.#sortDirection = sorted;
      }
    }
  }

  #renderRows() {
    const tbody = this.#tbody;
    if (!tbody) return;
    const columns = this.#columns();
    const headerKey = columns.find((c) => c.th.hasAttribute('data-row-header'))?.key ?? columns[0]?.key;
    const fragment = document.createDocumentFragment();
    this.rows.forEach((row, r) => {
      const tr = document.createElement('tr');
      const described: string[] = [];
      for (const column of columns) {
        const value = row[column.key];
        const cell = document.createElement(column.key === headerKey ? 'th' : 'td');
        if (column.key === headerKey) cell.setAttribute('scope', 'row');
        if (column.type === 'toggle') {
          const button = document.createElement('button');
          button.type = 'button';
          button.className = 'st-toggle';
          button.dataset.stToggle = column.key;
          button.textContent = column.th.dataset.label ?? column.label;
          button.setAttribute('aria-pressed', String(value === true));
          button.disabled = value == null;
          button.setAttribute('aria-describedby', described.join(' '));
          cell.append(button);
        } else {
          const plain = typeof value === 'boolean' ? null : value ?? null;
          cell.id = `${this.#id}-${r}-${column.key}`;
          cell.dataset.value = plain == null ? '' : String(plain);
          cell.textContent = formatCell(plain, column.type, column.nullLabel);
          if (plain == null) cell.classList.add('st-missing');
          if (column.type === 'number' || column.type === 'currency') cell.classList.add('st-num');
          described.push(cell.id);
        }
        tr.append(cell);
      }
      this.#rowData.set(tr, row);
      fragment.append(tr);
    });
    tbody.replaceChildren(fragment);
  }

  /** Moves the existing row elements, so server markup and listeners survive. */
  #reorder(key: string, direction: SortDirection) {
    const column = this.#columns().find((c) => c.key === key);
    const tbody = this.#tbody;
    if (!column || !tbody) return;
    const trs = Array.from(tbody.rows);
    const values = trs.map((tr) => {
      const cell = tr.cells[column.index] as HTMLElement | undefined;
      return parseCellValue(cell?.dataset.value ?? cell?.textContent, column.type);
    });
    tbody.append(...sortOrder(values, direction).map((i) => trs[i]));
    for (const c of this.#columns()) {
      if (c.key === key) c.th.setAttribute('aria-sort', direction);
      else c.th.removeAttribute('aria-sort');
    }
    this.#sortKey = key;
    this.#sortDirection = direction;
  }

  #applyState(announce: boolean) {
    const state = this.state;
    const table = this.#table;
    table?.setAttribute('aria-busy', String(state === 'loading'));
    // Sorting rows that aren't shown would only confuse; the buttons rest.
    this.querySelectorAll<HTMLButtonElement>('.st-sort').forEach((button) => {
      button.disabled = state !== 'ready';
    });
    if (!announce) return;
    const slot = this.querySelector<HTMLElement>(`:scope > [slot="${state}"]`);
    const rowCount = this.#tbody?.rows.length ?? 0;
    this.#announce(stateMessage(state, rowCount, slot?.dataset.announce ?? slot?.textContent ?? ''));
  }

  #status() {
    let status = this.querySelector<HTMLElement>(':scope > [data-st-status]');
    if (!status) {
      status = document.createElement('p');
      status.dataset.stStatus = '';
      status.setAttribute('role', 'status');
      this.append(status);
    }
    return status;
  }

  #announce(message: string) {
    if (this.#quiet) return;
    const status = this.#status();
    // Clear first so the same message (two sorts on one column) is read again.
    status.textContent = '';
    requestAnimationFrame(() => {
      status.textContent = message;
    });
  }

  #onClick = (event: Event) => {
    const target = event.target as HTMLElement;
    const sortButton = target.closest<HTMLButtonElement>('[data-st-sort]');
    if (sortButton && !sortButton.disabled) {
      this.sort(sortButton.dataset.stSort!);
      return;
    }
    const toggle = target.closest<HTMLButtonElement>('[data-st-toggle]');
    if (toggle && !toggle.disabled) {
      const pressed = toggle.getAttribute('aria-pressed') !== 'true';
      toggle.setAttribute('aria-pressed', String(pressed));
      const tr = toggle.closest('tr');
      const row = tr ? this.#rowData.get(tr) : undefined;
      const key = toggle.dataset.stToggle!;
      if (row) row[key] = pressed;
      this.dispatchEvent(new CustomEvent('row-toggle', { bubbles: true, detail: { key, row, pressed } }));
      return;
    }
    if (target.closest('[data-st-retry]')) {
      // The retry button is about to disappear with the error slot, so focus
      // goes to the table instead of falling back to the page.
      const table = this.#table;
      if (table) {
        table.tabIndex = -1;
        table.focus();
      }
      this.dispatchEvent(new CustomEvent('retry', { bubbles: true }));
    }
  };
}

if (!customElements.get('sortable-table')) {
  customElements.define('sortable-table', SortableTableElement);
}

declare global {
  interface HTMLElementTagNameMap {
    'sortable-table': SortableTableElement;
  }
}
