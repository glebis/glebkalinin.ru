#!/usr/bin/env node
/* Writes the static contact QR codes into source/images/contact/.
   The site never calls a QR service at runtime; rerun this when the email
   or the WhatsApp number in themes/gk-nerd/_config.yml changes:
     NODE_PATH=<dir with node_modules/qrcode> node tools/qr/make.js
   Dark modules on a white tile, so the code scans in the dark theme too. */
const fs = require('fs');
const path = require('path');
const QRCode = require('qrcode');

const root = path.resolve(__dirname, '../..');
const cfg = fs.readFileSync(path.join(root, 'themes/gk-nerd/_config.yml'), 'utf8');
const wa = (cfg.match(/^whatsapp:\s*"?([+\d ]+)"?/m) || [])[1];
const email = (cfg.match(/^email:\s*"?([^"\s#]+)"?/m) || [])[1];
if (!wa || !email) throw new Error('email or whatsapp missing in themes/gk-nerd/_config.yml');

const codes = {
  'qr-email.svg': 'mailto:' + email,
  'qr-whatsapp.svg': 'https://wa.me/' + wa.replace(/\D/g, ''),
};
for (const [file, text] of Object.entries(codes)) {
  QRCode.toString(text, { type: 'svg', errorCorrectionLevel: 'M', margin: 2, color: { dark: '#111111', light: '#ffffff' } }, (err, svg) => {
    if (err) throw err;
    const out = path.join(root, 'source/images/contact', file);
    fs.writeFileSync(out, svg.replace('<svg ', '<svg role="img" '));
    console.log(out, text);
  });
}
