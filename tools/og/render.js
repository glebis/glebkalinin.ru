#!/usr/bin/env node
/* Renders the Open Graph cards for / and /ru/ into source/images/og/.
   Run from the repo root after `npm install`:
     NODE_PATH=$(npm root -g) node tools/og/render.js
   Needs Playwright (global is fine) and network access for the webfonts
   (see template.html). Set CHROME_PATH to use an installed Chrome instead of
   Playwright's bundled Chromium. The headline and credential lines are in
   CARDS; the three labs come from the same data the hero panel uses
   (source/_data/redesign.yml and programs_ru.yml), so re-run this after
   the labs change. Bump the -vN in the file names (and the og_image
   references) when the look changes, so social networks drop their cached copy. */
const fs = require('fs');
const path = require('path');
const { chromium } = require('playwright');

const root = path.resolve(__dirname, '../..');
const yaml = require(require.resolve('js-yaml', { paths: [root] }));
const data = (f) => yaml.load(fs.readFileSync(path.join(root, 'source/_data', f), 'utf8'));

const NBSP = ' ';
const CARDS = [
  { file: 'og-home-en-v2.png', lang: 'en', name: 'Gleb Kalinin', path: '', size: 78,
    headline: `Learning to work with${NBSP}AI through meaningful practice`,
    credential: ['Product lead since 2001', 'Teaching AI since 2022', '500+ participants'],
    panel_title: 'AI labs', labs: data('redesign.yml').labs },
  { file: 'og-home-ru-v2.png', lang: 'ru', name: 'Глеб Калинин', path: '/ru', size: 74,
    headline: `Учимся работать с${NBSP}ИИ через осмысленную практику`,
    credential: ['В продуктах с 2001 года', 'Учу работе с ИИ с 2022-го', '500+ участников'],
    panel_title: 'Лаборатории по ИИ', labs: data('programs_ru.yml').labs },
];

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;');
const template = fs.readFileSync(path.join(__dirname, 'template.html'), 'utf8');
const outDir = path.join(root, 'source/images/og');

(async () => {
  const opts = process.env.CHROME_PATH ? { executablePath: process.env.CHROME_PATH } : {};
  const browser = await chromium.launch(opts);
  const page = await browser.newPage({ viewport: { width: 1200, height: 630 }, deviceScaleFactor: 1 });
  for (const c of CARDS) {
    const labs = c.labs.map((l) =>
      `<li><span class="lab">${esc(l.name)}</span><span class="weeks">${esc(l.weeks)}</span></li>`).join('');
    const vals = { lang: c.lang, size: c.size, name: esc(c.name), headline: esc(c.headline), path: esc(c.path),
      credential: c.credential.map(esc).join('<br>'), panel_title: esc(c.panel_title), labs };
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
