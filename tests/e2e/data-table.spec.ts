import { test, expect, type Page } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

const PATH = '/tools/data-table/';

const axe = (page: Page) =>
  new AxeBuilder({ page }).include('[data-st-demo]').withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa']).analyze();

/** Body row headers, top to bottom. */
const rowNames = (page: Page, id: string) =>
  page.locator(`#${id} tbody tr > th`).allInnerTexts();

test.describe('sortable table tool', () => {
  test.beforeEach(async ({ page }) => {
    await page.emulateMedia({ reducedMotion: 'reduce' });
    const response = await page.goto(PATH, { waitUntil: 'networkidle' });
    expect(response?.status()).toBe(200);
    await expect(page.locator('vite-error-overlay')).toHaveCount(0);
    // The element has upgraded once its headings are buttons and rows are in.
    await expect(page.locator('#st-client tbody tr')).toHaveCount(8);
  });

  test('page passes axe', async ({ page }) => {
    const results = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa']).analyze();
    expect(results.violations).toEqual([]);
  });

  for (const state of ['Loading', 'Empty', 'Error'] as const) {
    test(`${state} state shows its message, hides the rows, and passes axe`, async ({ page }) => {
      await page.getByRole('radio', { name: state }).check();
      const table = page.locator('#st-client');
      await expect(table).toHaveAttribute('state', state.toLowerCase());
      await expect(table.locator(`[slot="${state.toLowerCase()}"]`)).toBeVisible();
      await expect(table.locator('tbody')).toBeHidden();
      await expect(table.locator('table')).toHaveAttribute('aria-busy', String(state === 'Loading'));
      await expect(table.getByRole('button', { name: 'Price' })).toBeDisabled();
      expect((await axe(page)).violations).toEqual([]);
    });
  }

  test('headings sort with the keyboard, set aria-sort, announce, and keep focus', async ({ page }) => {
    const price = page.locator('#st-client').getByRole('button', { name: 'Price' });
    await price.focus();
    await page.keyboard.press('Enter');
    const priceHeader = page.locator('#st-client th[data-key="price"]');
    await expect(priceHeader).toHaveAttribute('aria-sort', 'ascending');
    await expect(page.locator('#st-client th[data-key="procedure"]')).not.toHaveAttribute('aria-sort', /.+/);
    await expect(page.locator('#st-client [data-st-status]')).toHaveText('Sorted by Price, ascending, lowest first.');
    await expect(price).toBeFocused();
    expect((await rowNames(page, 'st-client'))[0]).toBe('Basic metabolic panel');
    // The unlisted price stays last in both directions.
    expect((await rowNames(page, 'st-client')).at(-1)).toBe('Colonoscopy, screening');

    await page.keyboard.press('Space');
    await expect(priceHeader).toHaveAttribute('aria-sort', 'descending');
    const names = await rowNames(page, 'st-client');
    expect(names[0]).toBe('Knee arthroscopy');
    expect(names.at(-1)).toBe('Colonoscopy, screening');
    await expect(page.locator('[data-st-log]')).toContainText('sort-change on the second table (price, descending)');
  });

  test('the server table sorts numbers as numbers', async ({ page }) => {
    await page.locator('#st-server').getByRole('button', { name: 'Lowest' }).click();
    expect(await rowNames(page, 'st-server')).toEqual([
      'Basic metabolic panel',
      'Chest X-ray, two views',
      'MRI, lower back, without contrast',
      'Colonoscopy, screening',
      'Knee arthroscopy',
    ]);
  });

  test('an unlisted row has a disabled toggle; others press', async ({ page }) => {
    const rows = page.locator('#st-client tbody tr');
    const unlisted = rows.filter({ hasText: 'Not listed' });
    await expect(unlisted.getByRole('button', { name: 'Compare' })).toBeDisabled();
    const first = rows.first().getByRole('button', { name: 'Compare' });
    await first.click();
    await expect(first).toHaveAttribute('aria-pressed', 'true');
    await expect(page.locator('[data-st-log]')).toContainText('row-toggle');
  });

  test('retry moves focus to the table, then rows come back', async ({ page }) => {
    await page.getByRole('radio', { name: 'Error' }).check();
    const retry = page.locator('#st-client').getByRole('button', { name: 'Try again' });
    await retry.focus();
    await page.keyboard.press('Enter');
    await expect(page.locator('#st-client table')).toBeFocused();
    await expect(page.locator('#st-client')).toHaveAttribute('state', 'loading');
    await expect(page.locator('#st-client')).toHaveAttribute('state', 'ready');
    await expect(page.locator('#st-client tbody tr')).toHaveCount(8);
    await expect(page.getByRole('radio', { name: 'Ready' })).toBeChecked();
  });

  test('nothing overflows the viewport sideways', async ({ page }) => {
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
    expect(overflow).toBeLessThanOrEqual(0);
  });
});

test.describe('without JavaScript', () => {
  test.use({ javaScriptEnabled: false });

  test('the server table still reads as a table', async ({ page }) => {
    await page.goto(PATH);
    const table = page.locator('#st-server table');
    await expect(table).toBeVisible();
    await expect(table.locator('tbody tr')).toHaveCount(5);
    await expect(table.getByRole('columnheader', { name: 'Lowest' })).toBeVisible();
    // The JS-only instance and its controls are hidden instead of stuck loading.
    await expect(page.locator('#st-client')).toBeHidden();
  });
});

test('dark theme passes contrast in the ready and error states', async ({ page }) => {
  await page.emulateMedia({ colorScheme: 'dark', reducedMotion: 'reduce' });
  await page.goto(PATH, { waitUntil: 'networkidle' });
  await expect(page.locator('#st-client tbody tr')).toHaveCount(8);
  const contrast = async () =>
    (await new AxeBuilder({ page }).include('[data-st-demo]').withRules(['color-contrast']).analyze()).violations
      .flatMap((v) => v.nodes.map((n) => n.target.join(' ')));
  expect(await contrast()).toEqual([]);
  await page.getByRole('radio', { name: 'Error' }).check();
  expect(await contrast()).toEqual([]);
});
