/**
 * Pure helpers for the <sortable-table> custom element (SortableTable.astro).
 * Framework-free so the element, its tests, and any server template agree on
 * how a cell's value is read, compared, and announced.
 */

export type ColumnType = 'text' | 'number' | 'currency' | 'toggle';
export type SortDirection = 'ascending' | 'descending';
export type TableState = 'ready' | 'loading' | 'empty' | 'error';
export type CellValue = string | number | null;

export const TABLE_STATES: readonly TableState[] = ['ready', 'loading', 'empty', 'error'];

export function isTableState(value: unknown): value is TableState {
  return typeof value === 'string' && (TABLE_STATES as readonly string[]).includes(value);
}

/**
 * Reads a cell's raw value. Server markup puts the machine value in
 * `data-value` ("640") and the display text in the cell ("$640"); an empty
 * `data-value` means no value. Numeric columns fall back to the text with
 * currency symbols and separators removed.
 */
export function parseCellValue(raw: string | null | undefined, type: ColumnType): CellValue {
  if (raw == null) return null;
  const text = raw.trim();
  if (text === '') return null;
  if (type === 'number' || type === 'currency') {
    const n = Number(text.replace(/[^0-9.-]/g, ''));
    return Number.isFinite(n) && /\d/.test(text) ? n : null;
  }
  return text;
}

const collator = new Intl.Collator('en-US', { sensitivity: 'base', numeric: true });

/** Compares two present values. Missing values are handled by sortOrder. */
function compare(a: string | number, b: string | number): number {
  if (typeof a === 'number' && typeof b === 'number') return a - b;
  return collator.compare(String(a), String(b));
}

/**
 * Returns row indices in sorted order. Stable: equal values keep their
 * original order. Missing values always sort last, in either direction, so
 * "Not listed" never jumps to the top of a descending price sort.
 */
export function sortOrder(values: readonly CellValue[], direction: SortDirection): number[] {
  const sign = direction === 'ascending' ? 1 : -1;
  return values
    .map((value, index) => ({ value, index }))
    .sort((a, b) => {
      if (a.value == null && b.value == null) return a.index - b.index;
      if (a.value == null) return 1;
      if (b.value == null) return -1;
      return sign * compare(a.value, b.value) || a.index - b.index;
    })
    .map(({ index }) => index);
}

/** A header press sorts ascending first, then flips. */
export function nextDirection(current: SortDirection | null): SortDirection {
  return current === 'ascending' ? 'descending' : 'ascending';
}

const usd = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 });

/** Display text for a value set from JavaScript. */
export function formatCell(value: CellValue | boolean | undefined, type: ColumnType, nullLabel = 'None'): string {
  if (value == null || typeof value === 'boolean') return nullLabel;
  if (type === 'currency' && typeof value === 'number') return usd.format(value);
  if (type === 'number' && typeof value === 'number') return value.toLocaleString('en-US');
  return String(value);
}

/** What the live region says after a sort. */
export function sortMessage(label: string, direction: SortDirection, type: ColumnType): string {
  const numeric = type === 'number' || type === 'currency';
  const hint = numeric
    ? direction === 'ascending' ? 'lowest first' : 'highest first'
    : direction === 'ascending' ? 'A to Z' : 'Z to A';
  return `Sorted by ${label}, ${direction}, ${hint}.`;
}

/** What the live region says when the table settles on a state. */
export function stateMessage(state: TableState, rowCount: number, slotText = ''): string {
  if (state === 'ready') return `Showing ${rowCount} ${rowCount === 1 ? 'row' : 'rows'}.`;
  return slotText.replace(/\s+/g, ' ').trim();
}
