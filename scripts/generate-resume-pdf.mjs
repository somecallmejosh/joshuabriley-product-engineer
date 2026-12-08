/**
 * Print /resume-print/ to public/resume.pdf.
 *
 * Prereq: dev server running on :4321 (Netlify adapter → use `astro dev`,
 * NOT `npm run preview`). Then:  npm run resume:pdf
 *
 * The route is the document; this script only drives Chromium's print path.
 * Margins live in the route's `@page` rule, so `margin: 0` here is deliberate:
 * setting it in both places would compound them.
 *
 * Content for both the route and /resume/ comes from src/lib/resume-data.mjs,
 * which is what keeps the PDF and the page from drifting apart. Re-run this
 * after any edit to that file.
 */
import { chromium } from 'playwright';
import { mkdirSync, statSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, resolve } from 'node:path';

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const OUT = resolve(ROOT, 'public/resume.pdf');
const PREVIEW = resolve(ROOT, 'src/assets/resume/page-1.png');
const URL_ = process.env.RESUME_URL ?? 'http://localhost:4321/resume-print/';

const browser = await chromium.launch();
const page = await browser.newPage({ deviceScaleFactor: 2 });

try {
  const res = await page.goto(URL_, { waitUntil: 'networkidle', timeout: 20_000 });
  if (!res?.ok()) throw new Error(`${URL_} returned ${res?.status() ?? 'no response'}`);

  // The document is authored for paper, so render it in print mode rather than
  // screen mode. Without this, screen-only media rules reach the PDF.
  await page.emulateMedia({ media: 'print' });
  // Self-hosted webfonts: printing before they resolve silently ships fallbacks.
  await page.evaluate(() => document.fonts.ready);

  await page.pdf({
    path: OUT,
    format: 'letter',
    printBackground: true,
    preferCSSPageSize: true,
    margin: { top: '0', right: '0', bottom: '0', left: '0' },
  });

  // The /resume/ hero shows page 1. Screenshots ignore @page, so recreate the
  // letter sheet and its margins (0.62in 0.68in) at 96dpi.
  await page.setViewportSize({ width: 816, height: 1056 });
  await page.addStyleTag({ content: 'body { box-sizing: border-box; width: 816px !important; padding: 0.62in 0.68in !important; }' });
  // End the sheet on a whole line, above the bottom margin.
  await page.evaluate(() => {
    for (const el of document.querySelectorAll('h1, h2, h3, p, li, dt, dd')) {
      if (el.getBoundingClientRect().bottom > 1056 - 60 && !el.querySelector('p, li, h3')) el.style.visibility = 'hidden';
    }
  });
  mkdirSync(dirname(PREVIEW), { recursive: true });
  await page.screenshot({ path: PREVIEW, clip: { x: 0, y: 0, width: 816, height: 1056 } });

  const kb = (statSync(OUT).size / 1024).toFixed(1);
  console.log('✓ src/assets/resume/page-1.png');
  console.log(`✓ public/resume.pdf  (${kb} KB)`);
} finally {
  await browser.close();
}
