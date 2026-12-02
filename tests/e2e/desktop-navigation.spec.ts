import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

test.skip(({ isMobile }) => isMobile, 'The desktop navigation is hidden below md.');

test.beforeEach(async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 800 });
});

test('the header is Work, About, and Résumé, marking the current section', async ({ page }) => {
  await page.goto('/projects/vmspark/');
  const nav = page.getByRole('navigation', { name: 'Primary' });
  const links = nav.getByRole('link');
  expect((await links.allTextContents()).map((t) => t.trim())).toEqual(['Work', 'About', 'Résumé']);
  await expect(nav.getByRole('button')).toHaveCount(0);
  // Inside a section the link is current but not the page itself.
  await expect(nav.getByRole('link', { name: 'Work' })).toHaveAttribute('aria-current', 'true');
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
  const work = page.getByRole('navigation', { name: 'Footer: Work' });
  for (const name of [/^VMSpark/, /^IVFCRYO/, /^Logatot/, /^Rudiment UI/]) await expect(work.getByRole('link', { name })).toBeVisible();
  await expect(work.getByRole('link', { name: 'All case studies' })).toHaveAttribute('href', '/projects/');
  await expect(page.locator('.site-footer').getByRole('link', { name: /^(Tools|Play)\b/ })).toHaveCount(0);
  const anchors = await page.getByRole('navigation', { name: 'Footer: Writing' }).locator('.footer-link').evaluateAll((links) => links.map((a) => (a as HTMLAnchorElement).hash));
  expect(anchors.length).toBeGreaterThan(0);
  await page.goto('/blog/');
  for (const hash of anchors) await expect(page.locator(hash)).toHaveCount(1);
});
