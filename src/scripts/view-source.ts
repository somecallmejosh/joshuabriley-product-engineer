/**
 * The view-source chip's behavior, loaded the first time someone holds Alt
 * (see ViewSource.astro), so readers who never find it don't download it.
 */
const chip = document.getElementById('vs-chip')!;
const titleEl = chip.querySelector<HTMLElement>('[data-vs-title]')!;
const metaEl = chip.querySelector<HTMLElement>('[data-vs-meta]')!;

let altDown = false;
let currentTarget: HTMLElement | null = null;

function setAlt(active: boolean) {
  altDown = active;
  document.documentElement.classList.toggle('vs-armed', active);
  if (!active) hide();
}

function show(el: HTMLElement, x: number, y: number) {
  const raw = el.dataset.source ?? '';
  const [titleRaw, ...rest] = raw.split(' · ');
  titleEl.textContent = titleRaw.trim();
  metaEl.textContent = rest.join(' · ').trim() || '—';

  chip.removeAttribute('hidden');
  chip.setAttribute('aria-hidden', 'false');
  requestAnimationFrame(() => chip.classList.add('is-on'));
  position(x, y);
  el.classList.add('vs-target');
  if (currentTarget && currentTarget !== el) {
    currentTarget.classList.remove('vs-target');
  }
  currentTarget = el;
}

function hide() {
  chip.classList.remove('is-on');
  chip.setAttribute('aria-hidden', 'true');
  window.setTimeout(() => chip.setAttribute('hidden', ''), 160);
  if (currentTarget) currentTarget.classList.remove('vs-target');
  currentTarget = null;
}

function position(x: number, y: number) {
  // Anchor near the cursor with edge padding.
  const pad = 14;
  const w = chip.offsetWidth || 240;
  const h = chip.offsetHeight || 80;
  let left = x + 18;
  let top = y + 18;
  if (left + w + pad > window.innerWidth) left = x - w - 18;
  if (top + h + pad > window.innerHeight) top = y - h - 18;
  chip.style.transform = `translate(${Math.max(pad, left)}px, ${Math.max(pad, top)}px)`;
}

function onKeydown(e: KeyboardEvent) {
  if ((e.key === 'Alt' || e.altKey) && !altDown) setAlt(true);
}

function onMousemove(e: MouseEvent) {
  if (!altDown && !e.altKey) return;
  if (e.altKey && !altDown) setAlt(true);

  const target = (e.target as HTMLElement | null)?.closest<HTMLElement>('[data-source]');
  if (!target) {
    if (currentTarget) hide();
    return;
  }
  show(target, e.clientX, e.clientY);
}

document.addEventListener('keydown', onKeydown);
document.addEventListener('keyup', (e) => {
  if (e.key === 'Alt') setAlt(false);
});
// Lose Alt when the window loses focus.
window.addEventListener('blur', () => setAlt(false));
document.addEventListener('mousemove', onMousemove);

/** Replay the event that loaded this module, so the first Alt press works. */
export function arm(e: KeyboardEvent | MouseEvent) {
  if (e instanceof MouseEvent) onMousemove(e);
  else onKeydown(e);
}
