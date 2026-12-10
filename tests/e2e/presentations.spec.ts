import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

const DECKS = ['/presentations/berxi/', '/presentations/vmspark/', '/presentations/rudiment-ui/', '/presentations/ivfcryo/', '/presentations/logatot/'];
const DECK = DECKS[0];
const visible = '.deck-slide:not([hidden])';

test('a deck is never indexed and /presentations/ has no listing', async ({ page }) => {
  await page.goto(DECK);
  await expect(page.locator('meta[name="robots"]')).toHaveAttribute('content', 'noindex,nofollow');
  const listing = await page.goto('/presentations/');
  expect(listing?.status()).toBe(404);
});

test('keys move through the slides and keep the place in the hash', async ({ page }) => {
  await page.goto(DECK);
  const total = await page.locator('.deck-slide').count();
  expect(total).toBeGreaterThan(1);
  await expect(page.locator(visible)).toHaveCount(1);
  await expect(page.locator(visible)).toHaveAttribute('aria-label', `1 of ${total}`);

  await page.keyboard.press('ArrowRight');
  await expect(page).toHaveURL(/#2$/);
  await expect(page.locator(visible)).toHaveAttribute('aria-label', `2 of ${total}`);
  await expect(page.locator('[data-deck-live]')).toHaveText(`Slide 2 of ${total}`);

  await page.keyboard.press('End');
  await expect(page).toHaveURL(new RegExp(`#${total}$`));
  await page.keyboard.press('ArrowRight');
  await expect(page).toHaveURL(new RegExp(`#${total}$`));
  await page.keyboard.press('Home');
  await expect(page).toHaveURL(/#1$/);

  await page.goto(`${DECK}#5`);
  await expect(page.locator('[data-deck-count]')).toHaveText(`5 / ${total}`);
});

test('the presenter window shows notes and the next slide, and drives the audience view', async ({ context }) => {
  const audience = await context.newPage();
  await audience.goto(`${DECK}#3`);
  const presenter = await context.newPage();
  await presenter.goto(`${DECK}?presenter#3`);

  await expect(presenter.locator('[data-deck-notes]')).not.toBeEmpty();
  await expect(presenter.locator('[data-stage="next"] .deck-slide')).toHaveCount(1);
  await expect(presenter.locator('[data-deck-position]')).toContainText('Slide 3 /');

  await presenter.keyboard.press('ArrowRight');
  await expect(audience).toHaveURL(/#4$/);
});

for (const deck of DECKS) {
  test(`every slide of ${deck} passes WCAG A and AA checks`, async ({ page }) => {
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.goto(deck);
    const total = await page.locator('.deck-slide').count();
    for (let n = 1; n <= total; n++) {
      await page.goto(`${deck}#${n}`);
      await expect(page.locator(visible)).toHaveAttribute('aria-label', `${n} of ${total}`);
      const violations = (await new AxeBuilder({ page }).include('.deck').withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa']).analyze()).violations;
      expect(violations, `slide ${n}`).toEqual([]);
    }
  });
}
