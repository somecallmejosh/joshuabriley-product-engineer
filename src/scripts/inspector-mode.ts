/**
 * Inspector mode's behavior, loaded the first time someone enters the code
 * (see InspectorMode.astro), so readers who never find it don't download it.
 */
const html = document.documentElement;
const toast = document.getElementById('inspector-toast');

function setActive(active: boolean) {
  if (active) {
    html.setAttribute('data-inspector', '');
    toast?.removeAttribute('hidden');
    toast?.setAttribute('aria-hidden', 'false');
    // Next frame, so the CSS transition runs.
    requestAnimationFrame(() => toast?.classList.add('is-on'));
  } else {
    toast?.classList.remove('is-on');
    toast?.setAttribute('aria-hidden', 'true');
    // Hide after the transition.
    window.setTimeout(() => toast?.setAttribute('hidden', ''), 240);
    html.removeAttribute('data-inspector');
  }
}

export function toggleInspector() {
  setActive(!html.hasAttribute('data-inspector'));
}

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && html.hasAttribute('data-inspector')) setActive(false);
});
toast?.querySelector<HTMLButtonElement>('[data-ix-close]')?.addEventListener('click', () => setActive(false));
