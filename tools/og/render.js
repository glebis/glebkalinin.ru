#!/usr/bin/env node
/* Renders the Open Graph cards for / and /ru/ into source/images/og/.
   Run from the repo root after `npm install`:
     NODE_PATH=$(npm root -g) node tools/og/render.js
   Needs Playwright (global is fine) and network access for the webfonts
   (see template.html). Set CHROME_PATH to use an installed Chrome instead of
   Playwright's bundled Chromium. Edit CARDS to change the text. Bump the
   -vN in the file names (and the og_image references) when the look
   changes, so social networks drop their cached copy. */
const fs = require('fs');
const path = require('path');
const { chromium } = require('playwright');

const root = path.resolve(__dirname, '../..');

const NBSP = ' ';
const CARDS = [
  { file: 'og-home-en-v2.png', lang: 'en', path: '', size: 84,
    headline: `Learning to work with${NBSP}AI through meaningful practice` },
  { file: 'og-home-ru-v2.png', lang: 'ru', path: '/ru', size: 78,
    headline: `Учимся работать с${NBSP}ИИ через осмысленную практику` },
];

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;');
const template = fs.readFileSync(path.join(__dirname, 'template.html'), 'utf8');
const outDir = path.join(root, 'source/images/og');

(async () => {
  const opts = process.env.CHROME_PATH ? { executablePath: process.env.CHROME_PATH } : {};
  const browser = await chromium.launch(opts);
  const page = await browser.newPage({ viewport: { width: 1200, height: 630 }, deviceScaleFactor: 1 });
  for (const c of CARDS) {
    const vals = { lang: c.lang, size: c.size, headline: esc(c.headline), path: esc(c.path) };
    const html = template.replace(/{{(\w+)}}/g, (m, k) => (k in vals ? vals[k] : m));
    // Rendered from a file next to the template so its relative URLs resolve.
    const tmp = path.join(__dirname, '.render.html');
    fs.writeFileSync(tmp, html);
    await page.goto('file://' + tmp, { waitUntil: 'networkidle' });
    fs.unlinkSync(tmp);
    await page.evaluate(() => document.fonts.ready);
    const out = path.join(outDir, c.file);
    await page.screenshot({ path: out, clip: { x: 0, y: 0, width: 1200, height: 630 } });
    console.log(out, fs.statSync(out).size, 'bytes');
  }
  await browser.close();
})();
