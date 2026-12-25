import crypto from 'node:crypto';
// node build/build.mjs → writes every page, sitemap.xml and llms.txt from build/content.mjs.
import fs from 'node:fs';
import path from 'node:path';
import { ui, pages, legal, test, TEST, UPDATED } from './content.mjs';
import { buildAgents, TOOLS } from './agents.mjs';

const root = path.resolve(path.dirname(new URL(import.meta.url).pathname.replace(/^\/(\w:)/, '$1')), '..');
const SITE = 'https://sahratv.app';
const url = (lang, slug = '') => `${SITE}${lang === 'en' ? '/en' : ''}/${slug ? slug + '/' : ''}`;
const href = (lang, slug = '') => `${lang === 'en' ? '/en' : ''}/${slug ? slug + '/' : ''}`;
const PLAY = TEST.store; // public Google Play page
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
  apple: '<path fill="currentColor" stroke="none" d="M12.15 6.9c-.95 0-2.42-1.08-3.96-1.04-2.04.03-3.91 1.18-4.96 3.01-2.12 3.68-.55 9.1 1.52 12.09 1.01 1.45 2.2 3.09 3.79 3.04 1.52-.07 2.09-.99 3.94-.99 1.83 0 2.35.99 3.96.95 1.64-.03 2.68-1.48 3.68-2.95 1.15-1.69 1.63-3.33 1.66-3.42-.04-.01-3.18-1.22-3.22-4.86-.03-3.04 2.48-4.49 2.6-4.56-1.43-2.09-3.63-2.32-4.4-2.38-2-.15-3.67 1.09-4.6 1.09zm3.38-3.07c.84-1.01 1.4-2.43 1.25-3.83-1.21.05-2.67.8-3.54 1.82-.78.9-1.45 2.34-1.27 3.71 1.34.1 2.71-.69 3.56-1.7z"/>',
  dl: '<path d="M12 4v11m-5-5 5 5 5-5M5 20h14"/>',
  mail: '<path d="M3 6h18v12H3zm0 0 9 7 9-7"/>', up: '<path d="M12 19V5m-6 6 6-6 6 6"/>',
  link: '<path d="M10 14a4.5 4.5 0 0 0 6.4 0l3-3a4.5 4.5 0 0 0-6.4-6.4l-1 1M14 10a4.5 4.5 0 0 0-6.4 0l-3 3a4.5 4.5 0 0 0 6.4 6.4l1-1"/>',
  globe: '<path d="M12 3a9 9 0 1 1 0 18 9 9 0 0 1 0-18zM3.5 9h17M3.5 15h17M12 3c-2.6 2.6-3.6 5.6-3.6 9s1 6.4 3.6 9c2.6-2.6 3.6-5.6 3.6-9S14.6 5.6 12 3z"/>',
  l2: '<path d="M3 6h8v12H3zm10 0h8v12h-8z"/>', l3: '<path d="M3 5h11v14H3zm13 0h5v6.5h-5zm0 8.5h5V19h-5z"/>',
  ball: '<path d="M12 3a9 9 0 1 1 0 18 9 9 0 0 1 0-18zm0 5 3.8 2.8-1.5 4.4H9.7l-1.5-4.4zm0-5v5m3.8 2.8 4.6-1.6M14.3 15.2l2.8 4M9.7 15.2l-2.8 4M8.2 10.8 3.6 9.2"/>',
  remote: '<path d="M8 2h8a2 2 0 0 1 2 2v16a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2zm4 4.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5zM10 15h.01M14 15h.01M10 18h.01M14 18h.01"/>',
  users: '<path d="M9 4a3.5 3.5 0 1 1 0 7 3.5 3.5 0 0 1 0-7zM2.5 20a6.5 6.5 0 0 1 13 0M16 4.3a3.5 3.5 0 0 1 0 6.4M18 14.2a6.5 6.5 0 0 1 3.5 5.8"/>',
  rec: '<path d="M12 3a9 9 0 1 1 0 18 9 9 0 0 1 0-18z"/><path fill="currentColor" d="M12 8.5a3.5 3.5 0 1 1 0 7 3.5 3.5 0 0 1 0-7z"/>',
  rewind: '<path d="M11 7 4 12l7 5zm9 0-7 5 7 5z"/>', bell: '<path d="M6 16V11a6 6 0 0 1 12 0v5l2 2H4zm4 4h4"/>',
  mic: '<path d="M12 3a3 3 0 0 1 3 3v5a3 3 0 0 1-6 0V6a3 3 0 0 1 3-3zm-6 8a6 6 0 0 0 12 0M12 17v4"/>',
  palette: '<path d="M12 3a9 9 0 0 0 0 18c1.2 0 1.8-.8 1.8-1.7 0-1.3-1-1.6-1-2.6 0-.9.7-1.6 1.7-1.6H17a4 4 0 0 0 4-4c0-4.4-4-8.1-9-8.1zM7.5 11h.01M10 7.5h.01M14.5 7.5h.01"/>',
  crown: '<path d="m3 8 4.5 4L12 5l4.5 7L21 8l-2 11H5z"/>',
  l4: '<path d="M3 4h8v7H3zm10 0h8v7h-8zM3 13h8v7H3zm10 0h8v7h-8z"/>', star:'<path d="m12 3.5 2.6 5.3 5.9.9-4.2 4.1 1 5.8-5.3-2.8-5.3 2.8 1-5.8-4.2-4.1 5.9-.9z"/>',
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
    chips: ['4 قنوات معاً', 'وضع الأطفال', 'مباشر'],
    premTag: 'Premium',
    prem: {
      h: 'مجاني للأبد، و<span class="grad-text">Premium</span> لمن يريد المزيد', p: 'كل ما تحتاجه للمشاهدة مجاني وبدون إعلانات. و Premium يفتح الميزات المتقدمة على أندرويد، مع تجربة مجانية 7 أيام.',
      plans: [
        ['مجاني', 'مجاناً', 'للأبد، بدون إعلانات', ['القنوات والأفلام والمسلسلات', 'دليل البرامج وتذكير البرامج', 'البحث والبحث بالصوت', 'المفضلة ومتابعة المشاهدة', 'وضع الأطفال والرقابة الأبوية', 'Chromecast وصورة داخل صورة']],
        ['Premium سنوي', '$7.99', 'في السنة، بعد تجربة مجانية 7 أيام', ['مباريات اليوم وقنواتها', 'المشاهدة المتعددة حتى 4 قنوات', 'جوالك ريموت للتلفزيون', 'الملفات الشخصية للعائلة', 'التنزيل والتسجيل وإيقاف البث المباشر', 'التبديل التلقائي عند التقطيع', 'الألوان وترتيب الأقسام والنسخ الاحتياطي'], 'الأكثر اختياراً'],
        ['Premium مدى الحياة', '$19.99', 'دفعة واحدة، بدون تجديد', ['كل ميزات Premium للأبد', 'كل التحديثات القادمة', 'بدون اشتراك سنوي']],
      ],
      note: 'الشراء عبر Google Play على أندرويد، وقد يظهر السعر بعملتك المحلية. يمكنك إلغاء التجديد في أي وقت من Google Play. على تلفزيونات سامسونج كل الميزات مجانية حالياً.',
    },
    spot: {
      kicker: 'حصرياً بهذا المستوى', h: 'ميزتان <span class="grad-text">لن تجدهما</span> في أغلب التطبيقات', p: 'للمشجع الذي لا يفوّت مباراة، وللعائلة التي تريد شاشة آمنة لأطفالها.',
      mv: { tag: 'مشاهدة متعددة', h: 'تابع <span class="grad-text">4 قنوات</span> على شاشة واحدة', p: 'مباراتان في الوقت نفسه؟ أو الأخبار بجانب الفيلم؟ قسّم الشاشة إلى 2 أو 3 أو 4، واختر بنفسك أي شاشة تسمع صوتها.',
        layouts: ['شاشتان', '3 شاشات', '4 شاشات'], hint: 'جرّبها: اختر التخطيط، ثم اضغط على أي شاشة لينتقل الصوت إليها',
        ul: ['تخطيط 2 أو 3 أو 4 شاشات بضغطة واحدة', 'الصوت يتبع الشاشة التي تختارها', 'قناة مختلفة في كل شاشة', 'على التلفزيون بالريموت وعلى الجوال'] },
      kids: { tag: 'وضع الأطفال والرقابة الأبوية', h: 'شاشة <span class="grad-text">آمنة</span> لأطفالك بضغطة واحدة', p: 'فعّل وضع الأطفال فيعرض التطبيق كله محتوى الأطفال فقط، وتختفي الأقسام غير المناسبة. ولا يمكن الخروج منه إلا برقمك السري.',
        steps: [['فعّل وضع الأطفال', 'من الإعدادات، مرة واحدة فقط.'], ['يبقى محتوى الأطفال فقط', 'في المباشر والأفلام والمسلسلات.'], ['الخروج برقم سري', 'لن يغادره طفلك دون إذنك.']],
        ul: ['إخفاء أقسام البالغين تلقائياً', 'قفل الأقسام برقم سري من 4 أرقام'],
        ui: { home: 'الرئيسية', badge: 'أطفال', toggle: 'وضع الأطفال', hint: 'محتوى الأطفال فقط', pin: 'أدخل الرقم السري', hidden: 'مخفي', ok: 'تم', banner: 'رمال الذهب' },
        kidsT: ['مغامرات الأصدقاء', 'عالم الحيوان', 'حكايات قبل النوم', 'نادي العلوم', 'Toon Land', 'ألعاب ومرح'], otherT: ['الغريب', 'سفر الليل', 'ظلال الماضي'] },
      ch: ['Sport One', 'News 24', 'Cinema Gold', 'Kids Fun'], news: 'عاجل', ticker: 'نشرة الأخبار · افتتاح المعرض الدولي للكتاب · طقس معتدل في نهاية الأسبوع · ',
    },
    features: [
      ['live', 'قنوات مباشرة بسرعة البرق', 'تشغيل فوري بمشغّل التلفزيون الأصلي، وتنقّل سريع بالأرقام، والرجوع للقناة السابقة بضغطة.'],
      ['link', 'Xtream Codes و M3U', 'أضف اشتراكك ببيانات الدخول أو بالرابط، أو امسح رمز QR بجوالك بدل الكتابة بالريموت.'],
      ['list', 'دليل البرامج وتذكير البرامج', 'جدول برامج كامل لكل القنوات، وتنبيه قبل بدء برنامجك المفضّل حتى لو كان التطبيق مغلقاً.'],
      ['ball', 'مباريات اليوم', 'جدول مباريات اليوم مع القنوات التي تنقلها من اشتراكك، وتشغيل المباراة بضغطة واحدة.', 1],
      ['remote', 'جوالك ريموت للتلفزيون', 'تصفّح وابحث على الجوال وشغّل على التلفزيون، واكتب البحث بلوحة مفاتيح الجوال.', 1],
      ['users', 'ملفات شخصية للعائلة', 'لكل فرد مفضلته ومتابعة مشاهدته، وملف للأطفال محمي برقم سري.', 1],
      ['rec', 'التنزيل والتسجيل', 'نزّل الأفلام والحلقات للمشاهدة بدون إنترنت، وسجّل البرامج من أرشيف القنوات.', 1],
      ['rewind', 'إيقاف البث المباشر وإرجاعه', 'أوقف القناة وأكمل من حيث توقفت، أو ارجع لدقائق فاتتك، على القنوات التي تدعم الأرشيف.', 1],
      ['shield', 'تبديل تلقائي عند التقطيع', 'إذا تعثّر البث ينتقل سهرة تلقائياً إلى نسخة أخرى من القناة نفسها، مع مؤشر لحالة البث.', 1],
      ['clock', 'متابعة المشاهدة واقتراحات لك', 'أكمل من حيث توقفت، وتنتقل المسلسلات للحلقة التالية، وصفوف "لأنك شاهدت".'],
      ['mic', 'بحث بالصوت', 'قل اسم الفيلم أو القناة بالعربية أو الإنجليزية، وتظهر النتائج فوراً.'],
      ['star', 'تفاصيل غنية للأفلام', 'القصة والتقييم والممثلون والإعلان الرسمي للأفلام والمسلسلات، حتى لو تركها مزوّدك فارغة.'],
      ['cast', 'Chromecast وصورة داخل صورة', 'أرسل الفيديو من جوالك إلى التلفزيون، أو تابع المشاهدة في نافذة صغيرة أثناء استخدام تطبيقات أخرى.'],
      ['sound', 'الصوت والترجمة', 'اختيار مسار الصوت والترجمة، مع تحكّم بحجم الترجمة ولونها وموضعها وتوقيتها.'],
      ['palette', 'ألوان التطبيق وترتيب الأقسام', 'اختر لون التطبيق، ورتّب الأقسام وثبّت المفضلة في الأعلى، واحفظ نسخة احتياطية بكود سري.', 1],
    ],
    platH: 'شاشة الصالة والجوال <span class="grad-text">وكل ما بينهما</span>', platP: 'التجربة الاحترافية نفسها على كل أجهزتك.',
    plats: [['tv', 'Samsung Smart TV', 'Tizen', 'قريباً في المتجر', 'samsung-tv-iptv'], ['atv', 'Android TV', 'Google TV', 'متوفر على Google Play', 'android-tv-iptv', true], ['phone', 'Android', 'جوال وتابلت', 'حمّله من Google Play', PLAY, true], ['apple', 'iPhone · iPad', 'iOS', 'قريباً', '']],
    show1: ['تجربة <span class="grad-text">سينمائية</span> على شاشتك الكبيرة', 'واجهة بأسلوب كبرى منصات البث، مصممة للريموت من أول زر.', ['واجهة رئيسية بخلفيات عالية الجودة وتنقّل سلس', 'صفوف "الأعلى تقييماً" و"الأحدث" و"تابع المشاهدة"', 'تقديم وترجيع ذكي وتخطي المقدمة', 'عربي وإنجليزي بالكامل، من اليمين ومن اليسار'], 'الصفحة الرئيسية لتطبيق سهرة على التلفزيون'],
    show2: ['جوالك أصبح <span class="grad-text">سينما</span>', 'تصميم احترافي للجوال بكل التفاصيل التي تتوقعها من التطبيقات الكبرى.', ['بث مباشر سريع بمشغّل أندرويد الأصلي', 'صورة داخل صورة و Chromecast', 'دليل البرامج ووضع الأطفال على الجوال', 'شكل وتجربة متناسقان مع نسخة التلفزيون'], 'صفحة مسلسل في تطبيق سهرة على الجوال'],
    stepsH: 'ابدأ سهرتك <span class="grad-text">في ثلاث خطوات</span>',
    steps: [['حمّل سهرة', 'من متجر تلفزيونك أو Google Play.'], ['أضف اشتراكك', 'بيانات Xtream Codes أو رابط M3U من مزوّد الخدمة.'], ['استمتع', 'قنوات مباشرة وأفلام ومسلسلات في لحظة.']],
    stepsMore: 'اقرأ دليل الإعداد الكامل',
    faq: [
      ['ما هو تطبيق سهرة؟', 'سهرة (Sahra) مشغّل IPTV يشغّل اشتراكك من مزوّد الخدمة على تلفزيون سامسونج وأندرويد تي في والجوال. التطبيق مشغّل فقط ولا يقدّم أي قنوات أو محتوى.'],
      ['هل يعمل سهرة على تلفزيون سامسونج؟', 'نعم، سهرة مصمم خصيصاً لتلفزيونات سامسونج الذكية بنظام Tizen، مع تشغيل سريع بمشغّل التلفزيون الأصلي ودعم كامل للريموت.'],
      ['كيف أضيف اشتراك Xtream Codes أو رابط M3U؟', 'افتح التطبيق واختر Xtream Codes ثم اكتب رابط السيرفر واسم المستخدم وكلمة المرور، أو اختر M3U والصق الرابط. تُحفظ البيانات على جهازك فقط.'],
      ['هل تطبيق سهرة مجاني؟', 'نعم، التطبيق مجاني وبدون إعلانات، وكل ما تحتاجه للمشاهدة مجاني للأبد. تحتاج فقط إلى اشتراك IPTV من مزوّد خدمة لمشاهدة المحتوى.'],
      ['ما هو سهرة Premium وكم سعره؟', 'Premium اختياري ويفتح الميزات المتقدمة على أندرويد: مباريات اليوم، والمشاهدة المتعددة، والجوال كريموت، والملفات الشخصية، والتنزيل والتسجيل، وإيقاف البث المباشر. السعر 7.99$ سنوياً بعد تجربة مجانية 7 أيام، أو 19.99$ مرة واحدة مدى الحياة، عبر Google Play وبعملتك المحلية.'],
      ['هل سهرة بديل لتطبيق IPTV Smarters؟', 'سهرة يدعم أنواع الاشتراكات نفسها (Xtream Codes و M3U) مع واجهة عربية حديثة، ومشاهدة متعددة، ووضع أطفال، ومتابعة مشاهدة ذكية.'],
      ['هل يدعم دليل البرامج EPG والمشاهدة المتعددة؟', 'نعم، يتضمن دليل برامج كاملاً مع تذكير قبل بدء البرامج، ومشاهدة متعددة حتى 4 قنوات على الشاشة نفسها، وإعادة المشاهدة للقنوات التي تدعم الأرشيف.'],
      ['هل يعرض سهرة مباريات اليوم؟', 'نعم، صفحة المباريات تعرض مباريات اليوم من الدوريات العربية والعالمية، وتقترح القنوات التي تنقلها من اشتراكك لتشغيلها بضغطة واحدة. دقة الربط تعتمد على دليل البرامج لدى مزوّدك.'],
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
    chips: ['4 channels at once', 'Kids mode', 'Live'],
    premTag: 'Premium',
    prem: {
      h: 'Free forever, <span class="grad-text">Premium</span> if you want more', p: 'Everything you need to watch is free with no ads. Premium unlocks the advanced features on Android, with a 7-day free trial.',
      plans: [
        ['Free', '$0', 'Forever, no ads', ['Live TV, movies and series', 'TV guide and reminders', 'Search and voice search', 'Favourites and continue watching', 'Kids mode and parental controls', 'Chromecast and picture-in-picture']],
        ['Premium yearly', '$7.99', 'per year, after a 7-day free trial', ['Today’s matches and their channels', 'Multi-view: up to 4 channels', 'Your phone as a TV remote', 'Family profiles', 'Downloads, recording and pause live TV', 'Automatic switch when buffering', 'Colours, category order and backup'], 'Most popular'],
        ['Premium lifetime', '$19.99', 'One payment, no renewal', ['Every Premium feature, forever', 'Future Premium features too', 'No yearly subscription']],
      ],
      note: 'Purchased through Google Play on Android; the price may show in your local currency. Cancel renewal any time in Google Play. On Samsung TVs every feature is free for now.',
    },
    spot: {
      kicker: 'Rare in IPTV players', h: 'Two features <span class="grad-text">most apps don’t have</span>', p: 'For the fan who never misses a match, and the family that wants a safe screen for the kids.',
      mv: { tag: 'Multi-view', h: 'Watch <span class="grad-text">4 channels</span> on one screen', p: 'Two matches at the same time? The news next to a movie? Split the screen into 2, 3 or 4 and pick which one you hear.',
        layouts: ['2 screens', '3 screens', '4 screens'], hint: 'Try it: pick a layout, then tap any screen to move the sound to it',
        ul: ['2, 3 or 4 screens in one press', 'Sound follows the screen you pick', 'A different channel in every screen', 'On the TV with the remote, and on phones'] },
      kids: { tag: 'Kids mode & parental controls', h: 'A <span class="grad-text">safe screen</span> for your kids in one tap', p: 'Turn on kids mode and the whole app shows children’s content only, while unsuitable sections disappear. Leaving it takes your PIN.',
        steps: [['Turn on kids mode', 'From Settings, just once.'], ['Only kids content stays', 'Across live TV, movies and series.'], ['PIN to leave', 'Your child can’t leave without you.']],
        ul: ['Adult categories hidden automatically', 'Lock categories with a 4-digit PIN'],
        ui: { home: 'Home', badge: 'Kids', toggle: 'Kids mode', hint: 'Kids content only', pin: 'Enter PIN', hidden: 'Hidden', ok: 'Done', banner: 'Golden Hour' },
        kidsT: ['Little Explorers', 'Animal World', 'Bedtime Stories', 'Science Club', 'Toon Land', 'Fun & Games'], otherT: ['Quiet Storm', 'Night Shift', 'The Lantern'] },
      ch: ['Sport One', 'News 24', 'Cinema Gold', 'Kids Fun'], news: 'BREAKING', ticker: 'World News · International book fair opens today · Mild weather expected this weekend · ',
    },
    features: [
      ['live', 'Lightning-fast live TV', 'Instant playback with the TV’s native player, quick number zapping and a one-press jump back to the previous channel.'],
      ['link', 'Xtream Codes & M3U', 'Add your subscription with login details or a link, or scan a QR code with your phone instead of typing with the remote.'],
      ['list', 'TV guide & reminders', 'A full schedule for every channel, and a heads-up before your show starts, even when the app is closed.'],
      ['ball', 'Today’s matches', 'Today’s fixtures with the channels in your subscription that carry them. One press to start the match.', 1],
      ['remote', 'Your phone as a TV remote', 'Browse and search on your phone and play on the TV, typing with the phone keyboard.', 1],
      ['users', 'Family profiles', 'Everyone gets their own favourites and continue watching, plus a PIN-protected kids profile.', 1],
      ['rec', 'Downloads & recording', 'Download movies and episodes to watch offline, and record shows from the channel archive.', 1],
      ['rewind', 'Pause & rewind live TV', 'Pause a channel and carry on where you stopped, or go back a few minutes, on channels with catch-up.', 1],
      ['shield', 'Automatic switch when buffering', 'If a stream stalls, Sahra moves to another source of the same channel by itself, with a stream health indicator.', 1],
      ['clock', 'Continue watching & picks for you', 'Pick up where you left off, series move to the next episode, and “Because you watched” rows.'],
      ['mic', 'Voice search', 'Say the name of a movie or channel in Arabic or English and the results appear instantly.'],
      ['star', 'Rich movie details', 'Plot, rating, cast and the official trailer for movies and series, even when your provider leaves them empty.'],
      ['cast', 'Chromecast & picture-in-picture', 'Cast from your phone to the TV, or keep watching in a small window.'],
      ['sound', 'Audio & subtitles', 'Choose audio and subtitle tracks, with control over subtitle size, colour, position and timing.'],
      ['palette', 'App colours & category order', 'Pick the app colour, reorder categories and pin favourites to the top, and back up with a secret code.', 1],
    ],
    platH: 'The living-room TV, the phone, <span class="grad-text">and everything between</span>', platP: 'The same premium experience on all your devices.',
    plats: [['tv', 'Samsung Smart TV', 'Tizen', 'Coming soon', 'samsung-tv-iptv'], ['atv', 'Android TV', 'Google TV', 'Available on Google Play', 'android-tv-iptv', true], ['phone', 'Android', 'Phone & tablet', 'Get it on Google Play', PLAY, true], ['apple', 'iPhone · iPad', 'iOS', 'Coming soon', '']],
    show1: ['A <span class="grad-text">cinematic</span> big-screen experience', 'Designed like the biggest streaming services, for the remote from the first press.', ['Home screen with high-quality backdrops and smooth navigation', '“Top rated”, “New” and “Continue watching” rows', 'Smart seeking and skip intro', 'Full English and Arabic, left-to-right and right-to-left'], 'Sahra home screen on a TV'],
    show2: ['Your pocket <span class="grad-text">cinema</span>', 'A premium phone design with every detail you expect from the big apps.', ['Fast live TV with Android’s native player', 'Picture-in-picture and Chromecast', 'TV guide and kids mode on mobile', 'Same look and feel as the TV app'], 'A series page in the Sahra phone app'],
    stepsH: 'Start in <span class="grad-text">three steps</span>',
    steps: [['Get Sahra', 'From your TV’s store or Google Play.'], ['Add your subscription', 'Xtream Codes details or an M3U link from your provider.'], ['Enjoy', 'Live TV, movies and series in an instant.']],
    stepsMore: 'Read the full setup guide',
    faq: [
      ['What is Sahra?', 'Sahra is an IPTV player that plays your provider subscription on Samsung TV, Android TV and phones. It is a player only and provides no channels or content.'],
      ['Does Sahra work on Samsung TV?', 'Yes. Sahra is built for Samsung Smart TVs running Tizen, with fast native playback and full remote support.'],
      ['How do I add Xtream Codes or an M3U link?', 'Open the app, choose Xtream Codes and enter the server URL, username and password, or choose M3U and paste the link. Details stay on your device.'],
      ['Is Sahra free?', 'Yes, free and ad-free, and everything you need to watch stays free forever. You only need an IPTV subscription from a provider.'],
      ['What is Sahra Premium and how much is it?', 'Premium is optional and unlocks the advanced features on Android: today’s matches, multi-view, phone as a remote, family profiles, downloads and recording, and pausing live TV. It costs $7.99 a year after a 7-day free trial, or $19.99 once for life, through Google Play in your local currency.'],
      ['Is Sahra an IPTV Smarters alternative?', 'Sahra supports the same subscription types (Xtream Codes and M3U) with a modern design, multi-view, kids mode and smart continue watching.'],
      ['Does it have an EPG and multi-view?', 'Yes: a full TV guide with reminders before shows start, multi-view with up to 4 channels on one screen, and catch-up on supported channels.'],
      ['Does Sahra show today’s matches?', 'Yes. The matches page lists today’s fixtures from Arab and international leagues and suggests the channels in your subscription that carry them, so you can start a match in one press. How well it matches depends on your provider’s TV guide.'],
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
<link rel="alternate" type="text/markdown" href="${href(lang, slug)}index.md">
<link rel="ai-catalog" href="/.well-known/ai-catalog.json">
<link rel="api-catalog" href="/.well-known/api-catalog">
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
/** Sahra's official accounts: footer icons and the Organization's sameAs. */
const SOCIAL = [
  ['Facebook', 'https://www.facebook.com/sahratvapp', '<path d="M14 8.5V6.6c0-.9.6-1.1 1-1.1h2.6v-4H14c-3.5 0-4.9 2.4-4.9 4.6v2.4H6.4v4.2h2.7V23H14V12.7h3.1l.5-4.2z"/>'],
  ['Instagram', 'https://www.instagram.com/sahratvapp/', '<g fill="none" stroke="currentColor" stroke-width="2"><rect x="2.5" y="2.5" width="19" height="19" rx="5.5"/><circle cx="12" cy="12" r="4.4"/></g><circle cx="17.4" cy="6.6" r="1.3"/>'],
  ['TikTok', 'https://www.tiktok.com/@sahratvapp', '<path d="M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.63.41-1.11 1.04-1.36 1.75-.21.51-.15 1.07-.14 1.61.24 1.64 1.82 3.02 3.5 2.87 1.12-.01 2.19-.66 2.77-1.61.19-.33.4-.67.41-1.06.1-1.79.06-3.57.07-5.36.01-4.03-.01-8.05.02-12.07z"/>'],
  ['YouTube', 'https://www.youtube.com/@sahratvapp', '<path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12z"/>'],
  ['X', 'https://x.com/sahratvapp', '<path d="M18.901 1.153h3.68l-8.04 9.19L24 22.846h-7.406l-5.8-7.584-6.638 7.584H.474l8.6-9.83L0 1.154h7.594l5.243 6.932ZM17.61 20.644h2.039L6.486 3.24H4.298Z"/>'],
];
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
        <div class="foot-stores">${t.footStores.map(([ic, l]) => `<a class="store-pill" href="${ic === 'phone' ? PLAY : `${href(lang)}#download`}">${svg(ic, 1.7)}<span><small>${ic === 'phone' ? t.footGet : t.footSoon}</small>${l}</span></a>`).join('')}</div>
        <a class="foot-mail" href="mailto:support@sahratv.app">${svg('mail', 1.7)}<span dir="ltr">support@sahratv.app</span></a>
        <div class="foot-social">${SOCIAL.map(([n, u, i]) => `<a href="${u}" target="_blank" rel="noopener" aria-label="${lang === 'ar' ? `سهرة على ${n}` : `Sahra on ${n}`}"><svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">${i}</svg></a>`).join('')}</div>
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
const org = { '@type': 'Organization', '@id': `${SITE}/#org`, name: 'Sahra', alternateName: 'سهرة', url: `${SITE}/`, logo: `${SITE}/assets/icon-512.png`, email: 'support@sahratv.app', sameAs: SOCIAL.map(([, u]) => u) };
const faqLd = (faq) => ({ '@type': 'FAQPage', mainEntity: faq.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: strip(a) } })) });
const crumbs = (lang, items) => ({ '@type': 'BreadcrumbList', itemListElement: items.map(([name, u], i) => ({ '@type': 'ListItem', position: i + 1, name, item: u })) });
const faqHtml = (lang, faq) => `<section id="faq"><div class="wrap"><div class="sec-head rv"><h2>${ui[lang].faq}</h2></div><div class="faq">
${faq.map(([q, a]) => `<details class="rv"><summary>${q}</summary><p>${a}</p></details>`).join('\n')}
</div></div></section>`;
const ctaHtml = (lang) => {
  const t = ui[lang];
  const subj = encodeURIComponent(lang === 'ar' ? 'سهرة - أعلمني عند توفره على سامسونج' : 'Sahra - notify me when it is on Samsung');
  return `<section id="download"><div class="wrap"><div class="final rv">
<h2>${t.ctaTitle}</h2><p>${t.ctaText}</p>
<div class="cta"><a class="btn btn-primary" href="${PLAY}">${svg('dl', 2.2)}${t.play}</a><a class="btn btn-ghost" href="mailto:support@sahratv.app?subject=${subj}">${t.notify}</a></div>
</div></div></section>`;
};

/* ---------- home: hero devices + spotlight ---------- */
// Every picture is the store screenshots' own artwork (assets/shots, build/art.mjs) or drawn here.
const pitch = () => `<svg class="pitch" viewBox="0 0 160 90" preserveAspectRatio="xMidYMid slice"><rect width="160" height="90" fill="#2c8a4b"/>${[0, 2, 4, 6, 8].map((i) => `<rect x="${i * 16 + 8}" width="16" height="90" fill="#33974f"/>`).join('')}<g fill="none" stroke="#fff" stroke-opacity=".55" stroke-width=".7"><rect x="6" y="6" width="148" height="78"/><path d="M80 6v78"/><circle cx="80" cy="45" r="11"/><path d="M6 27h18v36H6zm148 0h-18v36h18z"/></g>
<g class="team a">${[[30, 30], [32, 60], [55, 22], [58, 48], [60, 70], [74, 40]].map(([x, y], i) => `<circle class="pl p${i}" cx="${x}" cy="${y}" r="2.6"/>`).join('')}</g>
<g class="team b">${[[128, 32], [126, 58], [104, 24], [100, 46], [102, 68], [88, 52]].map(([x, y], i) => `<circle class="pl p${i}" cx="${x}" cy="${y}" r="2.6"/>`).join('')}</g><circle class="ball" cx="80" cy="45" r="1.5" fill="#fff"/></svg>`;
function mvTiles(lang, mini) {
  const s = home[lang].spot, eq = '<span class="eq"><i></i><i></i><i></i></span>';
  const art = [pitch(), '<img src="/assets/art/w3001.svg" alt="" loading="lazy">', '<img src="/assets/art/w3015.svg" alt="" loading="lazy">', '<img src="/assets/art/w3039.svg" alt="" loading="lazy">'];
  const extra = [`<span class="bug"><b>SO</b> 2<i>-</i>1 <b>ST</b><em>67'</em></span>`, `<span class="lower"><b>${s.news}</b><span><span>${s.ticker.repeat(3)}</span></span></span>`, '<span class="bars"></span>', ''];
  return s.ch.map((c, i) => `<div class="tile t${i}${i ? '' : ' on'}" data-i="${i}"><div class="tile-in"><div class="tile-art a${i}">${art[i]}</div>${extra[i]}<span class="tname"><i class="lg lg${i}">${c.split(' ').map((w) => w[0]).join('')}</i>${mini ? '' : c}</span>${eq}</div></div>`).join('');
}
function heroStage(lang) {
  const h = home[lang], sh = (n) => `/assets/shots/${lang}-${n}.webp`;
  return `<div class="stage" aria-hidden="true"><div class="stage-in">
  <div class="halo"></div><div class="floor"></div>
  <div class="tvset"><div class="bezel"><div class="screen" data-cycle="4200">
    <img class="slide on" src="${sh('tv-home')}" width="1280" height="720" alt="" fetchpriority="high">
    <img class="slide" data-src="${sh('tv-movies')}" width="1280" height="720" alt="">
    <div class="slide mv mini" data-l="4">${mvTiles(lang, true)}</div>
    <img class="slide" data-src="${sh('tv-series')}" width="1280" height="720" alt="">
    <i class="glare"></i></div></div><div class="stand"><i></i></div></div>
  <div class="handset"><div class="hs"><div class="screen" data-cycle="3600">
    <img class="slide on" src="${sh('ph-home')}" width="540" height="960" alt="">
    <img class="slide" data-src="${sh('ph-movies')}" width="540" height="960" alt="">
    <img class="slide" data-src="${sh('ph-series')}" width="540" height="960" alt="">
    <i class="glare"></i></div><i class="island"></i></div></div>
  <div class="fchip f1"><span class="fi">${svg('l4', 2)}</span>${h.chips[0]}</div>
  <div class="fchip f2"><span class="fi">${svg('lock', 2)}</span>${h.chips[1]}</div>
  <div class="fchip f3"><i class="live-dot"></i>${h.chips[2]}</div>
</div></div>`;
}
function spotlight(lang) {
  const s = home[lang].spot, m = s.mv, k = s.kids;
  const kp = (cls, art, t, i) => `<div class="kp ${cls}" data-k="${i}"><img src="/assets/art/t${art}.svg" alt="" loading="lazy"><b>${t}</b>${cls === 'adult' ? `<span class="age">+16</span><span class="kl">${svg('lock', 2.2)}${k.ui.hidden}</span>` : ''}</div>`;
  const kids = [1022, 1034, 1039, 1012, 1002, 1029].map((a, i) => kp('kid', a, k.kidsT[i], i)).join('') + [1021, 1006, 1036].map((a, i) => kp('adult', a, k.otherT[i], i)).join('');
  const keys = [1, 2, 3, 4, 5, 6, 7, 8, 9, '', 0, '⌫'].map((x) => (x === '' ? '<i class="e"></i>' : `<i>${x}</i>`)).join('');
  return `<div class="spot-head rv"><span class="kicker">${svg('star', 2)}${s.kicker}</span><h2>${s.h}</h2><p>${s.p}</p></div>
  <div class="spot spot-mv rv">
    <div class="spot-copy"><span class="tag">${svg('l4', 2)}${m.tag}</span><h3>${m.h}</h3><p>${m.p}</p>
      <div class="mv-ctrl" role="group">${m.layouts.map((l, i) => `<button type="button" data-l="${i + 2}"${i === 2 ? ' class="on"' : ''}>${svg('l' + (i + 2), 1.8)}${l}</button>`).join('')}</div>
      <ul class="spot-ul">${m.ul.map((x) => `<li>${x}</li>`).join('')}</ul></div>
    <div class="spot-vis"><div class="tvframe" aria-hidden="true"><div class="mv big" data-l="4" data-auto>${mvTiles(lang, false)}</div><i class="glare"></i></div>
      <p class="mv-hint">${m.hint}</p></div>
  </div>
  <div class="spot spot-kids rv">
    <div class="spot-vis" aria-hidden="true"><div class="kstage">
      <div class="kphone" data-step="0"><div class="kscreen">
        <div class="khead"><b>Sahra</b><span class="kt">${k.ui.home}</span><span class="kbadge">${k.ui.badge}</span></div>
        <div class="kban"><img class="kb-n" src="/assets/art/w3015.svg" alt="" loading="lazy"><img class="kb-k" src="/assets/art/w3039.svg" alt="" loading="lazy"><b class="kb-n">${k.ui.banner}</b><b class="kb-k">${k.kidsT[1]}</b></div>
        <div class="kgrid">${kids}</div>
        <div class="ktab">${['tv', 'live', 'grid', 'search', 'star'].map((x, i) => `<i${i ? '' : ' class="on"'}>${svg(x, 1.9)}</i>`).join('')}</div>
        <div class="ksheet"><div><b>${k.ui.toggle}</b><small>${k.ui.hint}</small></div><span class="ksw"><i></i></span></div>
        <div class="kpin"><span class="kpl">${svg('lock', 2)}</span><b>${k.ui.pin}</b><span class="dots"><i></i><i></i><i></i><i></i></span>
          <span class="keys">${keys}</span><span class="kok">${svg('check', 2.6)}${k.ui.ok}</span></div>
        <i class="island"></i></div></div>
      <div class="kfloat k1">${svg('shield', 2)}<span>+18</span></div>
      <div class="kfloat k2">${svg('lock', 2)}<span>PIN</span></div>
    </div></div>
    <div class="spot-copy"><span class="tag">${svg('lock', 2)}${k.tag}</span><h3>${k.h}</h3><p>${k.p}</p>
      <ol class="ksteps">${k.steps.map(([a, b], i) => `<li data-s="${i}"><b>${a}</b><span>${b}</span><i></i></li>`).join('')}</ol>
      <ul class="spot-ul">${k.ul.map((x) => `<li>${x}</li>`).join('')}</ul></div>
  </div>`;
}

/* ---------- home ---------- */
function renderHome(lang) {
  const h = home[lang], t = ui[lang];
  const app = { '@type': 'SoftwareApplication', name: 'Sahra — IPTV Player', alternateName: ['سهرة', 'Sahra TV', 'Sahra IPTV'], applicationCategory: 'MultimediaApplication', applicationSubCategory: 'IPTV Player', installUrl: PLAY, downloadUrl: PLAY, operatingSystem: 'Samsung Tizen, Android, Android TV, Fire OS', inLanguage: ['ar', 'en'], offers: [{ '@type': 'Offer', name: 'Free', price: '0', priceCurrency: 'USD' }, { '@type': 'Offer', name: 'Premium yearly (7-day free trial)', price: '7.99', priceCurrency: 'USD' }, { '@type': 'Offer', name: 'Premium lifetime', price: '19.99', priceCurrency: 'USD' }], description: h.description, featureList: ['Xtream Codes', 'M3U playlists', 'QR code sign-in', 'EPG TV guide with reminders', 'Today\'s football matches linked to your channels', 'Multi-view', 'Phone as a TV remote', 'Family profiles', 'Offline downloads and recording', 'Pause and rewind live TV', 'Automatic stream fallback', 'Continue watching and recommendations', 'Voice search', 'Movie details and trailers (TMDB)', 'Kids mode with PIN', 'Chromecast', 'Picture-in-picture', 'App colours and category order', 'Encrypted backup by code', 'Arabic and English interface'], image: `${SITE}/assets/tv-home.webp`, screenshot: [`${SITE}/assets/tv-home.webp`, `${SITE}/assets/phone-home.webp`], url: url(lang), publisher: { '@id': `${SITE}/#org` } };
  const ld = [org, { '@type': 'WebSite', '@id': `${SITE}/#site`, url: `${SITE}/`, name: 'Sahra · سهرة', inLanguage: ['ar', 'en'], publisher: { '@id': `${SITE}/#org` } }, app, faqLd(h.faq)];
  const html = head(lang, { title: h.title, description: h.description, slug: '', ogTitle: h.ogTitle, ld }).replace('<link rel="stylesheet"', `<link rel="preload" as="image" href="/assets/shots/${lang}-tv-home.webp">\n<link rel="stylesheet"`)
    + header(lang, '') + `
<main id="main">
<section class="hero"><div class="wrap"><div>
  <span class="eyebrow rv"><i></i> ${h.eyebrow}</span>
  <h1 class="rv d1">${h.h1}</h1>
  <p class="lead rv d2">${h.lead}</p>
  <div class="cta rv d3"><a class="btn btn-primary" href="${PLAY}">${svg('dl', 2.2)}${h.cta1}</a><a class="btn btn-ghost" href="#features">${h.cta2}</a></div>
  <div class="trust rv d3">${h.trust.map((x) => `<span>${svg('check', 2.4)}${x}</span>`).join('')}</div>
</div>
${heroStage(lang)}</div></section>

<section id="features"><div class="wrap">
  ${spotlight(lang)}
  <div class="sec-head rv sec-gap"><h2>${h.featH}</h2><p>${h.featP}</p></div>
  <div class="grid3">
${h.features.map(([ic, ti, p, pr], i) => `    <article class="card rv${i % 3 ? ' d' + (i % 3) : ''}"><div class="ic-row"><div class="ic">${svg(ic)}</div>${pr ? `<span class="pbadge">${svg('crown', 2)}${h.premTag}</span>` : ''}</div><h3>${ti}</h3><p>${p}</p></article>`).join('\n')}
  </div>
</div></section>

<section id="premium"><div class="wrap">
  <div class="sec-head rv"><h2>${h.prem.h}</h2><p>${h.prem.p}</p></div>
  <div class="plans">
${h.prem.plans.map(([n, pr, sub, ul, flag], i) => `    <article class="card plan rv${i ? ' d' + i : ''}${flag ? ' best' : ''}">${flag ? `<span class="flag">${flag}</span>` : ''}<h3>${i ? svg('crown', 2) : ''}${n}</h3><div class="price">${pr}</div><div class="sub">${sub}</div><ul class="ticks">${ul.map((x) => `<li>${x}</li>`).join('')}</ul></article>`).join('\n')}
  </div>
  <p class="plans-note rv">${h.prem.note}</p>
</div></section>

<section id="platforms"><div class="wrap">
  <div class="sec-head rv"><h2>${h.platH}</h2><p>${h.platP}</p></div>
  <div class="platforms">
${h.plats.map(([ic, b, s, soon, link, live], i) => `    <${link ? `a href="${link === PLAY ? PLAY : href(lang, link)}"` : 'div'} class="card plat rv${i ? ' d' + i : ''}">${svg(ic, 1.7)}<b>${b}</b><span>${s}</span><br><span class="badge-soon${live ? ' badge-live' : ''}">${soon}</span></${link ? 'a' : 'div'}>`).join('\n')}
  </div>
</div></section>

<section><div class="wrap">
  <div class="show"><div class="rv"><h3>${h.show1[0]}</h3><p>${h.show1[1]}</p><ul>${h.show1[2].map((x) => `<li>${x}</li>`).join('')}</ul></div>
    <div class="shot rv d1"><img src="/assets/shots/${lang}-tv-home.webp" alt="${h.show1[3]}" width="1280" height="720" loading="lazy"></div></div>
  <div class="show"><div class="shot phone-shot rv"><img src="/assets/shots/${lang}-ph-series.webp" alt="${h.show2[3]}" width="540" height="960" loading="lazy"></div>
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

/* ---------- landing pages / blog articles ---------- */
const BLOG = 'guides';
const modified = (p) => p.updated || p.date || UPDATED;
const fmtDate = (lang, d) => new Date(d + 'T12:00:00Z').toLocaleDateString(lang === 'ar' ? 'ar-u-nu-latn' : 'en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });
const readMin = (c) => Math.max(2, Math.round(strip([c.lead, ...(c.sections || []).flatMap(([h, ps, ul]) => [h, ...(ps || []), ...(ul || [])]), ...(c.steps || []).flat(), ...(c.faq || []).flat()].join(' ')).split(/s+/).length / 180));
const byDate = () => [...pages].sort((a, b) => modified(b).localeCompare(modified(a)) || b.date.localeCompare(a.date));
function renderPage(p, lang) {
  const c = p[lang], t = ui[lang], b = t.blog;
  const ld = [org, crumbs(lang, [[t.home, url(lang)], [b.name, url(lang, BLOG)], [strip(c.h1), url(lang, p.slug)]]), { '@type': 'BlogPosting', headline: strip(c.h1), name: c.title, description: c.description, url: url(lang, p.slug), mainEntityOfPage: url(lang, p.slug), inLanguage: lang, datePublished: p.date, dateModified: modified(p), author: { '@id': `${SITE}/#org` }, publisher: { '@id': `${SITE}/#org` }, image: `${SITE}/assets/og.png`, articleSection: b.kinds[p.kind], isPartOf: { '@id': `${SITE}/${lang === 'en' ? 'en/' : ''}${BLOG}/#blog` } }];
  if (c.faq?.length) ld.push(faqLd(c.faq));
  if (c.steps) ld.push({ '@type': 'HowTo', name: strip(c.h1), description: c.description, totalTime: 'PT2M', step: c.steps.map(([n, x], i) => ({ '@type': 'HowToStep', position: i + 1, name: n, text: x })) });
  const sec = (c.sections || []).map(([h2, ps, ul]) => `<section class="doc-sec rv"><h2>${h2}</h2>${(ps || []).map((x) => `<p>${x}</p>`).join('')}${ul ? `<ul class="ticks">${ul.map((x) => `<li>${x}</li>`).join('')}</ul>` : ''}</section>`).join('\n');
  const steps = c.steps ? `<ol class="howto">${c.steps.map(([n, x]) => `<li class="card rv"><h3>${n}</h3><p>${x}</p></li>`).join('')}</ol>` : '';
  const rel = (p.related || []).map((s) => pages.find((x) => x.slug === s)).filter(Boolean)
    .map((r) => `<a class="card rel rv" href="${href(lang, r.slug)}"><b>${strip(r[lang].h1)}</b><span>${r[lang].description.slice(0, 110)}…</span></a>`).join('');
  const html = head(lang, { title: c.title, description: c.description, slug: p.slug, ld }) + header(lang, p.slug, true) + `
<main id="main" class="doc">
<section class="doc-hero"><div class="wrap">
  <nav class="crumbs" aria-label="breadcrumb"><a href="${href(lang)}">${t.home}</a> <span>/</span> <a href="${href(lang, BLOG)}">${b.name}</a> <span>/</span> ${strip(c.h1)}</nav>
  <a class="post-kind" href="${href(lang, BLOG)}#${p.kind}">${b.kinds[p.kind]}</a>
  <h1 class="rv">${c.h1}</h1>
  <p class="lead rv d1">${c.lead}</p>
  <p class="post-meta rv d1"><span>${b.published} <time datetime="${p.date}">${fmtDate(lang, p.date)}</time></span>${modified(p) !== p.date ? `<span>${b.updated} <time datetime="${modified(p)}">${fmtDate(lang, modified(p))}</time></span>` : ''}<span>${readMin(c)} ${b.min}</span></p>
  <div class="cta rv d2"><a class="btn btn-primary" href="${p.slug === 'samsung-tv-iptv' ? '#download' : PLAY}">${t.download}</a></div>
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

/* ---------- testers thank-you page ---------- */
function renderTest(lang) {
  const c = test[lang], t = ui[lang], slug = 'test';
  const fill = (x) => x.replace(/\{(\w+)\}/g, (_, k) => TEST[k]);
  const html = head(lang, { title: c.title, description: c.description, slug, ld: [org] }).replace('index, follow, max-image-preview:large, max-snippet:-1', 'noindex') + header(lang, slug, true) + `
<main id="main" class="doc">
<section class="doc-hero"><div class="wrap">
  <nav class="crumbs" aria-label="breadcrumb"><a href="${href(lang)}">${t.home}</a> <span>/</span> ${strip(c.h1)}</nav>
  <h1 class="rv">${c.h1}</h1>
  <p class="lead rv d1">${c.lead}</p>
  <div class="cta rv d2"><a class="btn btn-primary" href="${PLAY}">${svg('dl', 2.2)}${t.play}</a></div>
</div></section>
<div class="wrap doc-body">
<ol class="howto">${c.steps.map(([n, x]) => `<li class="card rv"><h3>${n}</h3><p>${fill(x)}</p></li>`).join('')}</ol>
</div>
${faqHtml(lang, c.faq)}
</main>
` + footer(lang);
  write(`${lang === 'en' ? 'en/' : ''}${slug}/index.html`, html);
}

/* ---------- API / MCP docs (English) ---------- */
function renderApiDocs() {
  const lang = 'en', slug = 'docs/api';
  const ep = [['GET /api/v1/info?lang=en|ar', 'App facts: platforms, subscription types, features, price, privacy, install status.'],
    ['GET /api/v1/setup?device=samsung-tv|android-tv|fire-tv|android-phone|ios&lang=en|ar', 'Install status for the device and the setup steps.'],
    ['GET /api/v1/faq?q=...&lang=en|ar', 'Best matching questions and answers (all of them when q is empty).'],
    ['GET /api/v1/pages?lang=en|ar', 'Pages of this site with URLs and descriptions.'],
    ['GET /api/v1/health', 'Health check.']];
  const html = head(lang, { title: 'Sahra API and MCP server for AI agents | Sahra', description: 'Public read-only API and MCP server with facts about the Sahra IPTV player: devices, setup steps, features and FAQ. No authentication.', slug, ld: [org], alt: false }) + header(lang, slug, true) + `
<main id="main" class="legal"><div class="wrap">
  <h1>Sahra API and MCP server</h1>
  <p>Read-only, public endpoints for AI agents and developers that answer questions about the Sahra IPTV player app. No authentication, no user data, CORS open. Sahra provides no channels or streams, and neither do these endpoints.</p>
  <h2 id="rest">REST API</h2>
  <p>Base URL <code>${SITE}/api/v1</code>, JSON responses. OpenAPI description: <a href="/api/openapi.json">/api/openapi.json</a>.</p>
  <ul>${ep.map(([e, d]) => `<li><code>${esc(e)}</code>: ${d}</li>`).join('')}</ul>
  <h2 id="mcp">MCP server</h2>
  <p>Streamable HTTP endpoint <code>${SITE}/mcp</code> (JSON-RPC over POST, stateless, no auth). Server card: <a href="/.well-known/mcp/server-card.json">/.well-known/mcp/server-card.json</a>.</p>
  <ul>${TOOLS.map(([n, d]) => `<li><code>${n}</code>: ${d}</li>`).join('')}</ul>
  <h2 id="discovery">Discovery</h2>
  <ul><li><a href="/.well-known/api-catalog">/.well-known/api-catalog</a> (RFC 9727)</li><li><a href="/.well-known/ai-catalog.json">/.well-known/ai-catalog.json</a> (ARD)</li><li><a href="/.well-known/agent-skills/index.json">/.well-known/agent-skills/index.json</a> (agent skills)</li><li><a href="/llms.txt">/llms.txt</a></li><li>Every page is also available as markdown: send <code>Accept: text/markdown</code> or add <code>index.md</code> to the URL.</li></ul>
  <p>Contact: <a href="mailto:support@sahratv.app">support@sahratv.app</a></p>
</div></main>
` + footer(lang);
  write(`${slug}/index.html`, html);
}

/* ---------- blog index (/guides/) ---------- */
function renderBlog(lang) {
  const t = ui[lang], b = t.blog, list = byDate();
  const kinds = Object.keys(b.kinds);
  const ld = [org, crumbs(lang, [[t.home, url(lang)], [b.name, url(lang, BLOG)]]), { '@type': 'Blog', '@id': `${url(lang, BLOG)}#blog`, name: strip(b.h1), description: b.description, url: url(lang, BLOG), inLanguage: lang, publisher: { '@id': `${SITE}/#org` }, blogPost: list.map((p) => ({ '@type': 'BlogPosting', headline: strip(p[lang].h1), url: url(lang, p.slug), datePublished: p.date, dateModified: modified(p) })) }];
  const card = (p, i) => `<a class="card post rv" href="${href(lang, p.slug)}" data-kind="${p.kind}"${i === 0 ? ' data-new' : ''}>
    <span class="post-top"><span class="post-kind">${b.kinds[p.kind]}</span><time datetime="${modified(p)}">${fmtDate(lang, modified(p))}</time></span>
    <h2>${strip(p[lang].h1)}</h2>
    <p>${p[lang].description}</p>
    <span class="post-more">${b.read} · ${readMin(p[lang])} ${b.min}</span>
  </a>`;
  const html = head(lang, { title: b.title, description: b.description, slug: BLOG, ld }) + header(lang, BLOG, true) + `
<main id="main" class="doc blog">
<section class="doc-hero"><div class="wrap">
  <nav class="crumbs" aria-label="breadcrumb"><a href="${href(lang)}">${t.home}</a> <span>/</span> ${b.name}</nav>
  <h1 class="rv">${b.h1}</h1>
  <p class="lead rv d1">${b.lead}</p>
  <div class="post-filter rv d2" role="group" aria-label="${b.name}"><button type="button" class="on" data-f="">${b.all}</button>${kinds.map((k) => `<button type="button" data-f="${k}" id="${k}">${b.kinds[k]}</button>`).join('')}</div>
</div></section>
<div class="wrap"><div class="posts">
${list.map(card).join('\n')}
</div></div>
${ctaHtml(lang)}
</main>
<script>(function(){var bs=document.querySelectorAll('.post-filter button'),cs=document.querySelectorAll('.posts .post');function go(f){bs.forEach(function(x){x.classList.toggle('on',x.dataset.f===f)});cs.forEach(function(c){c.hidden=!!f&&c.dataset.kind!==f})}bs.forEach(function(x){x.addEventListener('click',function(){go(x.dataset.f);history.replaceState(null,'',x.dataset.f?'#'+x.dataset.f:location.pathname)})});var h=location.hash.slice(1);if(h&&document.querySelector('[data-f="'+h+'"]'))go(h)})();</script>
` + footer(lang);
  write(`${lang === 'en' ? 'en/' : ''}${BLOG}/index.html`, html);
}

/* ---------- run ---------- */
for (const lang of ['ar', 'en']) {
  renderHome(lang);
  for (const p of pages) renderPage(p, lang);
  renderBlog(lang);
  for (const s of Object.keys(legal)) renderLegal(s, lang);
  renderTest(lang);
}
renderApiDocs();

// sitemap with hreflang pairs
const slugs = [['', '1.0', UPDATED], [BLOG, '0.9', modified(byDate()[0])], ...pages.map((p) => [p.slug, '0.8', modified(p)]), ...Object.keys(legal).map((s) => [s, '0.3', UPDATED])];
const sm = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${slugs.flatMap(([s, pr, lm]) => ['ar', 'en'].map((l) => `  <url><loc>${url(l, s)}</loc><xhtml:link rel="alternate" hreflang="ar" href="${url('ar', s)}"/><xhtml:link rel="alternate" hreflang="en" href="${url('en', s)}"/><xhtml:link rel="alternate" hreflang="x-default" href="${url('en', s)}"/><lastmod>${lm}</lastmod><priority>${pr}</priority></url>`)).join('\n')}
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

## For AI agents
- [API and MCP server docs](${SITE}/docs/api/): read-only facts about Sahra (devices, setup, FAQ); MCP endpoint ${SITE}/mcp
- [Knowledge file](${SITE}/agent/knowledge.json)
- Every page is available as markdown (Accept: text/markdown, or index.md)
`;
write('llms.txt', llms);
buildAgents({ root, SITE, url, strip, pages, home, UPDATED, write, written });
console.log(written.length, 'files written');
