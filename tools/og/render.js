#!/usr/bin/env node
/* Renders the Open Graph cards for / and /ru/ into source/images/og/.
   Run from the repo root:
     NODE_PATH=$(npm root -g) node tools/og/render.js
   Needs Playwright (global is fine) and network access for the Latin
   webfonts (see template.html). Set CHROME_PATH to use an installed Chrome instead of
   Playwright's bundled Chromium. Edit CARDS to change the text. */
const fs = require('fs');
const path = require('path');
const { chromium } = require('playwright');

const NBSP = '\u00a0';
const CARDS = [
  { file: 'og-home-en.png', lang: 'en', name: 'Gleb Kalinin', path: '',
    headline: `Learning to work with${NBSP}AI through meaningful practice`, size: 96 },
  { file: 'og-home-ru.png', lang: 'ru', name: 'Глеб Калинин', path: '/ru',
    headline: `Учимся работать с${NBSP}ИИ через осмысленную практику`, size: 84 },
];

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;');
const root = path.resolve(__dirname, '../..');
const template = fs.readFileSync(path.join(__dirname, 'template.html'), 'utf8');
const outDir = path.join(root, 'source/images/og');

(async () => {
  const opts = process.env.CHROME_PATH ? { executablePath: process.env.CHROME_PATH } : {};
  const browser = await chromium.launch(opts);
  const page = await browser.newPage({ viewport: { width: 1200, height: 630 }, deviceScaleFactor: 1 });
  for (const c of CARDS) {
    const html = template
      .replace(/{{lang}}/g, c.lang).replace(/{{size}}/g, c.size)
      .replace(/{{name}}/g, esc(c.name)).replace(/{{headline}}/g, esc(c.headline))
      .replace(/{{path}}/g, esc(c.path));
    // Rendered from a file next to the template so its relative font URLs resolve.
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
