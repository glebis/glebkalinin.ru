// POST /api/presentation: email the team-lab presentation to a visitor.
//
// Called by the form on /programs/ and /ru/programs/ (fetch with JSON) and,
// without JavaScript, as a plain form post (answered with a redirect back).
// Sends two emails through Resend's REST API: the presentation link to the
// visitor and a one-line notice to Gleb. Nothing is stored here.
//
// Env (Vercel project settings): RESEND_API_KEY. Optional: PRESENTATION_DRY_RUN=1
// to validate and log without sending (local testing).

const SITE = 'https://glebkalinin.com';
const FROM = 'Gleb Kalinin <gleb@salient.community>';
const REPLY_TO = 'gleb@salient.community'; // visitors' replies
const NOTIFY = 'glebis@gmail.com';         // one-line notice per request
const PDF = SITE + '/team-lab/gleb-kalinin-team-lab.pdf';
const WEB = SITE + '/team-lab/';
const PDF_NAME = 'Gleb Kalinin - AI team lab.pdf';
const CALL = 'https://cal.com/kalinin/team-lab';
const ALLOWED_ORIGINS = [SITE, 'https://www.glebkalinin.com', 'http://127.0.0.1:4001', 'http://localhost:4001'];
const EMAIL_RE = /^[^\s@<>()",;:]+@[^\s@<>()",;:]+\.[^\s@<>()",;:]{2,}$/;

// Minimal HTML version: paragraphs, one clear booking link styled as a button,
// signature. Plain text stays as the fallback (and for the duplicate guard).
function page(paras, cta, name, site) {
  const p = 'margin:0 0 16px;font:16px/1.5 -apple-system,Segoe UI,Helvetica,Arial,sans-serif;color:#0a0a0a';
  return '<div style="max-width:560px">' + paras.map(t => '<p style="' + p + '">' + t + '</p>').join('') +
    '<p style="margin:8px 0 24px"><a href="' + cta.href + '" style="display:inline-block;padding:12px 20px;background:#0a0a0a;color:#ffffff;text-decoration:none;font:600 15px/1.2 -apple-system,Segoe UI,Helvetica,Arial,sans-serif">' + cta.label + '</a></p>' +
    '<p style="' + p + '">' + name + '<br><a href="https://' + site + '" style="color:#0a0a0a">' + site + '</a></p></div>';
}

const COPY = {
  en: {
    subject: 'AI team lab: the presentation',
    text: (pdf, web, call) =>
      'Hello,\n\nthe presentation of the AI team lab is attached as a PDF. You can also download it here:\n' + pdf +
      '\n\nThe same in the browser: ' + web +
      '\n\nIf you want to talk about your team and its tasks, book a 30-minute call: ' + call +
      ' or just reply to this email.\n\nGleb Kalinin\nglebkalinin.com/programs',
    html: (pdf, web, call) => page([
      'Hello,',
      'the presentation of the AI team lab is attached as a PDF. You can also <a href="' + pdf + '">download it</a> or <a href="' + web + '">open it in the browser</a>.',
      'If you want to talk about your team and its tasks, book a call. Or just reply to this email.',
    ], { href: call, label: 'Book a 30-minute call' }, 'Gleb Kalinin', 'glebkalinin.com/programs'),
    back: '/programs/',
  },
  ru: {
    subject: 'Лаборатория ИИ для команды: презентация',
    text: (pdf, web, call) =>
      'Здравствуйте!\n\nПрезентация лаборатории ИИ для команды (на английском) во вложении. Её же можно скачать по ссылке:\n' + pdf +
      '\n\nВ браузере: ' + web +
      '\n\nЕсли хотите обсудить вашу команду и её задачи, запишитесь на 30-минутный созвон: ' + call +
      ' или просто ответьте на это письмо.\n\nГлеб Калинин\nglebkalinin.com/ru/programs',
    html: (pdf, web, call) => page([
      'Здравствуйте!',
      'Презентация лаборатории ИИ для команды (на английском) во вложении. Её также можно <a href="' + pdf + '">скачать</a> или <a href="' + web + '">открыть в браузере</a>.',
      'Если хотите обсудить вашу команду и её задачи, запишитесь на созвон. Или просто ответьте на это письмо.',
    ], { href: call, label: 'Записаться на 30-минутный созвон' }, 'Глеб Калинин', 'glebkalinin.com/ru/programs'),
    back: '/ru/programs/',
  },
};

async function readBody(req) {
  if (req.body && typeof req.body === 'object') return req.body;
  if (typeof req.body === 'string') {
    try { return JSON.parse(req.body); } catch (e) { return Object.fromEntries(new URLSearchParams(req.body)); }
  }
  return {};
}

async function send(payload, key, idempotencyKey) {
  const r = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: { Authorization: 'Bearer ' + key, 'Content-Type': 'application/json', 'Idempotency-Key': idempotencyKey },
    body: JSON.stringify(payload),
  });
  if (!r.ok) throw new Error('Resend ' + r.status + ': ' + (await r.text()).slice(0, 200));
}

module.exports = async function handler(req, res) {
  if (req.method !== 'POST') { res.setHeader('Allow', 'POST'); return res.status(405).json({ ok: false }); }

  const origin = req.headers.origin;
  if (origin && !ALLOWED_ORIGINS.includes(origin)) return res.status(403).json({ ok: false, error: 'origin' });

  const body = await readBody(req);
  const lang = body.lang === 'ru' ? 'ru' : 'en';
  const c = COPY[lang];
  const wantsJson = (req.headers.accept || '').includes('application/json');
  const reply = (status, data) => wantsJson
    ? res.status(status).json(data)
    : res.writeHead(303, { Location: c.back + '?presentation=' + (data.ok ? 'sent' : 'error') + '#get-presentation' }).end();

  // Honeypot: bots fill every field; people never see this one.
  if (body.website) return reply(200, { ok: true });

  const email = String(body.email || '').trim();
  if (email.length > 254 || !EMAIL_RE.test(email)) return reply(400, { ok: false, error: 'email' });

  const key = process.env.RESEND_API_KEY;
  const day = new Date().toISOString().slice(0, 10);
  // Same address + same email content on the same day = one send (double clicks,
  // retries). A content change (new copy, new PDF name) gets a fresh key, so it
  // never collides with an earlier request (Resend answers 409 to that).
  const idem = 'presentation-' + day + '-' + require('crypto').createHash('sha256')
    .update([email.toLowerCase(), lang, c.subject, c.text(PDF, WEB, CALL), c.html(PDF, WEB, CALL), PDF_NAME].join('\n')).digest('base64url').slice(0, 32);

  if (process.env.PRESENTATION_DRY_RUN === '1') {
    console.log('[presentation] dry run', { email, lang });
    return reply(200, { ok: true, dryRun: true });
  }
  if (!key) { console.error('[presentation] RESEND_API_KEY missing'); return reply(500, { ok: false, error: 'config' }); }

  try {
    // Resend fetches the attachment from the site (path = public URL).
    await send({ from: FROM, to: [email], reply_to: REPLY_TO, subject: c.subject, text: c.text(PDF, WEB, CALL), html: c.html(PDF, WEB, CALL),
      attachments: [{ filename: PDF_NAME, path: PDF, content_type: 'application/pdf' }] }, key, idem);
  } catch (e) {
    console.error('[presentation] send failed', e.message);
    return reply(502, { ok: false, error: 'send' });
  }
  // The notice to Gleb must not turn a delivered presentation into an error.
  try {
    await send({ from: FROM, to: [NOTIFY], reply_to: email, subject: 'Presentation requested: ' + email,
      text: email + ' asked for the team-lab presentation (' + lang + ', ' + day + ').' }, key, idem + '-notice');
  } catch (e) { console.error('[presentation] notice failed', e.message); }

  return reply(200, { ok: true });
};
