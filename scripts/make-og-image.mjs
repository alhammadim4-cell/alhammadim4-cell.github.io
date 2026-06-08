// Renders public/images/og-cover.svg to a 1200x630 PNG at public/images/og-cover.png
// using the Chromium that ships with @playwright/test. Most social platforms
// (LinkedIn, WhatsApp, Slack) do not render SVG OG images, so a raster copy is
// required. Run: node scripts/make-og-image.mjs  (or: npm run og)
import { chromium } from '@playwright/test';
import { pathToFileURL, fileURLToPath } from 'node:url';
import path from 'node:path';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const svg = path.join(root, 'public', 'images', 'og-cover.svg');
const out = path.join(root, 'public', 'images', 'og-cover.png');

const browser = await chromium.launch();
const page = await browser.newPage({
  viewport: { width: 1200, height: 630 },
  deviceScaleFactor: 1,
});
await page.goto(pathToFileURL(svg).href, { waitUntil: 'networkidle' });
await page.screenshot({ path: out, clip: { x: 0, y: 0, width: 1200, height: 630 } });
await browser.close();
console.log('Wrote', out);
