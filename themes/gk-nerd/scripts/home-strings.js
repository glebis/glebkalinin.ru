/* global hexo */
'use strict';

/**
 * Interface strings shared by the two front pages (/ and /ru/) and the two
 * programs pages (/programs/ and /ru/programs/): the nav, the hero and offer
 * buttons and the contact block. Section copy stays in index.ejs (English)
 * and source/ru/index.md (Russian).
 *
 *   home_strings('en' | 'ru')
 */
const STRINGS = {
  en: {
    home: '/',
    programs: '/programs/',
    other_lang: { label: 'по-русски', lang: 'ru', home: '/ru/', programs: '/ru/programs/' },
    nav_label: 'Main',
    wordmark: 'Gleb Kalinin',
    nav: [
      ['programs', 'programs'],
      ['#consulting', 'consulting'],
      ['#mentoring', 'mentoring'],
      ['#products', 'products'],
      ['#humane', 'method'],
      ['#about', 'about'],
    ],
    write: 'Write to me',
    see_programs: 'See the programs',
    mail_subject: { consulting: 'Consulting', mentoring: 'Mentoring', programs: 'Programs', company: 'A program for my company' },
    contact: {
      title: 'Let’s talk',
      lede: 'Tell me what you’re working on: a product your company wants to build, a team that wants to work with agents, or a project of your own. Write by email, WhatsApp or Telegram, and we’ll find the right format.',
      email: 'Email',
      whatsapp: 'WhatsApp',
      telegram: 'Telegram',
      book: 'Book a call',
      qr_show: 'Show QR codes',
      qr_hide: 'Hide QR codes',
      scan: 'Scan with your phone',
      more: 'Also on',
      place: 'Berlin, Germany',
    },
    read_more: 'Read more',
    join: 'Next cohort',
    details: 'Slides and details',
    menu: 'Menu',
    contacts: 'contacts',
    join_cta: 'Join the next cohort',
    book_cta: 'Book a 30-minute call',
    program_details: 'Program details',
    work_cta: 'Work with me',
    discuss_cta: 'Discuss your task',
    live_online: 'Live online',
    ask: 'Ask me a question',
    signup: 'Sign up',
    panel_title: 'AI labs',
    credential: 'Product lead since 2001 · teaching AI since 2022, 500+ participants',
    portrait_alt: 'Gleb Kalinin',
  },
  ru: {
    home: '/ru/',
    programs: '/ru/programs/',
    other_lang: { label: 'English', lang: 'en', home: '/', programs: '/programs/' },
    nav_label: 'Основная навигация',
    wordmark: 'Глеб Калинин',
    nav: [
      ['programs', 'программы'],
      ['#consulting', 'консалтинг'],
      ['#mentoring', 'менторинг'],
      ['#products', 'продукты'],
      ['#humane', 'метод'],
      ['#about', 'обо мне'],
    ],
    write: 'Написать мне',
    see_programs: 'Смотреть программы',
    mail_subject: { consulting: 'Консалтинг', mentoring: 'Менторинг', programs: 'Программы', company: 'Программа для компании' },
    contact: {
      title: 'Давайте поговорим',
      lede: 'Расскажите, над чем работаете: продукт, который хочет сделать ваша компания, команда, которая хочет работать с агентами, или собственный проект. Пишите на почту, в WhatsApp или Telegram, и мы подберём подходящий формат.',
      email: 'Почта',
      whatsapp: 'WhatsApp',
      telegram: 'Telegram',
      book: 'Созвониться',
      qr_show: 'Показать QR-коды',
      qr_hide: 'Скрыть QR-коды',
      scan: 'Наведите камеру телефона',
      more: 'Ещё',
      place: 'Берлин',
    },
    read_more: 'Читать дальше',
    join: 'Ближайший поток',
    details: 'Слайды и подробности',
    menu: 'Меню',
    contacts: 'контакты',
    join_cta: 'Записаться в поток',
    book_cta: 'Записаться на 30-минутный созвон',
    program_details: 'Подробнее о программе',
    work_cta: 'Работать со мной',
    discuss_cta: 'Обсудить вашу задачу',
    live_online: 'Вживую онлайн',
    ask: 'Задать вопрос',
    signup: 'Записаться',
    panel_title: 'Лаборатории по ИИ',
    credential: 'В продуктах с 2001 года · учу работе с ИИ с 2022-го, больше 500 участников',
    portrait_alt: 'Глеб Калинин',
  },
};

hexo.extend.helper.register('home_strings', function (lang) {
  return STRINGS[lang === 'ru' ? 'ru' : 'en'];
});

/* mailto link with a subject line, e.g. mail_to('a@b.c', 'Consulting'). */
hexo.extend.helper.register('mail_to', function (email, subject) {
  return 'mailto:' + email + (subject ? '?subject=' + encodeURIComponent(subject) : '');
});

/* The page's language as a BCP-47 tag for <html lang> and og:locale.
   1. front matter `lang:` when the page sets one;
   2. otherwise the text itself: mostly Cyrillic → ru, German markers → de,
      other Latin text → en;
   3. pages with no text of their own (archives, tag lists) → the site
      default (config.language, "ru"). */
hexo.extend.helper.register('page_lang', function (page) {
  const fm = /^---[\s\S]*?^lang:\s*["']?([A-Za-z-_]+)/m.exec(page.raw || '');
  if (fm) return fm[1].replace('_', '-');
  const text = String(page.content || '').replace(/<[^>]+>/g, ' ').replace(/&[a-z#0-9]+;/gi, ' ');
  const cyr = (text.match(/[Ѐ-ӿ]/g) || []).length;
  const lat = (text.match(/[A-Za-z]/g) || []).length;
  if (cyr + lat < 40) return String([].concat(this.config.language)[0] || 'ru').replace('_', '-');
  if (cyr > lat * 0.5) return 'ru';
  if (/[äöüß]/i.test(text) && /\b(und|der|die|das|nicht)\b/i.test(text)) return 'de';
  return 'en';
});
