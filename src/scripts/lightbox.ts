/**
 * The image viewer's behavior, loaded the first time someone clicks a zoomable
 * image (see Lightbox.astro), so readers who never zoom don't download it.
 */
const root = document.querySelector<HTMLElement>('[data-lightbox]');

/** Open the viewer on a [data-zoom-src] element. A no-op on pages without the viewer. */
export let openLightbox: (trigger: HTMLElement) => void = () => {};

if (root) {
  const frame = root.querySelector<HTMLElement>('[data-lb-frame]')!;
  const stage = root.querySelector<HTMLElement>('[data-lb-stage]')!;
  const img = root.querySelector<HTMLImageElement>('[data-lb-img]')!;
  const labelEl = root.querySelector<HTMLElement>('[data-lb-label]')!;
  const hintEl = root.querySelector<HTMLElement>('[data-lb-hint]')!;
  const toggle = root.querySelector<HTMLButtonElement>('[data-lb-toggle]')!;
  const toggleText = root.querySelector<HTMLElement>('[data-lb-toggle-text]')!;
  const closers = [...root.querySelectorAll<HTMLElement>('[data-lb-close]')];

  let opener: HTMLElement | null = null;
  let naturalW = 0;

  const focusable = () => [
    toggle,
    ...root.querySelectorAll<HTMLElement>('[data-lb-close]'),
    stage,
  ];

  const setZoom = (on: boolean) => {
    if (on && naturalW) {
      // Cap actual-size at the true pixel width; on small screens that still
      // overflows the stage and pans, which is the point.
      root.style.setProperty('--lb-natural-w', `${naturalW}px`);
      root.setAttribute('data-zoomed', '');
      toggle.setAttribute('aria-pressed', 'true');
      toggleText.textContent = 'Fit';
      hintEl.textContent = 'Drag to pan, or click the image to fit';
    } else {
      root.removeAttribute('data-zoomed');
      toggle.setAttribute('aria-pressed', 'false');
      toggleText.textContent = 'Actual size';
      hintEl.textContent = 'Click the image to zoom, or press Esc to close';
      stage.scrollTo(0, 0);
    }
  };

  const open = (trigger: HTMLElement) => {
    opener = trigger;
    const src = trigger.dataset.zoomSrc!;
    img.src = src;
    img.alt = trigger.dataset.zoomAlt || '';
    labelEl.textContent = trigger.dataset.zoomLabel || '';
    naturalW = 0;
    setZoom(false);

    root.hidden = false;
    document.documentElement.style.setProperty('overflow', 'hidden');
    // Next frame so the open transition runs from the hidden state.
    requestAnimationFrame(() => root.setAttribute('data-open', ''));

    const measure = () => { naturalW = img.naturalWidth; };
    if (img.complete && img.naturalWidth) measure();
    else img.addEventListener('load', measure, { once: true });

    toggle.focus();
  };

  const close = () => {
    root.removeAttribute('data-open');
    root.removeAttribute('data-zoomed');
    document.documentElement.style.removeProperty('overflow');
    const done = () => {
      root.hidden = true;
      img.src = '';
      frame.removeEventListener('transitionend', done);
    };
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduce) done();
    else frame.addEventListener('transitionend', done);
    opener?.focus();
    opener = null;
  };

  openLightbox = open;

  closers.forEach((c) => c.addEventListener('click', close));
  toggle.addEventListener('click', () => setZoom(!root.hasAttribute('data-zoomed')));
  img.addEventListener('click', () => setZoom(!root.hasAttribute('data-zoomed')));

  // Drag-to-pan while zoomed.
  let panning = false;
  let sx = 0, sy = 0, sl = 0, st = 0;
  stage.addEventListener('pointerdown', (e) => {
    if (!root.hasAttribute('data-zoomed')) return;
    panning = true;
    root.setAttribute('data-panning', '');
    sx = e.clientX; sy = e.clientY;
    sl = stage.scrollLeft; st = stage.scrollTop;
    stage.setPointerCapture(e.pointerId);
  });
  stage.addEventListener('pointermove', (e) => {
    if (!panning) return;
    stage.scrollLeft = sl - (e.clientX - sx);
    stage.scrollTop = st - (e.clientY - sy);
  });
  const endPan = () => { panning = false; root.removeAttribute('data-panning'); };
  stage.addEventListener('pointerup', endPan);
  stage.addEventListener('pointercancel', endPan);

  root.addEventListener('keydown', (e) => {
    if (root.hidden) return;
    if (e.key === 'Escape') { e.preventDefault(); close(); return; }
    if (e.key !== 'Tab') return;
    // Focus trap across the toolbar + stage.
    const items = focusable().filter((el) => el.offsetParent !== null || el === stage);
    if (!items.length) return;
    const first = items[0];
    const last = items[items.length - 1];
    const active = document.activeElement as HTMLElement;
    if (e.shiftKey && active === first) { e.preventDefault(); last.focus(); }
    else if (!e.shiftKey && active === last) { e.preventDefault(); first.focus(); }
  });
}
