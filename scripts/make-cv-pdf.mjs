// Renders scripts/cv/cv.html to a print-quality PDF at public/cv/mohammed-al-hammadi-cv.pdf
// using the Chromium that ships with @playwright/test. Run: node scripts/make-cv-pdf.mjs
import { chromium } from '@playwright/test';
import { pathToFileURL, fileURLToPath } from 'node:url';
import { mkdirSync } from 'node:fs';
import path from 'node:path';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const html = path.join(root, 'scripts', 'cv', 'cv.html');
const out = path.join(root, 'public', 'cv', 'mohammed-al-hammadi-cv.pdf');
mkdirSync(path.dirname(out), { recursive: true });

const browser = await chromium.launch();
const page = await browser.newPage();
await page.goto(pathToFileURL(html).href, { waitUntil: 'networkidle' });
await page.pdf({ path: out, printBackground: true, preferCSSPageSize: true });
await browser.close();
console.log('Wrote', out);
