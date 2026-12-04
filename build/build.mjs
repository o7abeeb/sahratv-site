import crypto from 'node:crypto';
// node build/build.mjs → writes every page, sitemap.xml and llms.txt from build/content.mjs.
import fs from 'node:fs';
import path from 'node:path';
import { ui, pages, legal, test, TEST, UPDATED } from './content.mjs';

const root = path.resolve(path.dirname(new URL(import.meta.url).pathname.replace(/^\/(\w:)/, '$1')), '..');
const SITE = 'https://sahratv.app';
const url = (lang, slug = '') => `${SITE}${lang === 'en' ? '/en' : ''}/${slug ? slug + '/' : ''}`;
const href = (lang, slug = '') => `${lang === 'en' ? '/en' : ''}/${slug ? slug + '/' : ''}`;
const strip = (s) => s.replace(/<[^>]+>/g, '');
const esc = (s) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');
const written = [];
// Content hash per asset, so a new deploy never pairs fresh HTML with a cached stylesheet or script.
const ver = (f) => crypto.createHash('sha1').update(fs.readFileSync(path.join(root, 'assets', f))).digest('hex').slice(0, 8);
const V = { css: ver('style.css'), consent: ver('consent.js'), site: ver('site.js') };
function write(rel, html) {
  const p = path.join(root, rel);
  fs.mkdirSync(path.dirname(p), { recursive: true });
  fs.writeFileSync(p, html);
  written.push(rel);
}

const I = {
  live: '<path d="M4 7h16v11H4zM8 3l4 4 4-4"/>', grid: '<path d="M4 4h7v7H4zm9 0h7v7h-7zM4 13h7v7H4zm9 0h7v7h-7z"/>',
  list: '<path d="M4 6h16M4 12h16M4 18h10"/>', clock: '<path d="M12 3a9 9 0 1 1 0 18 9 9 0 0 1 0-18zm0 4v5l3 2"/>',
  lock: '<path d="M6 11h12v9H6zm2.5 0V8a3.5 3.5 0 0 1 7 0v3"/>', cast: '<path d="M3 18.5A2.5 2.5 0 0 1 5.5 21M3 14.5a6.5 6.5 0 0 1 6.5 6.5M3 10.5A10.5 10.5 0 0 1 13.5 21M3 7V5a1 1 0 0 1 1-1h16a1 1 0 0 1 1 1v14a1 1 0 0 1-1 1h-4"/>',
  search: '<path d="M11 4a7 7 0 1 1 0 14 7 7 0 0 1 0-14zm5.2 12.2L21 21"/>', sound: '<path d="M4 9h4l5-4v14l-5-4H4zm12.5-.5a5 5 0 0 1 0 7"/>',
  shield: '<path d="M12 3 4 6v6c0 5 3.5 8 8 9 4.5-1 8-4 8-9V6z"/>', check: '<path d="m5 12.5 4.5 4.5L19 7"/>',
  tv: '<path d="M3 5h18v12H3zM8 21h8"/>', atv: '<path d="M3 5h18v12H3zm6 16h6M10 9v4l3.5-2z"/>',
  phone: '<path d="M7 2h10a1 1 0 0 1 1 1v18a1 1 0 0 1-1 1H7a1 1 0 0 1-1-1V3a1 1 0 0 1 1-1zm4 17h2"/>',
  apple: '<path d="M15.5 3c.2 1.4-.4 2.7-1.3 3.6-.9.9-2.2 1.4-3.3 1.2-.2-1.3.4-2.6 1.3-3.5.9-.9 2.2-1.4 3.3-1.3zM19 16.6c-.6 1.3-.9 1.9-1.7 3-1.1 1.6-2.6 3.5-4.5 3.5-1.7 0-2.1-1.1-4.4-1.1s-2.8 1.1-4.4 1.1"/>',
  dl: '<path d="M12 4v11m-5-5 5 5 5-5M5 20h14"/>',
  mail: '<path d="M3 6h18v12H3zm0 0 9 7 9-7"/>', up: '<path d="M12 19V5m-6 6 6-6 6 6"/>',
};
const svg = (k, w = 1.9) => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="${w}" stroke-linecap="round">${I[k]}</svg>`;

/* ---------- home copy ---------- */
const home = {
  ar: {
    title: 'سهرة Sahra: مشغل IPTV لتلفزيون سامسونج وأندرويد تي في والجوال | Xtream Codes و M3U',
    description: 'سهرة (Sahra) مشغّل IPTV مجاني وبدون إعلانات لشاشات سامسونج الذكية وأندرويد تي في والجوال. يدعم Xtream Codes وروابط M3U، دليل البرامج EPG، المشاهدة المتعددة، وضع الأطفال، Chromecast وواجهة عربية كاملة.',
    ogTitle: 'سهرة: مشغّل IPTV احترافي لكل شاشاتك',
    eyebrow: 'مشغّل IPTV عربي بأسلوب منصات البث',
    h1: 'سهرتك على <span class="grad-text">كل الشاشات</span>، بجودة تليق بك',
    lead: 'سهرة مشغّل IPTV سريع وأنيق لتلفزيون سامسونج وأندرويد تي في والجوال. أضف اشتراك Xtream Codes أو رابط M3U، واستمتع بالقنوات المباشرة والأفلام والمسلسلات بواجهة عربية احترافية.',
    cta1: 'حمّل مجاناً', cta2: 'اكتشف المميزات', trust: ['مجاني', 'بدون إعلانات', 'بيانات اشتراكك على جهازك فقط'],
    featH: 'كل ما تحتاجه <span class="grad-text">في مشغّل واحد</span>', featP: 'مصمم من الصفر للتلفزيون والريموت والجوال، مع اهتمام بكل تفصيلة.',
    features: [
      ['live', 'قنوات مباشرة بسرعة البرق', 'تشغيل فوري بمشغّل التلفزيون الأصلي، وتنقّل بين القنوات بالأرقام وأزرار القنوات.'],
      ['grid', 'مشاهدة متعددة', 'تابع حتى 4 مباريات أو قنوات على الشاشة نفسها، والصوت يتبع الشاشة التي تختارها.'],
      ['list', 'دليل البرامج EPG', 'جدول برامج كامل لكل القنوات، وإعادة مشاهدة البرامج للقنوات التي تدعم الأرشيف.'],
      ['clock', 'متابعة المشاهدة', 'أكمل الفيلم من حيث توقفت، وتنتقل المسلسلات إلى الحلقة التالية تلقائياً.'],
      ['lock', 'وضع الأطفال والرقابة الأبوية', 'محتوى الأطفال فقط، وإخفاء أقسام البالغين، والخروج برقم سري.'],
      ['cast', 'Chromecast وصورة داخل صورة', 'أرسل الفيديو من جوالك إلى التلفزيون، أو تابع المشاهدة في نافذة صغيرة أثناء استخدام تطبيقات أخرى.'],
      ['search', 'بحث فوري ذكي', 'ابحث بين آلاف القنوات والأفلام والمسلسلات بالعربية والإنجليزية في لحظة.'],
      ['sound', 'الصوت والترجمة', 'اختيار مسار الصوت والترجمة، وحجم الترجمة وخلفيتها، ومؤقت للنوم.'],
      ['shield', 'خصوصية أولاً', 'بدون حسابات. اشتراكك وسجل مشاهدتك محفوظان على جهازك فقط.'],
    ],
    platH: 'شاشة الصالة والجوال <span class="grad-text">وكل ما بينهما</span>', platP: 'التجربة الاحترافية نفسها على كل أجهزتك.',
    plats: [['tv', 'Samsung Smart TV', 'Tizen', 'قريباً في المتجر', 'samsung-tv-iptv'], ['atv', 'Android TV', 'Google TV · Fire TV', 'قريباً', 'android-tv-iptv'], ['phone', 'Android', 'جوال وتابلت', 'قريباً على Google Play', 'android-tv-iptv'], ['apple', 'iPhone · iPad', 'iOS', 'قريباً', '']],
    show1: ['تجربة <span class="grad-text">سينمائية</span> على شاشتك الكبيرة', 'واجهة بأسلوب كبرى منصات البث، مصممة للريموت من أول زر.', ['واجهة رئيسية بخلفيات عالية الجودة وتنقّل سلس', 'صفوف "الأعلى تقييماً" و"الأحدث" و"تابع المشاهدة"', 'تقديم وترجيع ذكي وتخطي المقدمة', 'عربي وإنجليزي بالكامل، من اليمين ومن اليسار'], 'الصفحة الرئيسية لتطبيق سهرة على التلفزيون'],
    show2: ['جوالك أصبح <span class="grad-text">سينما</span>', 'تصميم احترافي للجوال بكل التفاصيل التي تتوقعها من التطبيقات الكبرى.', ['بث مباشر سريع بمشغّل أندرويد الأصلي', 'صورة داخل صورة و Chromecast', 'دليل البرامج ووضع الأطفال على الجوال', 'شكل وتجربة متناسقان مع نسخة التلفزيون'], 'صفحة مسلسل في تطبيق سهرة على الجوال'],
    stepsH: 'ابدأ سهرتك <span class="grad-text">في ثلاث خطوات</span>',
    steps: [['حمّل سهرة', 'من متجر تلفزيونك أو Google Play.'], ['أضف اشتراكك', 'بيانات Xtream Codes أو رابط M3U من مزوّد الخدمة.'], ['استمتع', 'قنوات مباشرة وأفلام ومسلسلات في لحظة.']],
    stepsMore: 'اقرأ دليل الإعداد الكامل',
    faq: [
      ['ما هو تطبيق سهرة؟', 'سهرة (Sahra) مشغّل IPTV يشغّل اشتراكك من مزوّد الخدمة على تلفزيون سامسونج وأندرويد تي في والجوال. التطبيق مشغّل فقط ولا يقدّم أي قنوات أو محتوى.'],
      ['هل يعمل سهرة على تلفزيون سامسونج؟', 'نعم، سهرة مصمم خصيصاً لتلفزيونات سامسونج الذكية بنظام Tizen، مع تشغيل سريع بمشغّل التلفزيون الأصلي ودعم كامل للريموت.'],
      ['كيف أضيف اشتراك Xtream Codes أو رابط M3U؟', 'افتح التطبيق واختر Xtream Codes ثم اكتب رابط السيرفر واسم المستخدم وكلمة المرور، أو اختر M3U والصق الرابط. تُحفظ البيانات على جهازك فقط.'],
      ['هل تطبيق سهرة مجاني؟', 'نعم، التطبيق مجاني وبدون إعلانات. تحتاج فقط إلى اشتراك IPTV من مزوّد خدمة لمشاهدة المحتوى.'],
      ['هل سهرة بديل لتطبيق IPTV Smarters؟', 'سهرة يدعم أنواع الاشتراكات نفسها (Xtream Codes و M3U) مع واجهة عربية حديثة، ومشاهدة متعددة، ووضع أطفال، ومتابعة مشاهدة ذكية.'],
      ['هل يدعم دليل البرامج EPG والمشاهدة المتعددة؟', 'نعم، يتضمن دليل برامج كاملاً، ومشاهدة متعددة حتى 4 قنوات على الشاشة نفسها، وإعادة المشاهدة للقنوات التي تدعم الأرشيف.'],
      ['هل يجمع سهرة بياناتي؟', 'بيانات اشتراكك وسجل مشاهدتك تبقى على جهازك فقط، والتطبيق يتصل مباشرة بمزوّد الخدمة. نجمع إحصاءات استخدام مجهولة لتحسين التطبيق، ويمكنك إيقافها من الإعدادات.'],
    ],
  },
  en: {
    title: 'Sahra: IPTV Player for Samsung TV, Android TV & Mobile | Xtream Codes & M3U',
    description: 'Sahra is a free, ad-free IPTV player for Samsung Smart TV (Tizen), Android TV and phones. Xtream Codes and M3U playlists, EPG TV guide, multi-view, kids mode, Chromecast and a full Arabic & English interface.',
    ogTitle: 'Sahra: a premium IPTV player for every screen',
    eyebrow: 'An IPTV player with a streaming-app feel',
    h1: 'Your night in, on <span class="grad-text">every screen</span>',
    lead: 'Sahra is a fast, beautiful IPTV player for Samsung TV, Android TV and phones. Add your Xtream Codes or M3U subscription and enjoy live TV, movies and series in a polished interface.',
    cta1: 'Download free', cta2: 'See features', trust: ['Free', 'No ads', 'Your subscription stays on your device'],
    featH: 'Everything you need <span class="grad-text">in one player</span>', featP: 'Built from scratch for the TV, the remote and the phone, with care in every detail.',
    features: [
      ['live', 'Lightning-fast live TV', 'Instant playback with the TV’s native player; switch channels with number keys and CH buttons.'],
      ['grid', 'Multi-view', 'Watch up to 4 matches or channels on one screen; audio follows the tile you pick.'],
      ['list', 'EPG TV guide', 'A full schedule for every channel, with catch-up on channels that support it.'],
      ['clock', 'Continue watching', 'Pick up movies where you left off; series move to the next episode automatically.'],
      ['lock', 'Kids mode & parental controls', 'Kids content only, adult sections hidden, PIN to exit.'],
      ['cast', 'Chromecast & picture-in-picture', 'Cast from your phone to the TV, or keep watching in a small window.'],
      ['search', 'Instant smart search', 'Search thousands of channels, movies and series in Arabic and English.'],
      ['sound', 'Audio & subtitles', 'Choose audio and subtitle tracks, subtitle size and background, and a sleep timer.'],
      ['shield', 'Privacy first', 'No accounts. Your subscription and history stay on your device.'],
    ],
    platH: 'The living-room TV, the phone, <span class="grad-text">and everything between</span>', platP: 'The same premium experience on all your devices.',
    plats: [['tv', 'Samsung Smart TV', 'Tizen', 'Coming soon', 'samsung-tv-iptv'], ['atv', 'Android TV', 'Google TV · Fire TV', 'Coming soon', 'android-tv-iptv'], ['phone', 'Android', 'Phone & tablet', 'Soon on Google Play', 'android-tv-iptv'], ['apple', 'iPhone · iPad', 'iOS', 'Coming soon', '']],
    show1: ['A <span class="grad-text">cinematic</span> big-screen experience', 'Designed like the biggest streaming services, for the remote from the first press.', ['Home screen with high-quality backdrops and smooth navigation', '“Top rated”, “New” and “Continue watching” rows', 'Smart seeking and skip intro', 'Full English and Arabic, left-to-right and right-to-left'], 'Sahra home screen on a TV'],
    show2: ['Your pocket <span class="grad-text">cinema</span>', 'A premium phone design with every detail you expect from the big apps.', ['Fast live TV with Android’s native player', 'Picture-in-picture and Chromecast', 'TV guide and kids mode on mobile', 'Same look and feel as the TV app'], 'A series page in the Sahra phone app'],
    stepsH: 'Start in <span class="grad-text">three steps</span>',
    steps: [['Get Sahra', 'From your TV’s store or Google Play.'], ['Add your subscription', 'Xtream Codes details or an M3U link from your provider.'], ['Enjoy', 'Live TV, movies and series in an instant.']],
    stepsMore: 'Read the full setup guide',
    faq: [
      ['What is Sahra?', 'Sahra is an IPTV player that plays your provider subscription on Samsung TV, Android TV and phones. It is a player only and provides no channels or content.'],
      ['Does Sahra work on Samsung TV?', 'Yes. Sahra is built for Samsung Smart TVs running Tizen, with fast native playback and full remote support.'],
      ['How do I add Xtream Codes or an M3U link?', 'Open the app, choose Xtream Codes and enter the server URL, username and password, or choose M3U and paste the link. Details stay on your device.'],
      ['Is Sahra free?', 'Yes, free and ad-free. You only need an IPTV subscription from a provider.'],
      ['Is Sahra an IPTV Smarters alternative?', 'Sahra supports the same subscription types (Xtream Codes and M3U) with a modern design, multi-view, kids mode and smart continue watching.'],
      ['Does it have an EPG and multi-view?', 'Yes: a full TV guide, multi-view with up to 4 channels on one screen, and catch-up on supported channels.'],
      ['Does Sahra collect my data?', 'Your subscription details and watch history stay on your device and the app talks directly to your provider. We collect anonymous usage statistics to improve the app; you can turn them off in Settings.'],
    ],
  },
};

/* ---------- layout ---------- */
function head(lang, { title, description, slug, ogTitle, ld, alt = true }) {
  const t = ui[lang];
  const alts = alt ? `<link rel="alternate" hreflang="ar" href="${url('ar', slug)}">
<link rel="alternate" hreflang="en" href="${url('en', slug)}">
<link rel="alternate" hreflang="x-default" href="${url('en', slug)}">` : '';
  return `<!doctype html>
<html lang="${lang}" dir="${t.dir}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>${title}</title>
<meta name="description" content="${esc(description)}">
<link rel="canonical" href="${url(lang, slug)}">
${alts}
<meta name="theme-color" content="#07070b">
<meta name="robots" content="index, follow, max-image-preview:large, max-snippet:-1">
<link rel="icon" href="/favicon.ico" sizes="48x48">
<link rel="icon" type="image/png" href="/assets/favicon-96.png" sizes="96x96">
<link rel="icon" type="image/png" href="/assets/icon-192.png" sizes="192x192">
<link rel="apple-touch-icon" href="/assets/apple-touch-icon.png">
<link rel="manifest" href="/site.webmanifest">
<meta property="og:type" content="website">
<meta property="og:site_name" content="Sahra · سهرة">
<meta property="og:locale" content="${t.locale}">
<meta property="og:url" content="${url(lang, slug)}">
<meta property="og:title" content="${esc(ogTitle || strip(title))}">
<meta property="og:description" content="${esc(description)}">
<meta property="og:image" content="${SITE}/assets/og.jpg">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta name="twitter:card" content="summary_large_image">
<link rel="preload" as="font" type="font/woff2" href="/assets/fonts/plex-${lang === 'ar' ? 'arabic' : 'latin'}-700.woff2" crossorigin>
<link rel="stylesheet" href="/assets/style.css?v=${V.css}">
<script src="/assets/consent.js?v=${V.consent}"></script>
<script type="application/ld+json">${JSON.stringify({ '@context': 'https://schema.org', '@graph': ld })}</script>
</head>`;
}
function header(lang, slug, solid) {
  const t = ui[lang];
  const otherHref = href(t.other, slug);
  return `<body>
<a class="skip" href="#main">${t.skip}</a>
<header class="top${solid ? ' solid' : ''}" id="top">
  <div class="wrap">
    <a class="logo" href="${href(lang)}" aria-label="سهرة Sahra"><img src="/assets/icon-192.png" alt="${lang === 'ar' ? 'شعار سهرة' : 'Sahra logo'}" width="36" height="36"><span>Sah<span class="grad-text">ra</span></span><small>IPTV</small></a>
    <nav class="nav" aria-label="${lang === 'ar' ? 'القائمة' : 'Menu'}">
      ${t.nav.map(([h, l]) => `<a href="${h}">${l}</a>`).join('\n      ')}
      <a class="lang" href="${otherHref}" hreflang="${t.other}" lang="${t.other}">${t.otherLabel}</a>
      <a class="btn btn-primary btn-sm" href="${href(lang)}#download">${t.download}</a>
    </nav>
  </div>
</header>`;
}
function footer(lang) {
  const t = ui[lang];
  const col = (title, links) => `<div class="foot-col"><h3>${title}</h3>${links}</div>`;
  const a = ([h, l]) => `<a href="${h}">${l}</a>`;
  const guides = pages.map((p) => `<a href="${href(lang, p.slug)}">${strip(p[lang].h1)}</a>`).join('');
  return `<footer class="foot">
  <div class="foot-glow" aria-hidden="true"></div>
  <div class="foot-mark" aria-hidden="true"><img src="/assets/icon-512.png" alt="" width="512" height="512" loading="lazy"><span>${lang === 'ar' ? 'سهرة' : 'Sahra'}</span></div>
  <div class="wrap">
    <div class="foot-grid">
      <div class="foot-brand">
        <a class="logo" href="${href(lang)}"><img src="/assets/icon-192.png" alt="" width="36" height="36"><span>Sah<span class="grad-text">ra</span></span><small>IPTV</small></a>
        <p>${t.footTag}</p>
        <div class="foot-stores">${t.footStores.map(([ic, l]) => `<a class="store-pill" href="${href(lang)}#download">${svg(ic, 1.7)}<span><small>${t.footSoon}</small>${l}</span></a>`).join('')}</div>
        <a class="foot-mail" href="mailto:support@sahratv.app">${svg('mail', 1.7)}<span dir="ltr">support@sahratv.app</span></a>
      </div>
      ${col(t.footCols[0], t.nav.map(a).join(''))}
      ${col(t.footCols[1], guides)}
      ${col(t.footCols[2], t.footer.map(a).join(''))}
    </div>
    <div class="foot-bar">
      <p class="disclaimer">${t.disclaimer}</p>
      <div class="foot-meta">
        <span>© <span id="y">2026</span> Sahra · ${t.footMade}</span>
        <a class="foot-up" href="#top" aria-label="${t.footTop}">${svg('up', 2)}</a>
      </div>
    </div>
  </div>
</footer>
<script src="/assets/site.js?v=${V.site}" defer></script>
</body>
</html>
`;
}
const org = { '@type': 'Organization', '@id': `${SITE}/#org`, name: 'Sahra', alternateName: 'سهرة', url: `${SITE}/`, logo: `${SITE}/assets/icon-512.png`, email: 'support@sahratv.app' };
const faqLd = (faq) => ({ '@type': 'FAQPage', mainEntity: faq.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: strip(a) } })) });
const crumbs = (lang, items) => ({ '@type': 'BreadcrumbList', itemListElement: items.map(([name, u], i) => ({ '@type': 'ListItem', position: i + 1, name, item: u })) });
const faqHtml = (lang, faq) => `<section id="faq"><div class="wrap"><div class="sec-head rv"><h2>${ui[lang].faq}</h2></div><div class="faq">
${faq.map(([q, a]) => `<details class="rv"><summary>${q}</summary><p>${a}</p></details>`).join('\n')}
</div></div></section>`;
const ctaHtml = (lang) => {
  const t = ui[lang];
  const subj = encodeURIComponent(lang === 'ar' ? 'سهرة - أعلمني عند الإطلاق' : 'Sahra - notify me at launch');
  return `<section id="download"><div class="wrap"><div class="final rv">
<h2>${t.ctaTitle}</h2><p>${t.ctaText}</p>
<div class="cta"><a class="btn btn-primary" href="mailto:support@sahratv.app?subject=${subj}">${t.notify}</a><a class="btn btn-ghost" href="mailto:support@sahratv.app">${t.contact}</a></div>
</div></div></section>`;
};

/* ---------- home ---------- */
function renderHome(lang) {
  const h = home[lang], t = ui[lang];
  const app = { '@type': 'SoftwareApplication', name: 'Sahra — IPTV Player', alternateName: ['سهرة', 'Sahra TV', 'Sahra IPTV'], applicationCategory: 'MultimediaApplication', applicationSubCategory: 'IPTV Player', operatingSystem: 'Samsung Tizen, Android, Android TV, Fire OS', inLanguage: ['ar', 'en'], offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' }, description: h.description, featureList: ['Xtream Codes', 'M3U playlists', 'EPG TV guide', 'Multi-view', 'Continue watching', 'Kids mode with PIN', 'Chromecast', 'Picture-in-picture', 'Arabic and English interface'], image: `${SITE}/assets/tv-home.webp`, screenshot: [`${SITE}/assets/tv-home.webp`, `${SITE}/assets/phone-home.webp`], url: url(lang), publisher: { '@id': `${SITE}/#org` } };
  const ld = [org, { '@type': 'WebSite', '@id': `${SITE}/#site`, url: `${SITE}/`, name: 'Sahra · سهرة', inLanguage: ['ar', 'en'], publisher: { '@id': `${SITE}/#org` } }, app, faqLd(h.faq)];
  const html = head(lang, { title: h.title, description: h.description, slug: '', ogTitle: h.ogTitle, ld }).replace('<link rel="stylesheet"', '<link rel="preload" as="image" href="/assets/tv-home.webp">\n<link rel="stylesheet"')
    + header(lang, '') + `
<main id="main">
<section class="hero"><div class="wrap"><div>
  <span class="eyebrow rv"><i></i> ${h.eyebrow}</span>
  <h1 class="rv d1">${h.h1}</h1>
  <p class="lead rv d2">${h.lead}</p>
  <div class="cta rv d3"><a class="btn btn-primary" href="#download">${svg('dl', 2.2)}${h.cta1}</a><a class="btn btn-ghost" href="#features">${h.cta2}</a></div>
  <div class="trust rv d3">${h.trust.map((x) => `<span>${svg('check', 2.4)}${x}</span>`).join('')}</div>
</div>
<div class="devices rv d2" aria-hidden="true">
  <div class="tv"><img src="/assets/tv-home.webp" alt="${h.show1[3]}" width="1600" height="900" fetchpriority="high"></div>
  <div class="phone"><img src="/assets/phone-home.webp" alt="${h.show2[3]}" width="600" height="1333" loading="lazy"></div>
</div></div></section>

<section id="features"><div class="wrap">
  <div class="sec-head rv"><h2>${h.featH}</h2><p>${h.featP}</p></div>
  <div class="grid3">
${h.features.map(([ic, ti, p], i) => `    <article class="card rv${i % 3 ? ' d' + (i % 3) : ''}"><div class="ic">${svg(ic)}</div><h3>${ti}</h3><p>${p}</p></article>`).join('\n')}
  </div>
</div></section>

<section id="platforms"><div class="wrap">
  <div class="sec-head rv"><h2>${h.platH}</h2><p>${h.platP}</p></div>
  <div class="platforms">
${h.plats.map(([ic, b, s, soon, link], i) => `    <${link ? `a href="${href(lang, link)}"` : 'div'} class="card plat rv${i ? ' d' + i : ''}">${svg(ic, 1.7)}<b>${b}</b><span>${s}</span><br><span class="badge-soon">${soon}</span></${link ? 'a' : 'div'}>`).join('\n')}
  </div>
</div></section>

<section><div class="wrap">
  <div class="show"><div class="rv"><h3>${h.show1[0]}</h3><p>${h.show1[1]}</p><ul>${h.show1[2].map((x) => `<li>${x}</li>`).join('')}</ul></div>
    <div class="shot rv d1"><img src="/assets/tv-home.webp" alt="${h.show1[3]}" width="1600" height="900" loading="lazy"></div></div>
  <div class="show"><div class="shot phone-shot rv"><img src="/assets/phone-detail.webp" alt="${h.show2[3]}" width="600" height="1333" loading="lazy"></div>
    <div class="rv d1"><h3>${h.show2[0]}</h3><p>${h.show2[1]}</p><ul>${h.show2[2].map((x) => `<li>${x}</li>`).join('')}</ul></div></div>
</div></section>

<section id="how"><div class="wrap">
  <div class="sec-head rv"><h2>${h.stepsH}</h2></div>
  <div class="steps">${h.steps.map(([a, b], i) => `<div class="card step rv${i ? ' d' + i : ''}"><h3>${a}</h3><p class="muted">${b}</p></div>`).join('')}</div>
  <p class="more rv"><a class="grad-text" href="${href(lang, 'guides/setup')}">${h.stepsMore} ←</a></p>
</div></section>

${faqHtml(lang, h.faq)}
${ctaHtml(lang)}
</main>
` + footer(lang);
  write(lang === 'en' ? 'en/index.html' : 'index.html', lang === 'en' ? html.replace(' ←</a>', ' →</a>') : html);
}

/* ---------- landing pages ---------- */
function renderPage(p, lang) {
  const c = p[lang], t = ui[lang];
  const ld = [org, crumbs(lang, [[t.home, url(lang)], [strip(c.h1), url(lang, p.slug)]]), { '@type': 'WebPage', name: c.title, description: c.description, url: url(lang, p.slug), inLanguage: lang, dateModified: UPDATED, isPartOf: { '@id': `${SITE}/#site` } }];
  if (c.faq?.length) ld.push(faqLd(c.faq));
  if (c.steps) ld.push({ '@type': 'HowTo', name: strip(c.h1), description: c.description, totalTime: 'PT2M', step: c.steps.map(([n, x], i) => ({ '@type': 'HowToStep', position: i + 1, name: n, text: x })) });
  const sec = (c.sections || []).map(([h2, ps, ul]) => `<section class="doc-sec rv"><h2>${h2}</h2>${(ps || []).map((x) => `<p>${x}</p>`).join('')}${ul ? `<ul class="ticks">${ul.map((x) => `<li>${x}</li>`).join('')}</ul>` : ''}</section>`).join('\n');
  const steps = c.steps ? `<ol class="howto">${c.steps.map(([n, x]) => `<li class="card rv"><h3>${n}</h3><p>${x}</p></li>`).join('')}</ol>` : '';
  const rel = (p.related || []).map((s) => pages.find((x) => x.slug === s)).filter(Boolean)
    .map((r) => `<a class="card rel rv" href="${href(lang, r.slug)}"><b>${strip(r[lang].h1)}</b><span>${r[lang].description.slice(0, 110)}…</span></a>`).join('');
  const html = head(lang, { title: c.title, description: c.description, slug: p.slug, ld }) + header(lang, p.slug, true) + `
<main id="main" class="doc">
<section class="doc-hero"><div class="wrap">
  <nav class="crumbs" aria-label="breadcrumb"><a href="${href(lang)}">${t.home}</a> <span>/</span> ${strip(c.h1)}</nav>
  <h1 class="rv">${c.h1}</h1>
  <p class="lead rv d1">${c.lead}</p>
  <div class="cta rv d2"><a class="btn btn-primary" href="${href(lang)}#download">${t.download}</a></div>
</div></section>
<div class="wrap doc-body">
${steps}
${sec}
</div>
${c.faq?.length ? faqHtml(lang, c.faq) : ''}
${rel ? `<section><div class="wrap"><div class="sec-head rv"><h2>${t.related}</h2></div><div class="related">${rel}</div></div></section>` : ''}
${ctaHtml(lang)}
</main>
` + footer(lang);
  write(`${lang === 'en' ? 'en/' : ''}${p.slug}/index.html`, html);
}

/* ---------- legal ---------- */
function renderLegal(slug, lang) {
  const c = legal[slug][lang], t = ui[lang];
  const html = head(lang, { title: c.title, description: strip(c.intro).slice(0, 155), slug, ld: [org] }) + header(lang, slug, true) + `
<main id="main" class="legal"><div class="wrap">
  <h1>${c.h1}</h1>
  <p class="updated">${t.updated}: ${UPDATED}</p>
  <p>${c.intro}</p>
${c.sections.map(([h2, ps, ul]) => `  <h2>${h2}</h2>\n${(ps || []).map((x) => `  <p>${x}</p>`).join('\n')}${ul ? `\n  <ul>${ul.map((x) => `<li>${x}</li>`).join('')}</ul>` : ''}`).join('\n')}
</div></main>
` + footer(lang);
  write(`${lang === 'en' ? 'en/' : ''}${slug}/index.html`, html);
}

/* ---------- closed test page ---------- */
function renderTest(lang) {
  const c = test[lang], t = ui[lang], slug = 'test';
  const fill = (x) => x.replace(/\{(\w+)\}/g, (_, k) => TEST[k]);
  const html = head(lang, { title: c.title, description: c.description, slug, ld: [org] }).replace('index, follow, max-image-preview:large, max-snippet:-1', 'noindex') + header(lang, slug, true) + `
<main id="main" class="doc">
<section class="doc-hero"><div class="wrap">
  <nav class="crumbs" aria-label="breadcrumb"><a href="${href(lang)}">${t.home}</a> <span>/</span> ${strip(c.h1)}</nav>
  <h1 class="rv">${c.h1}</h1>
  <p class="lead rv d1">${c.lead}</p>
  <div class="cta rv d2"><a class="btn btn-primary" href="${TEST.group}">${c.cta}</a></div>
</div></section>
<div class="wrap doc-body">
<ol class="howto">${c.steps.map(([n, x]) => `<li class="card rv"><h3>${n}</h3><p>${fill(x)}</p></li>`).join('')}</ol>
${c.sections.map(([h2, ps, ul]) => `<section class="doc-sec rv"><h2>${h2}</h2>${ps.map((x) => `<p>${x}</p>`).join('')}${ul ? `<ul class="ticks">${ul.map((x) => `<li>${x}</li>`).join('')}</ul>` : ''}</section>`).join('\n')}
</div>
${faqHtml(lang, c.faq)}
</main>
` + footer(lang);
  write(`${lang === 'en' ? 'en/' : ''}${slug}/index.html`, html);
}

/* ---------- run ---------- */
for (const lang of ['ar', 'en']) {
  renderHome(lang);
  for (const p of pages) renderPage(p, lang);
  for (const s of Object.keys(legal)) renderLegal(s, lang);
  renderTest(lang);
}

// sitemap with hreflang pairs
const slugs = [['', '1.0'], ...pages.map((p) => [p.slug, '0.8']), ...Object.keys(legal).map((s) => [s, '0.3'])];
const sm = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${slugs.flatMap(([s, pr]) => ['ar', 'en'].map((l) => `  <url><loc>${url(l, s)}</loc><xhtml:link rel="alternate" hreflang="ar" href="${url('ar', s)}"/><xhtml:link rel="alternate" hreflang="en" href="${url('en', s)}"/><xhtml:link rel="alternate" hreflang="x-default" href="${url('en', s)}"/><lastmod>${UPDATED}</lastmod><priority>${pr}</priority></url>`)).join('\n')}
</urlset>
`;
write('sitemap.xml', sm);

// llms.txt (GEO): short facts + page index for AI answer engines
const llms = `# Sahra (سهرة)

> Sahra is a free, ad-free IPTV player app for Samsung Smart TVs (Tizen), Android TV, Google TV, Fire TV and Android phones and tablets. It plays the user's own IPTV subscription (Xtream Codes or M3U/M3U8 playlist). It is a player only and provides no channels or content. Full Arabic and English interface.

## Key facts
- Website: ${SITE}/ (Arabic), ${SITE}/en/ (English)
- Price: free, no ads, no account required
- Platforms: Samsung Tizen TV (2017+), Android TV / Google TV / Fire TV, Android 7+ phones and tablets; iOS planned
- Subscription types: Xtream Codes API (server URL, username, password), M3U and M3U8 playlist links
- Features: native-player live TV, movies and series (VOD), EPG TV guide with catch-up, multi-view (up to 4 streams on TV), continue watching with next episode, instant search, audio and subtitle tracks, kids mode with PIN, parental controls, Chromecast, picture-in-picture (Android)
- Privacy: subscription credentials and watch history stay on the device; the app connects directly to the user's provider; anonymous usage statistics (Firebase) can be turned off in Settings
- Contact: support@sahratv.app

## Pages
${pages.map((p) => `- [${strip(p.en.h1)}](${url('en', p.slug)}): ${p.en.description}\n- [${strip(p.ar.h1)}](${url('ar', p.slug)}) (Arabic)`).join('\n')}
- [Privacy policy](${url('en', 'privacy')})
- [Terms of use](${url('en', 'terms')})
`;
write('llms.txt', llms);
console.log(written.length, 'files written');
