// All site copy, Arabic (Modern Standard) and English. build.mjs turns it into pages.
// Keyword plan: each landing page owns one search intent; the home page owns the brand + "IPTV player".

export const UPDATED = '2026-12-22';

export const ui = {
  ar: {
    dir: 'rtl', locale: 'ar_AR', other: 'en', otherLabel: 'English',
    nav: [['/#features', 'المميزات'], ['/#premium', 'Premium'], ['/#platforms', 'المنصات'], ['/guides/', 'المدونة'], ['/#faq', 'الأسئلة الشائعة']],
    download: 'حمّل التطبيق', skip: 'تخطَّ إلى المحتوى', home: 'الرئيسية',
    footer: [['/privacy/', 'سياسة الخصوصية'], ['/terms/', 'شروط الاستخدام'], ['/delete-data/', 'حذف البيانات'], ['#consent', 'إعدادات ملفات تعريف الارتباط']],
    footerPages: 'صفحات مفيدة',
    footTag: 'مشغّل IPTV عربي بأسلوب منصات البث، لشاشة سامسونج وأندرويد تي في والجوال. مجاني وبدون إعلانات.',
    footCols: ['التطبيق', 'دليلك إلى IPTV', 'قانوني'], footSoon: 'قريباً', footGet: 'حمّله من', footTop: 'للأعلى', footMade: 'صُنع بعناية للسهرات العربية',
    footStores: [['tv', 'متجر سامسونج'], ['phone', 'Google Play']],
    disclaimer: 'سهرة مشغّل وسائط فقط، ولا يقدّم أو يبيع أي قنوات أو محتوى. المستخدم مسؤول عن الاشتراك الذي يضيفه.',
    faq: 'الأسئلة الشائعة', related: 'اقرأ أيضاً', updated: 'آخر تحديث',
    ctaTitle: 'جاهز لسهرتك؟', ctaText: 'سهرة متوفر الآن على Google Play للجوال والتابلت وأندرويد تي في، وقريباً على متجر سامسونج.',
    play: 'حمّله من Google Play', notify: 'أبلغني عند توفره على سامسونج', contact: 'تواصل معنا',
    blog: {
      name: 'المدونة', title: 'مدونة سهرة: أدلة IPTV وشروحات التشغيل على التلفزيون والجوال',
      description: 'مقالات وأدلة عربية عن IPTV: ما هو IPTV، اختيار الاشتراك، حل مشكلة التقطيع، تشغيل Xtream Codes و M3U على سامسونج وأندرويد تي في، ومقارنات بين المشغّلات.',
      h1: 'مدونة <span class="grad-text">سهرة</span>',
      lead: 'أدلة عملية بالعربية تساعدك على فهم IPTV وتشغيل اشتراكك على التلفزيون والجوال بدون تعقيد. نضيف مقالات جديدة باستمرار.',
      all: 'الكل', kinds: { guides: 'أدلة وشروحات', devices: 'الأجهزة', players: 'المشغّلات والصيغ', compare: 'مقارنات' },
      published: 'نُشر في', updated: 'آخر تحديث', read: 'اقرأ المقال', min: 'دقائق قراءة',
    },
  },
  en: {
    dir: 'ltr', locale: 'en_US', other: 'ar', otherLabel: 'العربية',
    nav: [['/en/#features', 'Features'], ['/en/#premium', 'Premium'], ['/en/#platforms', 'Platforms'], ['/en/guides/', 'Blog'], ['/en/#faq', 'FAQ']],
    download: 'Get the app', skip: 'Skip to content', home: 'Home',
    footer: [['/en/privacy/', 'Privacy policy'], ['/en/terms/', 'Terms of use'], ['/en/delete-data/', 'Delete data'], ['#consent', 'Cookie settings']],
    footerPages: 'Useful pages',
    footTag: 'A streaming-style IPTV player for Samsung TVs, Android TV and phones. Free, with no ads.',
    footCols: ['App', 'IPTV guides', 'Legal'], footSoon: 'Coming soon', footGet: 'Get it on', footTop: 'Back to top', footMade: 'Crafted for movie nights',
    footStores: [['tv', 'Samsung store'], ['phone', 'Google Play']],
    disclaimer: 'Sahra is a media player only. It does not provide or sell any channels or content. Users are responsible for the subscriptions they add.',
    faq: 'Frequently asked questions', related: 'Read next', updated: 'Last updated',
    ctaTitle: 'Ready for movie night?', ctaText: 'Sahra is available now on Google Play for phones, tablets and Android TV, and coming soon to the Samsung store.',
    play: 'Get it on Google Play', notify: 'Notify me when it is on Samsung', contact: 'Contact us',
    blog: {
      name: 'Blog', title: 'Sahra Blog: IPTV Guides and How-tos for TV and Phone',
      description: 'Guides and articles about IPTV: what IPTV is, choosing a subscription, fixing buffering, playing Xtream Codes and M3U on Samsung and Android TV, and player comparisons.',
      h1: 'The Sahra <span class="grad-text">blog</span>',
      lead: 'Practical guides to understand IPTV and play your subscription on your TV and phone without the hassle. New articles are added regularly.',
      all: 'All', kinds: { guides: 'Guides', devices: 'Devices', players: 'Players & formats', compare: 'Comparisons' },
      published: 'Published', updated: 'Updated', read: 'Read article', min: 'min read',
    },
  },
};

/* ---------- landing pages: one search intent each ---------- */
export const pages = [
  {
    slug: 'samsung-tv-iptv',
    date: '2026-12-01', kind: 'devices',
    ar: {
      title: 'مشغل IPTV لتلفزيون سامسونج الذكي (Tizen) | سهرة',
      description: 'سهرة تطبيق IPTV مجاني لشاشات سامسونج الذكية بنظام Tizen: تشغيل Xtream Codes وروابط M3U، دليل برامج EPG، مشاهدة متعددة، وواجهة عربية كاملة تعمل بالريموت.',
      h1: 'أفضل تجربة IPTV على <span class="grad-text">شاشة سامسونج</span>',
      lead: 'سهرة مصمم خصيصاً لتلفزيونات سامسونج الذكية بنظام Tizen، ويشغّل اشتراك IPTV الخاص بك بمشغّل التلفزيون الأصلي لأسرع بدء تشغيل وأعلى جودة.',
      sections: [
        ['لماذا سهرة على تلفزيون سامسونج؟', ['يعتمد سهرة على مشغّل الفيديو المدمج في تلفزيون سامسونج (AVPlay)، فيبدأ البث خلال لحظات ويدعم جودة 4K و HDR عندما يوفرها مزوّد الخدمة.', 'الواجهة مصممة للريموت من أول زر: تنقّل سلس بالأسهم، تغيير القنوات بالأرقام وأزرار CH، وتقديم وترجيع ذكي.']],
        ['المميزات على Tizen', null, ['تشغيل اشتراكات Xtream Codes وروابط M3U و M3U8', 'دليل برامج EPG كامل مع إعادة المشاهدة للقنوات التي تدعم الأرشيف', 'مشاهدة متعددة حتى 4 قنوات على الشاشة نفسها', 'متابعة المشاهدة والانتقال التلقائي للحلقة التالية', 'وضع الأطفال والرقابة الأبوية برقم سري', 'واجهة عربية وإنجليزية كاملة من اليمين إلى اليسار']],
        ['الطرازات المدعومة', ['يعمل سهرة على تلفزيونات سامسونج الذكية بنظام Tizen من إصدار 2017 فما بعد، بما فيها سلاسل Crystal UHD و QLED و Neo QLED و OLED و The Frame.']],
      ],
      faq: [
        ['هل يعمل سهرة على كل شاشات سامسونج؟', 'يعمل على تلفزيونات سامسونج الذكية بنظام Tizen من 2017 فما بعد. الشاشات الأقدم بنظام Orsay غير مدعومة.'],
        ['كيف أحمّل سهرة على تلفزيون سامسونج؟', 'سيتوفر سهرة في متجر تطبيقات سامسونج (Samsung Apps). ابحث عن "Sahra" أو "سهرة" وثبّته، ثم أضف بيانات اشتراكك.'],
        ['هل أحتاج جهازاً إضافياً مثل Fire Stick؟', 'لا. سهرة يعمل مباشرة على التلفزيون دون أي جهاز إضافي.'],
      ],
    },
    en: {
      title: 'IPTV Player for Samsung Smart TV (Tizen) | Sahra',
      description: 'Sahra is a free IPTV app for Samsung Smart TVs running Tizen: Xtream Codes and M3U playlists, EPG TV guide, multi-view and a remote-first interface in English and Arabic.',
      h1: 'The best IPTV experience on <span class="grad-text">Samsung TV</span>',
      lead: 'Sahra is built for Samsung Smart TVs running Tizen. It plays your own IPTV subscription with the TV’s native player for the fastest start and the best picture.',
      sections: [
        ['Why Sahra on a Samsung TV?', ['Sahra uses the TV’s built-in video engine (AVPlay), so streams start in moments and play in 4K and HDR when your provider offers them.', 'Every screen is designed for the remote: smooth arrow navigation, number keys and CH buttons for channels, and smart seeking.']],
        ['Features on Tizen', null, ['Xtream Codes, M3U and M3U8 playlists', 'Full EPG TV guide with catch-up on supported channels', 'Multi-view: up to 4 channels on one screen', 'Continue watching with automatic next episode', 'Kids mode and PIN parental controls', 'Full English and Arabic (right-to-left) interface']],
        ['Supported models', ['Sahra runs on Samsung Smart TVs with Tizen from 2017 onwards, including Crystal UHD, QLED, Neo QLED, OLED and The Frame.']],
      ],
      faq: [
        ['Does Sahra work on every Samsung TV?', 'It works on Samsung Smart TVs running Tizen from 2017 onwards. Older Orsay models are not supported.'],
        ['How do I install Sahra on a Samsung TV?', 'Sahra will be available in the Samsung Apps store. Search for “Sahra”, install it, then add your subscription details.'],
        ['Do I need an extra device like a Fire Stick?', 'No. Sahra runs directly on the TV with no extra hardware.'],
      ],
    },
    related: ['guides/setup', 'xtream-codes-player', 'android-tv-iptv'],
  },
  {
    slug: 'android-tv-iptv',
    date: '2026-12-01', kind: 'devices',
    ar: {
      title: 'تطبيق IPTV لأندرويد تي في وجوجل تي في وفاير تي في | سهرة',
      description: 'سهرة مشغل IPTV مجاني لأندرويد تي في وجوجل تي في و Fire TV والجوال: Xtream Codes و M3U، دليل برامج، Chromecast، صورة داخل صورة، وواجهة عربية.',
      h1: 'تطبيق IPTV لـ <span class="grad-text">أندرويد تي في</span> والجوال',
      lead: 'نسخة واحدة من سهرة تعمل على أندرويد تي في وجوجل تي في وأجهزة Fire TV والجوالات والتابلت، بتجربة متناسقة على كل الشاشات.',
      sections: [
        ['على شاشة التلفزيون', ['واجهة مخصصة للريموت تظهر في قائمة تطبيقات التلفزيون، مع تشغيل سريع بمشغّل أندرويد الأصلي ودعم المشاهدة المتعددة.']],
        ['على الجوال والتابلت', null, ['تصميم بأسلوب تطبيقات البث الكبرى مع شريط تبويب سفلي', 'استخدم جوالك ريموت للتلفزيون، وامسح رمز QR لتسجيل الدخول على الشاشة', 'نزّل الأفلام والحلقات للمشاهدة بدون إنترنت، مع تنبيهات البرامج والمباريات', 'صورة داخل صورة لمتابعة المشاهدة أثناء استخدام تطبيقات أخرى', 'إرسال الفيديو إلى التلفزيون عبر Chromecast', 'دليل البرامج ووضع الأطفال على الجوال أيضاً']],
        ['الأجهزة المدعومة', ['أندرويد 7 فما بعد على الجوالات والتابلت، وأجهزة Android TV و Google TV، و Chromecast with Google TV، و Amazon Fire TV Stick.']],
      ],
      faq: [
        ['هل يعمل سهرة على Fire TV Stick؟', 'نعم، يعمل على أجهزة Amazon Fire TV التي تعمل بنظام Fire OS المبني على أندرويد.'],
        ['هل يدعم سهرة Chromecast؟', 'نعم، يمكنك إرسال الفيلم أو القناة من جوالك إلى أي جهاز Chromecast أو تلفزيون يدعم Google Cast.'],
        ['هل التطبيق مجاني على Google Play؟', 'نعم، سهرة مجاني وبدون إعلانات. تحتاج فقط إلى اشتراك IPTV من مزوّد خدمة. وهناك اشتراك Premium اختياري للميزات المتقدمة مع تجربة مجانية 7 أيام.'],
      ],
    },
    en: {
      title: 'IPTV App for Android TV, Google TV & Fire TV | Sahra',
      description: 'Sahra is a free IPTV player for Android TV, Google TV, Fire TV and phones: Xtream Codes and M3U, TV guide, Chromecast, picture-in-picture and an Arabic interface.',
      h1: 'IPTV for <span class="grad-text">Android TV</span> and phones',
      lead: 'One Sahra app runs on Android TV, Google TV, Fire TV devices, phones and tablets, with the same polished experience on every screen.',
      sections: [
        ['On the big screen', ['A remote-first interface that appears in your TV’s app row, with fast native Android playback and multi-view.']],
        ['On phones and tablets', null, ['Streaming-app style design with a bottom tab bar', 'Use your phone as a TV remote, and scan a QR code to sign in on the TV', 'Download movies and episodes to watch offline, with show and match reminders', 'Picture-in-picture while you use other apps', 'Cast to your TV with Chromecast', 'TV guide and kids mode on mobile too']],
        ['Supported devices', ['Android 7 and later on phones and tablets, Android TV and Google TV devices, Chromecast with Google TV and Amazon Fire TV Stick.']],
      ],
      faq: [
        ['Does Sahra work on Fire TV Stick?', 'Yes. It runs on Amazon Fire TV devices with Fire OS, which is based on Android.'],
        ['Does Sahra support Chromecast?', 'Yes. Cast a movie or channel from your phone to any Chromecast or Google Cast TV.'],
        ['Is the app free on Google Play?', 'Yes. Sahra is free with no ads. You only need an IPTV subscription from a provider. An optional Premium plan adds advanced features, with a 7-day free trial.'],
      ],
    },
    related: ['guides/setup', 'samsung-tv-iptv', 'm3u-player'],
  },
  {
    slug: 'xtream-codes-player',
    date: '2026-12-01', kind: 'players',
    ar: {
      title: 'مشغل Xtream Codes (اكستريم كود) لشاشات سامسونج وأندرويد | سهرة',
      description: 'شغّل اشتراك Xtream Codes على تلفزيون سامسونج وأندرويد تي في والجوال مع سهرة: قنوات مباشرة وأفلام ومسلسلات ودليل برامج، بإدخال رابط السيرفر واسم المستخدم وكلمة المرور.',
      h1: 'مشغل <span class="grad-text">Xtream Codes</span> بواجهة عربية',
      lead: 'أدخل رابط السيرفر واسم المستخدم وكلمة المرور من مزوّد الخدمة، ويرتّب سهرة لك القنوات والأفلام والمسلسلات ودليل البرامج تلقائياً.',
      sections: [
        ['ما هو Xtream Codes؟', ['Xtream Codes (ويُكتب أحياناً اكستريم كود) هو أسلوب ربط شائع يستخدمه مزوّدو IPTV. بدلاً من رابط قائمة طويل، تحصل على ثلاث معلومات: رابط السيرفر، واسم المستخدم، وكلمة المرور.']],
        ['ماذا يعرض سهرة من اشتراكك؟', null, ['القنوات المباشرة مرتّبة حسب التصنيفات مع المفضلة', 'الأفلام والمسلسلات مع الصور والقصة والتقييم', 'دليل البرامج EPG وإعادة المشاهدة إن كان السيرفر يدعمها', 'تاريخ انتهاء الاشتراك وعدد الاتصالات المسموحة']],
        ['أكثر من اشتراك', ['يمكنك إضافة عدة اشتراكات والتبديل بينها من الإعدادات. تُحفظ البيانات على جهازك فقط.']],
      ],
      faq: [
        ['من أين أحصل على بيانات Xtream Codes؟', 'يرسلها مزوّد خدمة IPTV الذي اشتركت معه. سهرة لا يبيع اشتراكات ولا يقدّم محتوى.'],
        ['لماذا يظهر خطأ في تسجيل الدخول؟', 'تأكد من كتابة رابط السيرفر مع المنفذ إن وُجد (مثل http://example.com:8080) ومن صحة اسم المستخدم وكلمة المرور، ومن أن الاشتراك فعّال.'],
        ['ما الفرق بين Xtream Codes و M3U؟', 'Xtream Codes يعطي معلومات أغنى مثل التصنيفات ودليل البرامج والأفلام والمسلسلات، بينما M3U قائمة روابط. سهرة يدعم الاثنين.'],
      ],
    },
    en: {
      title: 'Xtream Codes Player for Samsung TV & Android | Sahra',
      description: 'Play your Xtream Codes subscription on Samsung TV, Android TV and phones with Sahra: live TV, movies, series and EPG from just the server URL, username and password.',
      h1: 'A beautiful <span class="grad-text">Xtream Codes</span> player',
      lead: 'Enter the server URL, username and password from your provider and Sahra organises live TV, movies, series and the TV guide for you.',
      sections: [
        ['What is Xtream Codes?', ['Xtream Codes is a common way IPTV providers share access. Instead of a long playlist link, you get three details: server URL, username and password.']],
        ['What Sahra shows from your subscription', null, ['Live channels by category, with favourites', 'Movies and series with artwork, plot and rating', 'EPG TV guide and catch-up when the server supports it', 'Subscription expiry and allowed connections']],
        ['Multiple subscriptions', ['Add several subscriptions and switch between them in Settings. Details stay on your device only.']],
      ],
      faq: [
        ['Where do I get Xtream Codes details?', 'From the IPTV provider you subscribed with. Sahra does not sell subscriptions or provide content.'],
        ['Why does login fail?', 'Check the server URL includes the port if there is one (e.g. http://example.com:8080), that the username and password are correct, and that the subscription is active.'],
        ['Xtream Codes or M3U?', 'Xtream Codes gives richer data such as categories, EPG, movies and series; M3U is a list of links. Sahra supports both.'],
      ],
    },
    related: ['guides/setup', 'm3u-player', 'samsung-tv-iptv'],
  },
  {
    slug: 'm3u-player',
    date: '2026-12-01', kind: 'players', updated: '2026-12-05',
    ar: {
      title: 'تشغيل قائمة تشغيل IPTV (رابط M3U و M3U8) على التلفزيون والجوال | سهرة',
      description: 'شغّل قائمة تشغيل IPTV بصيغة M3U أو M3U8 على شاشة سامسونج وأندرويد تي في والجوال مع سهرة: الصق رابط القائمة وشاهد القنوات مرتّبة مع الشعارات ودليل البرامج.',
      h1: 'شغّل <span class="grad-text">قائمة تشغيل IPTV</span> بصيغة M3U و M3U8',
      lead: 'الصق رابط قائمة M3U من مزوّد الخدمة، ويحوّلها سهرة إلى قنوات مرتّبة بالتصنيفات والشعارات خلال ثوانٍ.',
      sections: [
        ['كيف أشغّل قائمة تشغيل IPTV؟', null, ['انسخ رابط قائمة التشغيل (M3U) الذي أرسله لك مزوّد الخدمة', 'افتح سهرة واختر M3U عند إضافة الحساب', 'الصق الرابط واضغط دخول، فتظهر القنوات مرتّبة بالتصنيفات']],
        ['ما هو رابط M3U؟', ['M3U ملف قائمة تشغيل يحتوي على روابط القنوات وأسمائها وشعاراتها. M3U8 هو الصيغة نفسها بترميز UTF-8، ويُستخدم أيضاً لبث HLS.']],
        ['ماذا يفعل سهرة بالقائمة؟', null, ['يقرأ التصنيفات (group-title) ويعرضها كأقسام', 'يعرض شعارات القنوات (tvg-logo)', 'يربط دليل البرامج عبر tvg-id عند توفّره', 'يتعرّف على الأفلام والمسلسلات إن كانت في القائمة']],
      ],
      faq: [
        ['هل يدعم سهرة ملفات M3U المحلية؟', 'يدعم سهرة روابط M3U و M3U8 عبر الإنترنت (http أو https).'],
        ['القائمة كبيرة جداً، هل سيتحمّلها التطبيق؟', 'نعم، سهرة مصمم للقوائم الكبيرة التي تحتوي على آلاف القنوات، مع بحث فوري.'],
      ],
    },
    en: {
      title: 'M3U & M3U8 Player for IPTV on TV and Phone | Sahra',
      description: 'Play M3U and M3U8 playlists on Samsung TV, Android TV and phones with Sahra: paste your playlist link and get organised channels with logos and a TV guide.',
      h1: 'A fast, tidy <span class="grad-text">M3U & M3U8</span> player',
      lead: 'Paste the M3U link from your provider and Sahra turns it into organised channels with categories and logos in seconds.',
      sections: [
        ['How do I play an IPTV playlist?', null, ['Copy the playlist (M3U) link your provider sent you', 'Open Sahra and choose M3U when adding an account', 'Paste the link and sign in; channels appear organised by category']],
        ['What is an M3U link?', ['M3U is a playlist file that lists channel links, names and logos. M3U8 is the same format in UTF-8 and is also used for HLS streaming.']],
        ['What Sahra does with your playlist', null, ['Reads categories (group-title) and shows them as sections', 'Shows channel logos (tvg-logo)', 'Links the TV guide through tvg-id when available', 'Recognises movies and series in the playlist']],
      ],
      faq: [
        ['Does Sahra support local M3U files?', 'Sahra supports M3U and M3U8 links over the internet (http or https).'],
        ['My playlist is huge. Will it cope?', 'Yes. Sahra is built for big playlists with thousands of channels and has instant search.'],
      ],
    },
    related: ['guides/setup', 'xtream-codes-player', 'android-tv-iptv'],
  },
  {
    slug: 'guides/setup',
    date: '2026-12-01', kind: 'guides',
    howto: true,
    ar: {
      title: 'طريقة تشغيل IPTV على تلفزيون سامسونج وأندرويد خطوة بخطوة | سهرة',
      description: 'دليل بالصور: كيف تضيف اشتراك Xtream Codes أو رابط M3U في تطبيق سهرة على شاشة سامسونج أو أندرويد تي في أو الجوال وتبدأ المشاهدة خلال دقيقة.',
      h1: 'طريقة تشغيل IPTV <span class="grad-text">خطوة بخطوة</span>',
      lead: 'ثلاث خطوات فقط تفصلك عن المشاهدة. يعمل هذا الدليل على تلفزيون سامسونج وأندرويد تي في والجوال.',
      steps: [
        ['ثبّت تطبيق سهرة', 'من متجر سامسونج على التلفزيون، أو من Google Play على أندرويد تي في والجوال. ابحث عن "Sahra" أو "سهرة".'],
        ['اختر نوع الاشتراك', 'عند فتح التطبيق لأول مرة اختر Xtream Codes إن كان لديك رابط سيرفر واسم مستخدم وكلمة مرور، أو M3U إن كان لديك رابط قائمة.'],
        ['أدخل البيانات', 'اكتب رابط السيرفر مع المنفذ (مثل http://example.com:8080) واسم المستخدم وكلمة المرور، أو الصق رابط M3U كاملاً.'],
        ['ابدأ المشاهدة', 'يحمّل سهرة القنوات والأفلام والمسلسلات ودليل البرامج. اختر قناة أو فيلماً واضغط تشغيل.'],
      ],
      sections: [['نصائح لتجربة أفضل', null, ['استخدم اتصالاً سلكياً أو شبكة 5GHz للبث بجودة 4K', 'فعّل وضع الأطفال من الإعدادات إن كان الجهاز يستخدمه أطفال', 'استخدم زر المفضلة لتجميع قنواتك الأساسية في مكان واحد']]],
      faq: [
        ['لا تظهر القنوات بعد تسجيل الدخول، ماذا أفعل؟', 'تأكد من أن الاشتراك فعّال وأن رابط السيرفر صحيح، ثم أعد تحميل القوائم من الإعدادات.'],
        ['هل أحتاج إلى إنشاء حساب في سهرة؟', 'لا. لا يتطلب سهرة أي حساب، وتُحفظ بياناتك على جهازك.'],
        ['هل أستطيع استخدام الاشتراك على جهازين؟', 'نعم إن كان اشتراكك يسمح بأكثر من اتصال. أضف البيانات نفسها في سهرة على التلفزيون والجوال، وستجد عدد الاتصالات في صفحة الحساب.'],
      ],
    },
    en: {
      title: 'How to Set Up IPTV on Samsung TV & Android, Step by Step | Sahra',
      description: 'Step-by-step guide: add an Xtream Codes subscription or M3U link in the Sahra app on Samsung TV, Android TV or your phone and start watching in a minute.',
      h1: 'Set up IPTV <span class="grad-text">step by step</span>',
      lead: 'Three steps and you are watching. This guide works on Samsung TV, Android TV and phones.',
      steps: [
        ['Install Sahra', 'From the Samsung store on your TV, or Google Play on Android TV and phones. Search for “Sahra”.'],
        ['Choose your subscription type', 'On first launch pick Xtream Codes if you have a server URL, username and password, or M3U if you have a playlist link.'],
        ['Enter your details', 'Type the server URL with its port (e.g. http://example.com:8080), username and password, or paste the full M3U link.'],
        ['Start watching', 'Sahra loads channels, movies, series and the TV guide. Pick something and press play.'],
      ],
      sections: [['Tips for the best experience', null, ['Use Ethernet or 5 GHz Wi-Fi for 4K streams', 'Turn on kids mode in Settings if children use the device', 'Use favourites to keep your main channels in one place']]],
      faq: [
        ['No channels after login. What now?', 'Check the subscription is active and the server URL is correct, then reload the lists from Settings.'],
        ['Do I need a Sahra account?', 'No. Sahra needs no account and keeps your details on your device.'],
        ['Can I use my subscription on two devices?', 'Yes, if your subscription allows more than one connection. Add the same details in Sahra on the TV and the phone; the account page shows your connections.'],
      ],
    },
    related: ['iptv-subscription', 'guides/iptv-buffering', 'xtream-codes-player'],
  },
  {
    slug: 'iptv-smarters-alternative',
    date: '2026-12-01', kind: 'compare',
    ar: {
      title: 'بديل IPTV Smarters بواجهة عربية: مقارنة مع سهرة | سهرة',
      description: 'تبحث عن بديل لتطبيق IPTV Smarters؟ قارن مميزات سهرة: واجهة عربية بأسلوب منصات البث، مشاهدة متعددة، وضع أطفال، ودعم Xtream Codes و M3U مجاناً وبدون إعلانات.',
      h1: 'بديل عربي لتطبيقات <span class="grad-text">IPTV Smarters</span>',
      lead: 'إن كنت تستخدم IPTV Smarters أو تطبيقاً مشابهاً، فسهرة يدعم نوع الاشتراك نفسه ويضيف تجربة عربية حديثة.',
      sections: [
        ['ما الذي يميّز سهرة؟', null, ['واجهة عربية أصلية من اليمين إلى اليسار، وليست ترجمة', 'تصميم بأسلوب منصات البث الكبرى مع خلفيات وصفوف مقترحة', 'مشاهدة متعددة حتى 4 قنوات على التلفزيون', 'وضع أطفال كامل برقم سري', 'مجاني وبدون إعلانات']],
        ['هل أستطيع نقل اشتراكي؟', ['نعم. استخدم بيانات Xtream Codes نفسها (رابط السيرفر واسم المستخدم وكلمة المرور) أو رابط M3U نفسه الذي تستخدمه في تطبيقك الحالي.']],
        ['ملاحظة', ['IPTV Smarters علامة تجارية لمالكيها، ولا يرتبط سهرة بها بأي شكل. المقارنة لأغراض إعلامية فقط.']],
      ],
      faq: [['هل يعمل اشتراكي من IPTV Smarters في سهرة؟', 'نعم، طالما أنه اشتراك Xtream Codes أو رابط M3U، فهو يعمل في سهرة.'], ['هل سهرة بديل لتطبيق Smarters Player Lite و IPTV Stream Player؟', 'نعم. هذه التطبيقات تشغّل اشتراكات Xtream Codes و M3U، وسهرة يشغّل النوعين نفسيهما مجاناً على التلفزيون والجوال.'], ['هل يعمل سهرة على تلفزيون سامسونج مثل IPTV Smarters Pro للتلفزيون؟', 'نعم، سهرة مصمم لتلفزيونات سامسونج بنظام Tizen ويعمل بالريموت بالكامل.']],
    },
    en: {
      title: 'An IPTV Smarters Alternative with a Modern Design | Sahra',
      description: 'Looking for an IPTV Smarters alternative? Compare Sahra: streaming-app design, multi-view, kids mode, full Arabic and English, Xtream Codes and M3U support, free with no ads.',
      h1: 'A modern alternative to <span class="grad-text">IPTV Smarters</span>',
      lead: 'If you use IPTV Smarters or a similar app, Sahra works with the same subscription and adds a modern, polished experience.',
      sections: [
        ['What makes Sahra different', null, ['Native Arabic right-to-left interface as well as English', 'Streaming-app design with backdrops and suggested rows', 'Multi-view: up to 4 channels on TV', 'Full kids mode with a PIN', 'Free with no ads']],
        ['Can I move my subscription?', ['Yes. Use the same Xtream Codes details (server URL, username, password) or the same M3U link you use today.']],
        ['Note', ['IPTV Smarters is a trademark of its owners and is not affiliated with Sahra. This comparison is for information only.']],
      ],
      faq: [['Will my IPTV Smarters subscription work in Sahra?', 'Yes, as long as it is an Xtream Codes login or an M3U link.'], ['Is Sahra an alternative to Smarters Player Lite and IPTV Stream Player?', 'Yes. Those apps play Xtream Codes and M3U subscriptions, and Sahra plays both types for free on TV and phones.'], ['Does Sahra work on Samsung TV like IPTV Smarters Pro for TV?', 'Yes. Sahra is built for Samsung Tizen TVs and works fully with the remote.']],
    },
    related: ['ibo-player-alternative', 'guides/setup', 'samsung-tv-iptv'],
  },
  {
    // "اشتراك iptv" family: an honest buyer's guide. Never name or rank providers/resellers (store policy risk).
    slug: 'iptv-subscription',
    date: '2026-12-05', kind: 'guides',
    ar: {
      title: 'اشتراك IPTV: دليلك الكامل قبل الاشتراك وطريقة تشغيله على التلفزيون | سهرة',
      description: 'كل ما تحتاج معرفته عن اشتراك IPTV: ماذا تستلم من مزوّد الخدمة، كيف تختار اشتراكاً بدون تقطيع، الاشتراك التجريبي وعدد الأجهزة، وطريقة تشغيله على شاشة سامسونج وأندرويد.',
      h1: 'اشتراك IPTV: <span class="grad-text">دليلك الكامل</span> قبل أن تشترك',
      lead: 'قبل أن تدفع ثمن أي اشتراك IPTV، اعرف ما الذي ستستلمه، وما الذي يجب أن تتأكد منه، وكيف تشغّله على تلفزيونك خلال دقيقة. سهرة مشغّل فقط ولا يبيع اشتراكات، لذلك هذا الدليل محايد.',
      sections: [
        ['ما هو اشتراك IPTV؟', ['IPTV يعني بث القنوات عبر الإنترنت بدلاً من الستلايت أو الكابل. والاشتراك خدمة يقدّمها مزوّد يمنحك الوصول إلى قنواته وأفلامه ومسلسلاته لمدة محددة، مثل شهر أو سنة.', 'المزوّد يقدّم المحتوى، والتطبيق (المشغّل) هو ما تشاهد به هذا المحتوى على التلفزيون أو الجوال. سهرة مشغّل يعمل مع أي اشتراك من نوع Xtream Codes أو M3U.']],
        ['ماذا تستلم بعد الاشتراك؟', ['يرسل لك المزوّد عادةً واحداً من هذه الأنواع:'], ['بيانات Xtream Codes: رابط السيرفر مع المنفذ، واسم المستخدم، وكلمة المرور', 'رابط قائمة تشغيل M3U أو M3U8 يحتوي على كل القنوات', 'أحياناً رابط دليل برامج EPG منفصل']],
        ['كيف تختار اشتراك IPTV بدون تقطيع؟', null, ['اطلب اشتراكاً تجريبياً لمدة 24 ساعة وجرّبه في وقت الذروة، مثل وقت المباريات', 'تأكد من عدد الأجهزة المسموح بها في الوقت نفسه (الاتصالات) إن كان لديك أكثر من شاشة', 'اسأل عن جودة البث المتوفرة (HD أو FHD أو 4K) وتأكد أن سرعة الإنترنت لديك تكفيها', 'تأكد من وجود دليل برامج EPG وأرشيف للقنوات إن كنت تحتاجهما', 'اختر مزوّداً مرخّصاً يملك حقوق بث المحتوى الذي يقدّمه، وتجنّب العروض المجهولة']],
        ['الاشتراك التجريبي واستخدام أكثر من جهاز', ['يمكنك إضافة الاشتراك التجريبي في سهرة كحساب مستقل، ثم إضافة اشتراكك الأساسي لاحقاً والتبديل بينهما من الإعدادات.', 'ويعرض سهرة في صفحة الحساب حالة الاشتراك وتاريخ انتهائه وعدد الاتصالات المسموح بها، فتعرف متى تحتاج إلى التجديد وعلى كم جهاز يمكنك المشاهدة.']],
        ['طريقة تشغيل الاشتراك على التلفزيون', null, ['ثبّت سهرة على تلفزيون سامسونج أو أندرويد تي في أو الجوال', 'اختر Xtream Codes أو M3U حسب البيانات التي استلمتها', 'أدخل البيانات واضغط دخول، فتظهر القنوات والأفلام والمسلسلات مرتّبة']],
        ['ملاحظة مهمة', ['سهرة لا يبيع اشتراكات IPTV ولا يقدّم أي قنوات أو محتوى، ولا يرشّح مزوّداً بعينه. أنت مسؤول عن اختيار مزوّد يملك حقوق المحتوى الذي يقدّمه.']],
      ],
      faq: [
        ['هل يبيع سهرة اشتراكات IPTV؟', 'لا. سهرة مشغّل فقط. تحتاج اشتراكاً من مزوّد خدمة، ثم تشغّله في سهرة مجاناً.'],
        ['هل يعمل اشتراك IPTV واحد على جهازين؟', 'يعتمد ذلك على عدد الاتصالات في اشتراكك. يعرض سهرة هذا العدد في صفحة الحساب، ويمكنك إضافة الاشتراك نفسه على التلفزيون والجوال.'],
        ['ما الفرق بين Xtream Codes ورابط M3U؟', 'كلاهما يعطيك المحتوى نفسه غالباً. يتيح Xtream Codes تنظيماً أفضل للأفلام والمسلسلات ودليل البرامج، أما M3U فرابط واحد سهل النسخ.'],
        ['كيف أجدد اشتراك IPTV؟', 'التجديد يتم عند مزوّد الخدمة. بعد التجديد تبقى البيانات نفسها عادةً، فلا تحتاج إلى تغيير شيء في سهرة.'],
      ],
    },
    en: {
      title: 'IPTV Subscription Guide: What to Check Before You Subscribe | Sahra',
      description: 'Everything about an IPTV subscription: what your provider sends you, how to choose one without buffering, free trials and multiple devices, and how to play it on Samsung TV and Android.',
      h1: 'IPTV subscription: <span class="grad-text">the complete guide</span>',
      lead: 'Before you pay for any IPTV subscription, know what you will receive, what to check and how to play it on your TV in a minute. Sahra is a player only and sells no subscriptions, so this guide is neutral.',
      sections: [
        ['What is an IPTV subscription?', ['IPTV means TV delivered over the internet instead of satellite or cable. A subscription is a service from a provider that gives you access to its channels, movies and series for a set period, such as a month or a year.', 'The provider supplies the content; the app (the player) is what you watch it with on your TV or phone. Sahra is a player that works with any Xtream Codes or M3U subscription.']],
        ['What you receive after subscribing', ['Your provider usually sends one of these:'], ['Xtream Codes details: server URL with port, username and password', 'An M3U or M3U8 playlist link with all channels', 'Sometimes a separate EPG TV guide link']],
        ['How to choose a subscription without buffering', null, ['Ask for a 24-hour trial and test it at peak time, such as during big matches', 'Check how many devices can watch at once (connections) if you have more than one screen', 'Ask which quality is offered (HD, FHD or 4K) and make sure your internet speed can handle it', 'Check that an EPG guide and catch-up are included if you need them', 'Choose a licensed provider that holds the rights to what it streams, and avoid anonymous offers']],
        ['Free trials and more than one device', ['Add a trial in Sahra as a separate account, then add your main subscription later and switch between them in Settings.', 'Sahra’s account page shows the subscription status, its expiry date and the allowed connections, so you know when to renew and on how many devices you can watch.']],
        ['How to play your subscription on TV', null, ['Install Sahra on your Samsung TV, Android TV or phone', 'Choose Xtream Codes or M3U depending on the details you received', 'Enter the details and sign in; channels, movies and series appear organised']],
        ['Important note', ['Sahra sells no IPTV subscriptions, provides no channels or content and recommends no provider. You are responsible for choosing a provider that holds the rights to its content.']],
      ],
      faq: [
        ['Does Sahra sell IPTV subscriptions?', 'No. Sahra is a player only. You need a subscription from a provider, then you play it in Sahra for free.'],
        ['Does one IPTV subscription work on two devices?', 'That depends on the connections in your subscription. Sahra shows the number on the account page, and you can add the same subscription on your TV and phone.'],
        ['What is the difference between Xtream Codes and M3U?', 'Both usually give the same content. Xtream Codes organises movies, series and the TV guide better; M3U is a single link that is easy to copy.'],
        ['How do I renew an IPTV subscription?', 'Renewal happens with your provider. Your details usually stay the same, so nothing changes in Sahra.'],
      ],
    },
    related: ['guides/setup', 'guides/iptv-buffering', 'xtream-codes-player'],
  },
  {
    slug: 'guides/iptv-buffering',
    date: '2026-12-05', kind: 'guides',
    howto: true,
    ar: {
      title: 'حل مشكلة تقطيع IPTV: خطوات لبث بدون تقطيع على التلفزيون | سهرة',
      description: 'IPTV يقطع أو يعلّق؟ خطوات عملية لحل مشكلة التقطيع على شاشة سامسونج وأندرويد تي في والجوال: سرعة الإنترنت، الراوتر، صيغة البث، والاشتراك.',
      h1: 'حل مشكلة <span class="grad-text">تقطيع IPTV</span>',
      lead: 'للتقطيع أربعة أسباب رئيسية: الإنترنت، أو الشبكة داخل البيت، أو إعدادات المشغّل، أو سيرفر المزوّد. اتبع هذه الخطوات بالترتيب لتعرف السبب وتحلّه.',
      steps: [
        ['افحص سرعة الإنترنت', 'تحتاج تقريباً إلى 10 ميجابت في الثانية للقناة بجودة FHD، وإلى 25 ميجابت لجودة 4K. افحص السرعة على التلفزيون نفسه وليس على الجوال.'],
        ['استخدم كابل إنترنت أو شبكة 5GHz', 'الاتصال السلكي (Ethernet) هو الأكثر ثباتاً. إن كنت تستخدم الواي فاي فاختر شبكة 5GHz وقرّب الراوتر من التلفزيون.'],
        ['غيّر صيغة البث في سهرة', 'من الإعدادات > صيغة البث المباشر، جرّب MPEG-TS بدلاً من HLS (m3u8) أو العكس. بعض السيرفرات تعمل أفضل بصيغة معيّنة.'],
        ['جرّب قناة أخرى ووقتاً آخر', 'إن كان التقطيع في قناة واحدة أو في وقت الذروة فقط، فالمشكلة غالباً من سيرفر المزوّد وليست من جهازك.'],
        ['أعد تشغيل الراوتر والتلفزيون', 'إعادة التشغيل تحلّ كثيراً من مشاكل الشبكة المؤقتة، خاصة إن كان الراوتر يعمل منذ أيام.'],
        ['تواصل مع مزوّد الخدمة', 'إن استمر التقطيع في كل القنوات رغم سرعة الإنترنت الجيدة، فاطلب من المزوّد سيرفراً بديلاً أو جودة أقل.'],
      ],
      sections: [
        ['كيف تعرف أن المشكلة من الاشتراك؟', null, ['التقطيع يحدث في كل الأجهزة وليس في التلفزيون فقط', 'سرعة الإنترنت جيدة لكن القنوات تعلّق في وقت المباريات', 'الأفلام تعمل بسلاسة بينما القنوات المباشرة تقطع']],
        ['ما الذي يفعله سهرة لتقليل التقطيع؟', ['يستخدم سهرة مشغّل الفيديو الأصلي في تلفزيون سامسونج وأندرويد، وهو أسرع وأخف من المشغّلات العامة، ويتيح لك اختيار صيغة البث التي تناسب سيرفر المزوّد.']],
      ],
      faq: [
        ['لماذا يقطع IPTV في وقت المباريات فقط؟', 'لأن عدد المشاهدين على سيرفر المزوّد يرتفع كثيراً في وقت الذروة. هذه مشكلة في السيرفر ولا يحلّها تغيير التطبيق.'],
        ['هل يحلّ VPN مشكلة التقطيع؟', 'أحياناً، إن كان مزوّد الإنترنت يبطّئ البث. لكنه يضيف تأخيراً، فجرّبه فقط بعد الخطوات الأخرى.'],
        ['هل أحتاج رسيفر خاصاً لبث بدون تقطيع؟', 'لا. التلفزيون الذكي مع اتصال إنترنت جيد يكفي، وسهرة يعمل مباشرة عليه دون جهاز إضافي.'],
      ],
    },
    en: {
      title: 'How to Fix IPTV Buffering: Steps for Smooth Streaming | Sahra',
      description: 'IPTV buffering or freezing? Practical steps to fix it on Samsung TV, Android TV and phones: internet speed, router, stream format and your subscription.',
      h1: 'How to fix <span class="grad-text">IPTV buffering</span>',
      lead: 'Buffering has four main causes: your internet, your home network, the player settings or the provider’s server. Follow these steps in order to find the cause and fix it.',
      steps: [
        ['Test your internet speed', 'You need roughly 10 Mbps for an FHD channel and 25 Mbps for 4K. Test the speed on the TV itself, not on your phone.'],
        ['Use Ethernet or 5 GHz Wi-Fi', 'A wired connection is the most stable. On Wi-Fi, use the 5 GHz network and keep the router close to the TV.'],
        ['Change the stream format in Sahra', 'In Settings > Live stream format, try MPEG-TS instead of HLS (m3u8), or the other way round. Some servers work better with one format.'],
        ['Try another channel and another time', 'If only one channel buffers, or only at peak time, the problem is most likely the provider’s server, not your device.'],
        ['Restart the router and the TV', 'A restart clears many temporary network problems, especially if the router has been running for days.'],
        ['Contact your provider', 'If every channel buffers despite a good connection, ask your provider for another server or a lower quality.'],
      ],
      sections: [
        ['How to tell the subscription is the problem', null, ['Buffering happens on every device, not just the TV', 'Your speed is fine but channels freeze during big matches', 'Movies play smoothly while live channels buffer']],
        ['What Sahra does to reduce buffering', ['Sahra uses the native video player of Samsung and Android TVs, which is faster and lighter than generic players, and lets you choose the stream format that suits your provider’s server.']],
      ],
      faq: [
        ['Why does IPTV buffer only during matches?', 'Because viewer numbers on the provider’s server spike at peak time. That is a server problem that changing the app cannot fix.'],
        ['Does a VPN fix buffering?', 'Sometimes, if your internet provider throttles streaming. It adds latency, so try it only after the other steps.'],
        ['Do I need a special receiver for smooth IPTV?', 'No. A smart TV with a good connection is enough, and Sahra runs on it directly with no extra device.'],
      ],
    },
    related: ['guides/setup', 'iptv-subscription', 'samsung-tv-iptv'],
  },
  {
    slug: 'ibo-player-alternative',
    date: '2026-12-05', kind: 'compare',
    ar: {
      title: 'بديل IBO Player مجاني بواجهة عربية لتلفزيون سامسونج وأندرويد | سهرة',
      description: 'تبحث عن بديل لتطبيق IBO Player؟ سهرة مشغّل IPTV مجاني بدون تفعيل مدفوع: Xtream Codes و M3U، دليل برامج، مشاهدة متعددة، ووضع أطفال على سامسونج وأندرويد.',
      h1: 'بديل مجاني لتطبيق <span class="grad-text">IBO Player</span>',
      lead: 'إن كنت تستخدم IBO Player أو مشغّلاً مشابهاً يتطلب تفعيل الجهاز، فسهرة يشغّل الاشتراك نفسه مجاناً، بواجهة عربية حديثة.',
      sections: [
        ['لماذا سهرة بدلاً من IBO Player؟', null, ['مجاني وبدون إعلانات، ولا يحتاج إلى تفعيل الجهاز برقم MAC', 'تضيف بياناتك مباشرة في التطبيق دون رفع قائمة على موقع خارجي', 'واجهة عربية أصلية من اليمين إلى اليسار', 'مشاهدة متعددة حتى 4 قنوات على التلفزيون', 'وضع أطفال كامل برقم سري']],
        ['هل يعمل اشتراكي الحالي؟', ['نعم. إن كان اشتراكك Xtream Codes (رابط سيرفر واسم مستخدم وكلمة مرور) أو رابط M3U، فأدخله في سهرة كما هو.']],
        ['ملاحظة', ['IBO Player علامة تجارية لمالكيها، ولا يرتبط سهرة بها بأي شكل. المقارنة لأغراض إعلامية فقط.']],
      ],
      faq: [
        ['هل أحتاج إلى تفعيل مدفوع في سهرة؟', 'لا. سهرة مجاني بالكامل ولا يتطلب تفعيل الجهاز.'],
        ['هل يعمل سهرة على الأجهزة التي يعمل عليها IBO Player؟', 'يعمل سهرة على تلفزيونات سامسونج بنظام Tizen، وأندرويد تي في وجوجل تي في وفاير تي في، وجوالات أندرويد.'],
      ],
    },
    en: {
      title: 'A Free IBO Player Alternative for Samsung TV and Android | Sahra',
      description: 'Looking for an IBO Player alternative? Sahra is a free IPTV player with no paid activation: Xtream Codes and M3U, TV guide, multi-view and kids mode on Samsung and Android.',
      h1: 'A free alternative to <span class="grad-text">IBO Player</span>',
      lead: 'If you use IBO Player or a similar player that needs device activation, Sahra plays the same subscription for free, with a modern interface in English and Arabic.',
      sections: [
        ['Why Sahra instead of IBO Player?', null, ['Free with no ads, and no device activation by MAC address', 'Enter your details in the app itself, with no playlist upload on an outside website', 'Native Arabic right-to-left interface as well as English', 'Multi-view: up to 4 channels on TV', 'Full kids mode with a PIN']],
        ['Will my current subscription work?', ['Yes. If your subscription is Xtream Codes (server URL, username, password) or an M3U link, enter it in Sahra as it is.']],
        ['Note', ['IBO Player is a trademark of its owners and is not affiliated with Sahra. This comparison is for information only.']],
      ],
      faq: [
        ['Do I need a paid activation in Sahra?', 'No. Sahra is completely free and needs no device activation.'],
        ['Does Sahra run on the same devices as IBO Player?', 'Sahra runs on Samsung Tizen TVs, Android TV, Google TV, Fire TV and Android phones.'],
      ],
    },
    related: ['iptv-smarters-alternative', 'xtream-codes-player', 'm3u-player'],
  },
  {
    slug: 'best-iptv-app',
    date: '2026-12-06', kind: 'compare',
    ar: {
      title: 'أفضل تطبيق IPTV للتلفزيون والجوال: كيف تختار المشغّل المناسب | سهرة',
      description: 'ما هو أفضل تطبيق IPTV لشاشة سامسونج وأندرويد تي في والجوال؟ مقارنة بين أنواع المشغّلات، والمزايا التي تهمّك فعلاً قبل أن تختار، ولماذا صُمّم سهرة.',
      h1: 'أفضل <span class="grad-text">تطبيق IPTV</span> للتلفزيون: كيف تختار؟',
      lead: 'تطبيق IPTV هو المشغّل الذي تضع فيه اشتراكك ليعرض القنوات والأفلام. الاشتراك نفسه يعمل في أكثر من تطبيق، لكن تجربة المشاهدة تختلف كثيراً من مشغّل لآخر.',
      sections: [
        ['أنواع تطبيقات IPTV', null, ['مشغّلات مجانية: تضيف فيها بيانات اشتراكك مباشرة، مثل سهرة', 'مشغّلات بتفعيل مدفوع: تتطلب دفع رسوم لتفعيل جهازك برقم MAC، وغالباً رفع القائمة من موقع خارجي', 'تطبيقات المزوّد الخاصة: يقدّمها بعض مزوّدي الخدمة لاشتراكهم فقط']],
        ['ما الذي يهمّك قبل أن تختار؟', null, ['أن يعمل على جهازك: شاشة سامسونج، أندرويد تي في، أو الجوال', 'أن يدعم Xtream Codes و M3U معاً', 'سرعة فتح القنوات والتنقّل بينها بالريموت', 'دليل البرامج (EPG) وتصنيفات مرتّبة وبحث سريع', 'أن يحفظ مكانك في الأفلام والمسلسلات', 'رقم سري ووضع أطفال إن كان في البيت أطفال', 'واجهة عربية واضحة إن كنت تفضّل العربية']],
        ['لماذا صمّمنا سهرة؟', ['أردنا مشغّلاً عربياً مجانياً يعمل بالريموت براحة، بدون تفعيل مدفوع وبدون إعلانات.'], ['يعمل على سامسونج (Tizen) وأندرويد تي في وجوجل تي في وفاير تي في وجوالات أندرويد', 'Xtream Codes و M3U و M3U8', 'دليل برامج، ومفضلة، ومتابعة المشاهدة', 'مشاهدة متعددة حتى 4 قنوات على التلفزيون', 'وضع أطفال كامل برقم سري']],
        ['ملاحظة مهمّة', ['التطبيق لا يحدد جودة البث وحده: سرعة الإنترنت لديك وجودة سيرفر المزوّد تؤثران أكثر. إن واجهت تقطيعاً فاقرأ <a href="/guides/iptv-buffering/">دليل حل مشكلة التقطيع</a>. سهرة مشغّل فقط ولا يبيع اشتراكات.']],
      ],
      faq: [
        ['ما هو أفضل تطبيق IPTV لشاشة سامسونج؟', 'اختر مشغّلاً مصمّماً لنظام Tizen ويعمل بالريموت بسهولة ويدعم Xtream Codes و M3U. سهرة مصمّم لهذا تحديداً ومجاني.'],
        ['هل أحتاج تطبيقاً مدفوعاً لتشغيل الاشتراك؟', 'لا. اشتراكك يعمل في المشغّلات المجانية مثل سهرة، والتفعيل المدفوع ليس شرطاً.'],
        ['هل يمكنني استخدام الاشتراك نفسه في أكثر من تطبيق؟', 'نعم، بيانات Xtream Codes أو رابط M3U تعمل في أي مشغّل يدعمها، ضمن عدد الاتصالات المسموح في اشتراكك.'],
      ],
    },
    en: {
      title: 'Best IPTV App for TV and Phone: How to Choose the Right Player | Sahra',
      description: 'What is the best IPTV app for Samsung TV, Android TV and phones? The types of players, the features that actually matter before you choose, and why we built Sahra.',
      h1: 'The best <span class="grad-text">IPTV app</span> for TV: how to choose',
      lead: 'An IPTV app is the player you put your subscription in to watch channels and movies. The same subscription works in many apps, but the viewing experience differs a lot between players.',
      sections: [
        ['Types of IPTV apps', null, ['Free players: you enter your subscription details directly, like Sahra', 'Players with paid activation: you pay to activate your device by MAC address, often uploading the playlist on an outside website', 'Provider apps: some providers offer their own app for their subscription only']],
        ['What matters before you choose', null, ['It runs on your device: Samsung TV, Android TV or your phone', 'It supports both Xtream Codes and M3U', 'Channels open fast and are easy to browse with the remote', 'A TV guide (EPG), tidy categories and fast search', 'It remembers where you stopped in movies and series', 'A PIN and kids mode if there are children at home', 'A clear interface in your language, including Arabic']],
        ['Why we built Sahra', ['We wanted a free player that is comfortable with a remote, with no paid activation and no ads.'], ['Runs on Samsung (Tizen), Android TV, Google TV, Fire TV and Android phones', 'Xtream Codes, M3U and M3U8', 'TV guide, favorites and continue watching', 'Multi-view: up to 4 channels on TV', 'Full kids mode with a PIN']],
        ['An important note', ['The app alone does not decide stream quality: your internet speed and the provider’s server matter more. If you get buffering, read the <a href="/en/guides/iptv-buffering/">buffering guide</a>. Sahra is a player only and sells no subscriptions.']],
      ],
      faq: [
        ['What is the best IPTV app for Samsung TV?', 'Pick a player built for Tizen that is easy to use with the remote and supports Xtream Codes and M3U. Sahra is built exactly for this, and it is free.'],
        ['Do I need a paid app to play my subscription?', 'No. Your subscription works in free players like Sahra; paid activation is not required.'],
        ['Can I use the same subscription in more than one app?', 'Yes. Xtream Codes details or an M3U link work in any player that supports them, within the number of connections your subscription allows.'],
      ],
    },
    related: ['samsung-tv-iptv', 'iptv-subscription', 'guides/iptv-buffering'],
  },
  {
    // Informational "what is IPTV" intent; also answers "روابط iptv" / "m3u قنوات عربية" honestly (no free-link lists).
    slug: 'guides/what-is-iptv',
    date: '2026-12-10', kind: 'guides',
    ar: {
      title: 'ما هو IPTV وكيف يعمل؟ شرح مبسّط للقنوات والروابط والتطبيقات | سهرة',
      description: 'شرح مبسّط لتقنية IPTV: كيف تصل القنوات عبر الإنترنت، الفرق بينه وبين الستلايت، ما هي روابط M3U وبيانات Xtream Codes، وما تحتاجه لتشاهده على التلفزيون والجوال.',
      h1: 'ما هو <span class="grad-text">IPTV</span> وكيف يعمل؟',
      lead: 'IPTV طريقة لمشاهدة القنوات والأفلام والمسلسلات عبر الإنترنت بدلاً من طبق الستلايت أو الكابل. في هذا الدليل نشرح كيف يعمل، وما معنى روابط M3U وبيانات Xtream Codes، وما الذي تحتاجه لتبدأ.',
      sections: [
        ['معنى IPTV', ['IPTV اختصار لعبارة Internet Protocol Television، أي التلفزيون عبر بروتوكول الإنترنت. يصل البث إلى جهازك كبيانات عبر اتصال الإنترنت نفسه الذي تستخدمه للتصفّح، ثم يعرضه تطبيق مشغّل على الشاشة.', 'ولهذا لا تحتاج إلى طبق أو رسيفر: يكفي تلفزيون ذكي أو جوال واتصال إنترنت جيد.']],
        ['كيف يعمل IPTV؟', null, ['مزوّد الخدمة يجمع القنوات والأفلام على سيرفرات متصلة بالإنترنت', 'يعطيك المزوّد بيانات دخول (Xtream Codes) أو رابط قائمة تشغيل (M3U)', 'تضع هذه البيانات في تطبيق مشغّل مثل سهرة', 'يطلب التطبيق البث من السيرفر ويعرضه لك مرتّباً: بث مباشر، أفلام، مسلسلات، ودليل برامج']],
        ['الفرق بين IPTV والستلايت', null, ['الستلايت يحتاج طبقاً ورسيفراً، وIPTV يحتاج إنترنت فقط', 'IPTV يتيح الأفلام والمسلسلات حسب الطلب والعودة إلى البرامج السابقة، لا القنوات المباشرة فقط', 'تشاهد الاشتراك نفسه على التلفزيون والجوال', 'جودة IPTV تعتمد على سرعة الإنترنت لديك وعلى سيرفر المزوّد، أما الستلايت فيتأثر بالطقس']],
        ['ما هي روابط IPTV؟', ['عندما يتحدث الناس عن "روابط IPTV" فهم يقصدون غالباً واحداً من نوعين:'], ['رابط M3U أو M3U8: ملف قائمة تشغيل يحتوي على عناوين كل القنوات، تنسخه وتضعه في المشغّل', 'بيانات Xtream Codes: رابط السيرفر مع اسم مستخدم وكلمة مرور، وتعطي تنظيماً أفضل للأفلام والمسلسلات ودليل البرامج']],
        ['لماذا نحذّر من الروابط المجانية المنشورة؟', ['تنتشر على الإنترنت قوائم "روابط IPTV مجانية" و"قنوات عربية M3U". أغلبها يبث محتوى بدون حقوق، ويتوقف خلال أيام، وقد يجمع بيانات جهازك. الأفضل أن تشترك عند مزوّد مرخّص يملك حقوق ما يبثّه، وأن تطلب منه تجربة قبل الدفع. اقرأ <a href="/iptv-subscription/">دليل اختيار اشتراك IPTV</a>.']],
        ['ما الذي تحتاجه لتشاهد IPTV؟', null, ['اشتراك من مزوّد خدمة (بيانات Xtream Codes أو رابط M3U)', 'تطبيق مشغّل على جهازك، مثل سهرة على شاشة سامسونج أو أندرويد تي في أو الجوال', 'إنترنت بسرعة 10 ميجابت في الثانية تقريباً لجودة FHD، و25 ميجابت لجودة 4K']],
        ['أين يأتي دور سهرة؟', ['سهرة مشغّل IPTV مجاني بواجهة عربية. لا يبيع اشتراكات ولا يقدّم أي قنوات أو محتوى، بل يعرض اشتراكك بأسلوب منصات البث: صور واضحة، وتصنيفات مرتّبة، ودليل برامج، ومتابعة المشاهدة، ومشاهدة متعددة، ووضع أطفال برقم سري. لتبدأ، اتبع <a href="/guides/setup/">دليل الإعداد خطوة بخطوة</a>.']],
      ],
      faq: [
        ['هل IPTV قانوني؟', 'التقنية نفسها قانونية، وتستخدمها شركات الاتصالات ومنصات البث الكبرى. ما يحدد القانونية هو المزوّد: هل يملك حقوق المحتوى الذي يبثّه؟'],
        ['هل أحتاج رسيفر لمشاهدة IPTV؟', 'لا. التلفزيون الذكي أو الجوال مع تطبيق مشغّل واتصال إنترنت يكفي.'],
        ['ما الفرق بين M3U و M3U8؟', 'كلاهما قائمة تشغيل. M3U8 هو الصيغة نفسها بترميز UTF-8، ويدعمها سهرة مثل M3U تماماً.'],
        ['هل يعمل IPTV على الجوال؟', 'نعم. يمكنك إضافة الاشتراك نفسه في سهرة على جوال أندرويد والتلفزيون، ضمن عدد الاتصالات المسموح في اشتراكك.'],
      ],
    },
    en: {
      title: 'What Is IPTV and How Does It Work? A Simple Guide | Sahra',
      description: 'A simple guide to IPTV: how channels reach you over the internet, how it differs from satellite, what M3U links and Xtream Codes are, and what you need to watch on TV and phone.',
      h1: 'What is <span class="grad-text">IPTV</span> and how does it work?',
      lead: 'IPTV is a way to watch channels, movies and series over the internet instead of a satellite dish or cable. This guide explains how it works, what M3U links and Xtream Codes details mean, and what you need to start.',
      sections: [
        ['What IPTV means', ['IPTV stands for Internet Protocol Television. The stream reaches your device as data over the same internet connection you browse with, and a player app shows it on screen.', 'That is why you need no dish or receiver: a smart TV or phone and a good connection are enough.']],
        ['How IPTV works', null, ['A provider hosts channels and movies on servers connected to the internet', 'The provider gives you login details (Xtream Codes) or a playlist link (M3U)', 'You enter them in a player app such as Sahra', 'The app requests the streams from the server and shows them organised: live TV, movies, series and a TV guide']],
        ['IPTV vs satellite', null, ['Satellite needs a dish and a receiver; IPTV needs only internet', 'IPTV adds on-demand movies and series and catch-up, not just live channels', 'You can watch the same subscription on your TV and your phone', 'IPTV quality depends on your internet speed and the provider’s server; satellite is affected by weather']],
        ['What are IPTV links?', ['When people talk about “IPTV links” they usually mean one of two things:'], ['An M3U or M3U8 link: a playlist file listing every channel address, which you copy into the player', 'Xtream Codes details: a server URL with a username and password, which organise movies, series and the TV guide better']],
        ['Why we warn against free public links', ['Lists of “free IPTV links” are everywhere online. Most stream content without rights, stop working within days and may collect data from your device. It is better to subscribe with a licensed provider that holds the rights to what it streams, and to ask for a trial before paying. Read the <a href="/en/iptv-subscription/">IPTV subscription guide</a>.']],
        ['What you need to watch IPTV', null, ['A subscription from a provider (Xtream Codes details or an M3U link)', 'A player app on your device, such as Sahra on Samsung TV, Android TV or your phone', 'Roughly 10 Mbps for FHD and 25 Mbps for 4K']],
        ['Where Sahra fits in', ['Sahra is a free IPTV player. It sells no subscriptions and provides no channels or content; it shows your subscription like a streaming service: clear artwork, tidy categories, a TV guide, continue watching, multi-view and kids mode with a PIN. To start, follow the <a href="/en/guides/setup/">step-by-step setup guide</a>.']],
      ],
      faq: [
        ['Is IPTV legal?', 'The technology itself is legal and used by telecoms and major streaming services. What matters is the provider: does it hold the rights to what it streams?'],
        ['Do I need a receiver to watch IPTV?', 'No. A smart TV or phone with a player app and an internet connection is enough.'],
        ['What is the difference between M3U and M3U8?', 'Both are playlists. M3U8 is the same format encoded in UTF-8, and Sahra supports it just like M3U.'],
        ['Does IPTV work on phones?', 'Yes. Add the same subscription in Sahra on your Android phone and your TV, within the connections your subscription allows.'],
      ],
    },
    related: ['iptv-subscription', 'guides/setup', 'm3u-player'],
  },
  {
    slug: 'guides/m3u-vs-xtream-codes',
    date: '2026-12-10', kind: 'guides',
    ar: {
      title: 'الفرق بين M3U و Xtream Codes: أيهما أفضل لاشتراك IPTV؟ | سهرة',
      description: 'مقارنة واضحة بين رابط M3U وبيانات Xtream Codes: كيف يعمل كل منهما، أيهما يعطيك المسلسلات ودليل البرامج والإعادة، وكيف تستخرج بيانات Xtream من رابط M3U.',
      h1: 'الفرق بين <span class="grad-text">M3U</span> و Xtream Codes',
      lead: 'عندما تشترك في خدمة IPTV يرسل لك المزوّد عادةً رابط M3U أو بيانات Xtream Codes، وأحياناً الاثنين معاً. في هذا الدليل نشرح الفرق بينهما، وأيهما يعطيك تجربة أفضل، وكيف تحوّل أحدهما إلى الآخر.',
      sections: [
        ['ما هو رابط M3U؟', ['رابط M3U (أو M3U8) هو ملف قائمة تشغيل نصي يحتوي على عنوان كل قناة واسمها وشعارها والقسم الذي تنتمي إليه. يحمّل المشغّل هذا الملف كاملاً ثم يعرض القنوات منه.', 'لأنه ملف واحد كبير، قد يستغرق تحميله وقتاً عندما يحتوي على آلاف القنوات والأفلام، ويحتاج المشغّل إلى إعادة تحميله كلما أراد تحديث القائمة.']],
        ['ما هي بيانات Xtream Codes؟', ['Xtream Codes طريقة دخول تتكون من ثلاثة أشياء: رابط السيرفر واسم المستخدم وكلمة المرور. بدلاً من ملف واحد، يتحدث المشغّل مع السيرفر مباشرة ويطلب ما يحتاجه فقط: أقسام القنوات، أو قائمة الأفلام، أو تفاصيل مسلسل معيّن.']],
        ['الفرق العملي بينهما', null, ['السرعة: Xtream Codes يحمّل كل قسم عند فتحه، أما M3U فيحمّل القائمة كاملة مرة واحدة', 'المسلسلات: مع Xtream تظهر المسلسلات مرتبة بالمواسم والحلقات، ومع M3U تظهر غالباً كملفات متفرقة', 'دليل البرامج (EPG): يصل تلقائياً مع Xtream، ومع M3U يحتاج رابطاً منفصلاً في أغلب الأحيان', 'الإعادة (Catch-up): متاحة مع Xtream إذا كان المزوّد يدعمها', 'معلومات الاشتراك: Xtream يعرض تاريخ الانتهاء وعدد الاتصالات المسموحة']],
        ['أيهما تختار؟', ['إذا أعطاك المزوّد بيانات Xtream Codes فاستخدمها، لأنها تعطيك تجربة أسرع وأكثر ترتيباً. استخدم رابط M3U عندما لا يتوفر غيره، أو عندما يكون المزوّد يقدّم قائمة قنوات فقط.']],
        ['كيف تستخرج بيانات Xtream من رابط M3U؟', ['كثير من روابط M3U تحتوي على بيانات Xtream بداخلها. إذا كان الرابط بهذا الشكل:', 'http://server.com:8080/get.php?username=USER&password=PASS&type=m3u_plus', 'فرابط السيرفر هو http://server.com:8080، واسم المستخدم هو قيمة username، وكلمة المرور هي قيمة password.', 'في سهرة لا تحتاج إلى فعل ذلك يدوياً: الصق رابط M3U في خانة الرابط، وسيتعرّف التطبيق على بيانات Xtream ويضيف الحساب بكامل مزاياه من مسلسلات ودليل برامج وإعادة.']],
      ],
      faq: [
        ['هل رابط M3U و Xtream Codes من نفس الاشتراك؟', 'غالباً نعم. معظم المزوّدين يعطونك الاثنين لنفس الحساب، ويحتسب كلاهما من عدد الاتصالات نفسه.'],
        ['لماذا لا تظهر المسلسلات مع رابط M3U؟', 'لأن ملف M3U يعرض كل حلقة كعنصر منفصل. استخدم بيانات Xtream Codes، أو الصق الرابط في سهرة ليحوّله تلقائياً.'],
        ['هل يمكن استخدام نفس البيانات على أكثر من جهاز؟', 'نعم، ضمن عدد الاتصالات الذي يسمح به اشتراكك. كل جهاز يشاهد في الوقت نفسه يستهلك اتصالاً.'],
        ['هل تبيع سهرة اشتراكات أو روابط؟', 'لا. سهرة مشغّل فقط، ويعمل باشتراكك الخاص بك من المزوّد الذي تختاره.'],
      ],
    },
    en: {
      title: 'M3U vs Xtream Codes: Which Is Better for Your IPTV Subscription? | Sahra',
      description: 'A clear comparison of M3U links and Xtream Codes logins: how each works, which gives you series, a TV guide and catch-up, and how to get Xtream details out of an M3U link.',
      h1: '<span class="grad-text">M3U</span> vs Xtream Codes',
      lead: 'When you subscribe to an IPTV service, the provider usually sends an M3U link, Xtream Codes details, or both. This guide explains the difference, which one gives you a better experience, and how to turn one into the other.',
      sections: [
        ['What is an M3U link?', ['An M3U (or M3U8) link is a plain-text playlist listing every channel with its address, name, logo and category. The player downloads the whole file and builds the channel list from it.', 'Because it is one large file, it can take a while to load when it holds thousands of channels and movies, and the player has to download it again to refresh.']],
        ['What are Xtream Codes details?', ['Xtream Codes is a login made of three parts: a server URL, a username and a password. Instead of one file, the player talks to the server directly and asks only for what it needs: channel categories, the movie list or one series’ episodes.']],
        ['The practical difference', null, ['Speed: Xtream loads each category when you open it; M3U loads the whole list at once', 'Series: with Xtream they are grouped into seasons and episodes; with M3U they usually appear as loose files', 'TV guide (EPG): comes automatically with Xtream; M3U usually needs a separate link', 'Catch-up: available with Xtream when the provider supports it', 'Account info: Xtream shows the expiry date and allowed connections']],
        ['Which should you use?', ['If your provider gives you Xtream Codes details, use them: the experience is faster and better organised. Use the M3U link when nothing else is available, or when the provider only offers a channel list.']],
        ['How to get Xtream details from an M3U link', ['Many M3U links carry Xtream details inside them. If your link looks like this:', 'http://server.com:8080/get.php?username=USER&password=PASS&type=m3u_plus', 'then the server URL is http://server.com:8080, the username is the username value and the password is the password value.', 'In Sahra you do not need to do this by hand: paste the M3U link and the app recognises the Xtream details and adds the account with series, TV guide and catch-up.']],
      ],
      faq: [
        ['Are the M3U link and Xtream Codes the same subscription?', 'Usually yes. Most providers give you both for the same account, and both count against the same connection limit.'],
        ['Why don’t series show up with an M3U link?', 'Because an M3U file lists every episode as a separate item. Use the Xtream Codes details, or paste the link into Sahra to convert it automatically.'],
        ['Can I use the same details on more than one device?', 'Yes, within the number of connections your subscription allows. Each device watching at the same time uses one connection.'],
        ['Does Sahra sell subscriptions or links?', 'No. Sahra is only a player and works with your own subscription from the provider you choose.'],
      ],
    },
    related: ['guides/what-is-iptv', 'xtream-codes-player', 'm3u-player'],
  },
];

/* ---------- testers thank-you page (the closed test is over; noindex, not in the sitemap or menus) ---------- */
export const TEST = {
  store: 'https://play.google.com/store/apps/details?id=app.sahratv.player',
};
export const test = {
  ar: {
    title: 'شكراً لمختبري سهرة | سهرة', h1: 'شكراً لكم، <span class="grad-text">مختبري سهرة</span>',
    description: 'انتهى الاختبار المغلق لتطبيق سهرة، والتطبيق متوفر الآن للجميع على Google Play.',
    lead: 'انتهى الاختبار المغلق، وسهرة متوفر الآن للجميع على Google Play. شكراً لكل من جرّب التطبيق وساعدنا على الوصول إلى هنا.',
    steps: [
      ['ثبّت التطبيق أو حدّثه', 'افتح <a class="grad-text" href="{store}">سهرة على Google Play</a> من جوالك أو تابلتك أو شاشة أندرويد تي في. لم تعد بحاجة إلى الانضمام إلى أي مجموعة.'],
      ['ليس لديك اشتراك؟ استخدم الحساب التجريبي', 'اختر Xtream Codes ثم اكتب: رابط السيرفر <b dir="ltr">https://demo.sahratv.app</b>، اسم المستخدم <b dir="ltr">demo</b>، كلمة المرور <b dir="ltr">sahra2026</b>.'],
      ['شاركنا رأيك', 'اكتب تقييمك الصادق على <a class="grad-text" href="{store}">Google Play</a>، أو أرسل ملاحظتك إلى <a class="grad-text" href="mailto:support@sahratv.app">support@sahratv.app</a> مع نوع جهازك وإصدار أندرويد.'],
    ],
    faq: [
      ['كنت من المختبرين، هل عليّ فعل شيء؟', 'لا. استمر في استخدام التطبيق كالمعتاد، وستصلك التحديثات من Google Play.'],
      ['هل أبقى في مجموعة المختبرين؟', 'لم تعد المجموعة مطلوبة لتثبيت سهرة، ويمكنك مغادرتها في أي وقت.'],
      ['هل أحتاج إلى اشتراك IPTV؟', 'سهرة مشغّل فقط ويعمل مع اشتراكك الخاص. وللتجربة، يعرض الحساب التجريبي أعلاه أفلاماً مفتوحة الترخيص من Blender.'],
    ],
  },
  en: {
    title: 'Thank you, Sahra testers | Sahra', h1: 'Thank you, <span class="grad-text">Sahra testers</span>',
    description: 'The closed test of the Sahra app is over, and the app is now available to everyone on Google Play.',
    lead: 'The closed test is over, and Sahra is now available to everyone on Google Play. Thank you to everyone who tried the app and helped us get here.',
    steps: [
      ['Install or update the app', 'Open <a class="grad-text" href="{store}">Sahra on Google Play</a> on your phone, tablet or Android TV. You no longer need to join any group.'],
      ['No subscription? Use the demo account', 'Choose Xtream Codes and enter: server URL <b>https://demo.sahratv.app</b>, username <b>demo</b>, password <b>sahra2026</b>.'],
      ['Tell us what you think', 'Leave an honest review on <a class="grad-text" href="{store}">Google Play</a>, or write to <a class="grad-text" href="mailto:support@sahratv.app">support@sahratv.app</a> with your device model and Android version.'],
    ],
    faq: [
      ['I was a tester. Do I need to do anything?', 'No. Keep using the app as usual, and updates will come from Google Play.'],
      ['Should I stay in the testers group?', 'The group is no longer needed to install Sahra, and you can leave it at any time.'],
      ['Do I need an IPTV subscription?', 'Sahra is only a player and works with your own subscription. To try it, the demo account above plays open-licence Blender movies.'],
    ],
  },
};

/* ---------- legal ---------- */
export const legal = {
  privacy: {
    ar: {
      title: 'سياسة الخصوصية | سهرة',
      h1: 'سياسة الخصوصية',
      intro: 'توضّح هذه السياسة كيف يتعامل تطبيق سهرة (Sahra) وموقع sahratv.app مع معلوماتك. باختصار: بيانات اشتراكك وما تشاهده تبقى على جهازك، ونجمع إحصاءات استخدام مجهولة لتحسين التطبيق والموقع.',
      sections: [
        ['1. بيانات الاشتراك', ['عند إضافة اشتراك تدخل بيانات مزوّد الخدمة (رابط السيرفر، اسم المستخدم، كلمة المرور أو رابط M3U). تُحفظ هذه البيانات على جهازك فقط ولا تُرسل إلينا أو إلى أي طرف ثالث.']],
        ['2. سجل المشاهدة والإعدادات', ['سجل المشاهدة والمفضلة والإعدادات والرقم السري للرقابة الأبوية تُحفظ محلياً على جهازك، ويمكنك حذفها في أي وقت من الإعدادات.']],
        ['3. الاتصال بمزوّد الخدمة', ['يتصل التطبيق مباشرة بسيرفر مزوّد الخدمة لجلب القنوات والأفلام والصور ودليل البرامج، ولا يمرّ هذا الاتصال عبر أي سيرفر تابع لنا. الاستثناءات المحدودة مشروحة في البند 7.']],
        ['4. إحصاءات الاستخدام في التطبيق', ['نستخدم Google Analytics for Firebase لمعرفة كيفية استخدام التطبيق ومعالجة المشكلات، مثل الشاشات التي تُفتح والميزات المستخدمة ونوع الجهاز وإصدار النظام والدولة التقريبية ومعرّف تثبيت عشوائي.', 'لا نرسل أبداً بيانات اشتراكك أو روابط البث أو أسماء القنوات والأفلام التي تشاهدها. يمكنك إيقاف الإحصاءات في أي وقت من الإعدادات > الخصوصية.']],
        ['5. الموقع الإلكتروني وملفات تعريف الارتباط', ['يستخدم موقع sahratv.app أداة Google Tag Manager و Google Analytics لقياس الزيارات، ولا تُفعّل ملفات تعريف الارتباط التحليلية إلا بعد موافقتك عبر شريط الموافقة. يمكنك تغيير اختيارك من رابط "إعدادات ملفات تعريف الارتباط" أسفل الصفحة. لا نستخدم ملفات تعريف الارتباط للإعلانات.']],
        ['6. Chromecast وصورة داخل صورة', ['عند استخدام Chromecast يُرسل رابط الفيديو مباشرة إلى جهاز الإرسال على شبكتك المحلية عبر خدمات Google Cast. ميزة صورة داخل صورة تعمل على جهازك فقط.']],
        ['7. ميزات تمرّ عبر sahratv.app', ['بعض الميزات تحتاج وسيطاً بين أجهزتك، وكلها مشفّرة على جهازك قبل الإرسال فلا نستطيع قراءتها:'], ['تسجيل الدخول على التلفزيون برمز QR: تُشفَّر بيانات الاشتراك على جوالك بمفتاح لا يملكه إلا تلفزيونك، وتُحذف من الوسيط خلال دقائق.', 'الجوال كريموت: الأوامر والبحث مشفّرة بين جوالك وتلفزيونك فقط.', 'النسخ الاحتياطي والنقل: تُشفَّر قوائمك وحساباتك بكود من 16 رقماً لا يعرفه غيرك، وتُحذف تلقائياً بعد 30 يوماً.', 'تفاصيل الأفلام: يُرسل اسم الفيلم أو المسلسل وسنته فقط إلى خادمنا ليجلب القصة والإعلان من TMDB، دون أي بيانات عنك أو عن اشتراكك.', 'مباريات اليوم: يجلب التطبيق جدول المباريات العام من خادمنا، ويتم ربطه بقنواتك على جهازك.']],
        ['8. المشتريات (Premium)', ['تتم مشتريات سهرة Premium عبر Google Play. لا نستلم بيانات الدفع أبداً، ويخبر Google Play التطبيقَ فقط بأن حسابك يملك الاشتراك. إدارة التجديد والإلغاء والاسترداد تتم من Google Play.']],
        ['9. التنزيلات والتذكيرات', ['الأفلام التي تنزّلها والبرامج التي تسجّلها تُحفظ على جهازك، وتنبيهات البرامج والمباريات تُجدول على جهازك فقط.']],
        ['10. الأطفال', ['التطبيق غير موجّه للأطفال ولا نجمع عن قصد بيانات منهم. يوفّر وضع الأطفال والرقابة الأبوية تقييد المحتوى المعروض.']],
        ['11. مشاركة البيانات وحذفها', ['لا نبيع أي بيانات. تُعالج الإحصاءات لدى Google بصفتها مزوّد خدمة. لطلب حذف بيانات الإحصاءات راجع صفحة <a href="/delete-data/">حذف البيانات</a>.']],
        ['12. التغييرات والتواصل', ['قد نحدّث هذه السياسة ويظهر تاريخ آخر تحديث أعلاه. للأسئلة: <a href="mailto:support@sahratv.app">support@sahratv.app</a>']],
      ],
    },
    en: {
      title: 'Privacy Policy | Sahra',
      h1: 'Privacy policy',
      intro: 'This policy explains how the Sahra app and the sahratv.app website handle your information. In short: your subscription details and what you watch stay on your device, and we collect anonymous usage statistics to improve the app and site.',
      sections: [
        ['1. Subscription details', ['When you add a subscription you enter your provider’s details (server URL, username, password or an M3U link). They are stored on your device only and are never sent to us or any third party.']],
        ['2. Watch history and settings', ['Watch history, favourites, settings and the parental-control PIN are stored locally on your device. You can delete them at any time in Settings.']],
        ['3. Connection to your provider', ['The app connects directly to your provider’s server for channels, movies, artwork and the TV guide. This traffic never passes through any server of ours. The few exceptions are explained in section 7.']],
        ['4. Usage statistics in the app', ['We use Google Analytics for Firebase to understand how the app is used and to fix problems: screens opened, features used, device type, OS version, approximate country and a random installation ID.', 'We never send your subscription details, stream links or the names of channels and titles you watch. You can turn statistics off at any time in Settings > Privacy.']],
        ['5. Website and cookies', ['sahratv.app uses Google Tag Manager and Google Analytics to measure visits. Analytics cookies are only set after you accept them in the consent bar, and you can change your choice with the “Cookie settings” link in the footer. We do not use cookies for advertising.']],
        ['6. Chromecast and picture-in-picture', ['When you cast, the video URL is sent directly to the cast device on your local network through Google Cast. Picture-in-picture runs on your device only.']],
        ['7. Features that pass through sahratv.app', ['A few features need a relay between your devices. Everything is encrypted on your device first, so we cannot read it:'], ['QR sign-in on TV: your subscription details are encrypted on your phone with a key only your TV has, and leave the relay within minutes.', 'Phone as a remote: commands and searches are encrypted between your phone and your TV only.', 'Backup and transfer: your lists and accounts are encrypted with a 16-digit code only you know, and are deleted automatically after 30 days.', 'Movie details: only the title and year of a movie or series are sent to our server to fetch the plot and trailer from TMDB, with nothing about you or your subscription.', 'Today’s matches: the app fetches the public fixture list from our server and matches it to your channels on your device.']],
        ['8. Purchases (Premium)', ['Sahra Premium is bought through Google Play. We never receive your payment details; Google Play only tells the app that your account owns Premium. Renewals, cancellations and refunds are managed in Google Play.']],
        ['9. Downloads and reminders', ['Movies you download and shows you record are stored on your device, and programme and match reminders are scheduled on your device only.']],
        ['10. Children', ['The app is not directed at children and we do not knowingly collect data from them. Kids mode and parental controls restrict what is shown.']],
        ['11. Sharing and deletion', ['We never sell data. Statistics are processed by Google as our service provider. To request deletion of analytics data see <a href="/en/delete-data/">Delete data</a>.']],
        ['12. Changes and contact', ['We may update this policy; the date above shows the latest version. Questions: <a href="mailto:support@sahratv.app">support@sahratv.app</a>']],
      ],
    },
  },
  terms: {
    ar: {
      title: 'شروط الاستخدام | سهرة', h1: 'شروط الاستخدام',
      intro: 'باستخدامك تطبيق سهرة فإنك توافق على الشروط التالية.',
      sections: [
        ['1. طبيعة الخدمة', ['سهرة مشغّل وسائط فقط. لا يقدّم التطبيق ولا يبيع ولا يستضيف أي قنوات أو أفلام أو مسلسلات، ولا يرتبط بأي مزوّد خدمة.']],
        ['2. مسؤولية المستخدم', ['أنت مسؤول عن الاشتراكات والروابط التي تضيفها، وعن التأكد من أنك تملك حق مشاهدة المحتوى وفق القوانين المعمول بها في بلدك.']],
        ['3. الاستخدام المقبول', ['يُمنع استخدام التطبيق لمشاهدة أو توزيع محتوى ينتهك حقوق الملكية الفكرية.']],
        ['4. إخلاء المسؤولية', ['يُقدَّم التطبيق "كما هو" دون ضمانات. لا نتحمّل مسؤولية توفّر خدمة مزوّد المحتوى أو جودتها.']],
        ['5. سهرة Premium', ['Premium اشتراك اختياري يُشترى عبر Google Play، سنوي يتجدد تلقائياً بعد التجربة المجانية ما لم تلغِه قبل انتهائها، أو شراء لمرة واحدة مدى الحياة. تُطبَّق سياسات Google Play على الإلغاء والاسترداد. Premium يفتح ميزات في التطبيق فقط ولا يتضمن أي قنوات أو محتوى.']],
        ['6. التواصل', ['<a href="mailto:support@sahratv.app">support@sahratv.app</a>']],
      ],
    },
    en: {
      title: 'Terms of Use | Sahra', h1: 'Terms of use',
      intro: 'By using Sahra you agree to the following terms.',
      sections: [
        ['1. The service', ['Sahra is a media player only. It does not provide, sell or host any channels, movies or series and is not affiliated with any provider.']],
        ['2. Your responsibility', ['You are responsible for the subscriptions and links you add, and for making sure you have the right to watch that content under the laws of your country.']],
        ['3. Acceptable use', ['Do not use the app to watch or distribute content that infringes intellectual property rights.']],
        ['4. Disclaimer', ['The app is provided “as is” without warranties. We are not responsible for the availability or quality of any provider’s service.']],
        ['5. Sahra Premium', ['Premium is optional and bought through Google Play: a yearly subscription that renews automatically after the free trial unless you cancel before it ends, or a one-time lifetime purchase. Google Play’s policies apply to cancellations and refunds. Premium unlocks app features only and includes no channels or content.']],
        ['6. Contact', ['<a href="mailto:support@sahratv.app">support@sahratv.app</a>']],
      ],
    },
  },
  'delete-data': {
    ar: {
      title: 'حذف البيانات | سهرة', h1: 'حذف بياناتك',
      intro: 'لا يتطلب سهرة إنشاء حساب، وتُحفظ بياناتك على جهازك. هكذا تحذف كل شيء:',
      sections: [
        ['من داخل التطبيق', [], ['الإعدادات > الحسابات: احذف أي اشتراك أضفته', 'الإعدادات > مسح سجل المشاهدة', 'الإعدادات > الخصوصية: أوقف إحصاءات الاستخدام']],
        ['حذف كل البيانات', ['احذف التطبيق من جهازك، أو امسح بياناته من إعدادات النظام، فتُحذف كل البيانات المحلية.']],
        ['النسخ الاحتياطية', ['النسخة الاحتياطية المشفّرة تُحذف تلقائياً بعد 30 يوماً، ولا نستطيع قراءتها لأنها مشفّرة بكودك. لحذفها قبل ذلك راسلنا بالكود.']],
        ['بيانات الإحصاءات', ['إحصاءات الاستخدام مجهولة ومرتبطة بمعرّف تثبيت عشوائي، وتُحذف تلقائياً بعد 14 شهراً. لطلب حذفها مبكراً راسلنا على <a href="mailto:support@sahratv.app">support@sahratv.app</a> وسنعالج الطلب خلال 30 يوماً.']],
      ],
    },
    en: {
      title: 'Delete Your Data | Sahra', h1: 'Delete your data',
      intro: 'Sahra needs no account and keeps your data on your device. Here is how to remove everything:',
      sections: [
        ['Inside the app', [], ['Settings > Accounts: remove any subscription you added', 'Settings > Clear watch history', 'Settings > Privacy: turn off usage statistics']],
        ['Delete everything', ['Uninstall the app or clear its data in your system settings to remove all local data.']],
        ['Backups', ['An encrypted backup is deleted automatically after 30 days, and we cannot read it because it is encrypted with your code. To delete it sooner, email us the code.']],
        ['Analytics data', ['Usage statistics are anonymous, tied to a random installation ID and deleted automatically after 14 months. To request earlier deletion email <a href="mailto:support@sahratv.app">support@sahratv.app</a> and we will process it within 30 days.']],
      ],
    },
  },
};
