import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

test.skip(({ isMobile }) => isMobile, 'The desktop navigation is hidden below md.');

test.beforeEach(async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 800 });
});

test('the header is Work, About, and Résumé, marking the current section', async ({ page }) => {
  await page.goto('/projects/berxi/');
  const nav = page.getByRole('navigation', { name: 'Primary' });
  const links = nav.getByRole('link');
  expect((await links.allTextContents()).map((t) => t.trim())).toEqual(['Case studies', 'About', 'Résumé']);
  await expect(nav.getByRole('button')).toHaveCount(0);
  // Inside a section the link is current but not the page itself.
  await expect(nav.getByRole('link', { name: 'Case studies' })).toHaveAttribute('aria-current', 'true');
  await expect(nav.getByRole('link', { name: 'About' })).not.toHaveAttribute('aria-current');
  const violations = (await new AxeBuilder({ page }).include('.site-header').withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa']).analyze()).violations;
  expect(violations).toEqual([]);
  await nav.getByRole('link', { name: 'About' }).click();
  await expect(page).toHaveURL(/\/about\/$/);
  await expect(nav.getByRole('link', { name: 'About' })).toHaveAttribute('aria-current', 'page');
  await page.goto('/testimonials/');
  await expect(nav.getByRole('link', { name: 'About' })).toHaveAttribute('aria-current', 'true');
  await page.goto('/resume/');
  await expect(nav.getByRole('link', { name: 'Résumé' })).toHaveAttribute('aria-current', 'page');
  await expect(nav.getByRole('link', { name: 'About' })).not.toHaveAttribute('aria-current');
  await page.goto('/blog/');
  await expect(nav.locator('[aria-current]')).toHaveCount(0);
});

test('the footer index lists the case studies and only blog topic sections that exist', async ({ page }) => {
  await page.goto('/');
  const work = page.getByRole('navigation', { name: 'Footer: Case studies' });
  for (const name of [/^VMSpark/, /^Berxi/, /^Rudiment UI/, /^IVFCRYO/, /^Logatot/]) await expect(work.getByRole('link', { name })).toBeVisible();
  await expect(work.getByRole('link', { name: 'All case studies' })).toHaveAttribute('href', '/projects/');
  const learn = page.getByRole('navigation', { name: 'Footer: Learn' });
  await expect(learn.getByRole('link', { name: 'Games' })).toHaveAttribute('href', '/learn/#games');
  await expect(learn.getByRole('link', { name: 'Tools' })).toHaveAttribute('href', '/learn/#tools');
  const anchors = await page.getByRole('navigation', { name: 'Footer: Writing' }).locator('.footer-link').evaluateAll((links) => links.map((a) => (a as HTMLAnchorElement).hash));
  expect(anchors.length).toBeGreaterThan(0);
  await page.goto('/blog/');
  for (const hash of anchors) await expect(page.locator(hash)).toHaveCount(1);
});

test('the footer rules become bass strings only when plucked, by pointer or by key', async ({ page }) => {
  await page.addInitScript(() => {
    const start = AudioBufferSourceNode.prototype.start;
    (window as any).notes = 0;
    AudioBufferSourceNode.prototype.start = function (...args) { (window as any).notes++; return start.apply(this, args); };
  });
  const notes = () => page.evaluate(() => (window as any).notes as number);
  await page.goto('/');
  const footer = page.getByRole('contentinfo');
  const link = footer.getByRole('link', { name: 'Berxi' });
  await link.hover();
  await link.focus();
  expect(await notes()).toBe(0);
  await expect(footer.locator('[data-found]')).toHaveCount(0);
  await footer.locator('[data-string]').first().click();
  // The synth loads on the first pluck, so the note plays a moment later.
  await expect.poll(notes).toBe(1);
  await expect(footer.locator('[data-found]')).toHaveCount(1);
  await link.focus();
  await expect(footer.locator('[data-string]')).toHaveCount(5);
  for (const key of ['e', 'a', 'd', 'g']) await page.keyboard.press(key);
  await expect.poll(notes).toBe(5);
  await expect(footer.locator('[data-found]')).toHaveCount(5);
});
