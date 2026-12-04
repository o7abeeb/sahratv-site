// All site copy, Arabic (Modern Standard) and English. build.mjs turns it into pages.
// Keyword plan: each landing page owns one search intent; the home page owns the brand + "IPTV player".

export const UPDATED = '2026-12-01';

export const ui = {
  ar: {
    dir: 'rtl', locale: 'ar_AR', other: 'en', otherLabel: 'English',
    nav: [['/#features', 'المميزات'], ['/#platforms', 'المنصات'], ['/guides/setup/', 'طريقة الإعداد'], ['/#faq', 'الأسئلة الشائعة']],
    download: 'حمّل التطبيق', skip: 'تخطَّ إلى المحتوى', home: 'الرئيسية',
    footer: [['/privacy/', 'سياسة الخصوصية'], ['/terms/', 'شروط الاستخدام'], ['/delete-data/', 'حذف البيانات'], ['#consent', 'إعدادات ملفات تعريف الارتباط']],
    footerPages: 'صفحات مفيدة',
    footTag: 'مشغّل IPTV عربي بأسلوب منصات البث، لشاشة سامسونج وأندرويد تي في والجوال. مجاني وبدون إعلانات.',
    footCols: ['التطبيق', 'دليلك إلى IPTV', 'قانوني'], footSoon: 'قريباً', footTop: 'للأعلى', footMade: 'صُنع بعناية للسهرات العربية',
    footStores: [['tv', 'متجر سامسونج'], ['phone', 'Google Play']],
    disclaimer: 'سهرة مشغّل وسائط فقط، ولا يقدّم أو يبيع أي قنوات أو محتوى. المستخدم مسؤول عن الاشتراك الذي يضيفه.',
    faq: 'الأسئلة الشائعة', related: 'اقرأ أيضاً', updated: 'آخر تحديث',
    ctaTitle: 'جاهز لسهرتك؟', ctaText: 'سهرة قريباً على متجر سامسونج و Google Play. اترك بريدك لنخبرك عند الإطلاق.',
    notify: 'أبلغني عند الإطلاق', contact: 'تواصل معنا',
  },
  en: {
    dir: 'ltr', locale: 'en_US', other: 'ar', otherLabel: 'العربية',
    nav: [['/en/#features', 'Features'], ['/en/#platforms', 'Platforms'], ['/en/guides/setup/', 'Setup guide'], ['/en/#faq', 'FAQ']],
    download: 'Get the app', skip: 'Skip to content', home: 'Home',
    footer: [['/en/privacy/', 'Privacy policy'], ['/en/terms/', 'Terms of use'], ['/en/delete-data/', 'Delete data'], ['#consent', 'Cookie settings']],
    footerPages: 'Useful pages',
    footTag: 'A streaming-style IPTV player for Samsung TVs, Android TV and phones. Free, with no ads.',
    footCols: ['App', 'IPTV guides', 'Legal'], footSoon: 'Coming soon', footTop: 'Back to top', footMade: 'Crafted for movie nights',
    footStores: [['tv', 'Samsung store'], ['phone', 'Google Play']],
    disclaimer: 'Sahra is a media player only. It does not provide or sell any channels or content. Users are responsible for the subscriptions they add.',
    faq: 'Frequently asked questions', related: 'Read next', updated: 'Last updated',
    ctaTitle: 'Ready for movie night?', ctaText: 'Sahra is coming soon to the Samsung store and Google Play. Get notified at launch.',
    notify: 'Notify me at launch', contact: 'Contact us',
  },
};

/* ---------- landing pages: one search intent each ---------- */
export const pages = [
  {
    slug: 'samsung-tv-iptv',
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
    ar: {
      title: 'تطبيق IPTV لأندرويد تي في وجوجل تي في وفاير تي في | سهرة',
      description: 'سهرة مشغل IPTV مجاني لأندرويد تي في وجوجل تي في و Fire TV والجوال: Xtream Codes و M3U، دليل برامج، Chromecast، صورة داخل صورة، وواجهة عربية.',
      h1: 'تطبيق IPTV لـ <span class="grad-text">أندرويد تي في</span> والجوال',
      lead: 'نسخة واحدة من سهرة تعمل على أندرويد تي في وجوجل تي في وأجهزة Fire TV والجوالات والتابلت، بتجربة متناسقة على كل الشاشات.',
      sections: [
        ['على شاشة التلفزيون', ['واجهة مخصصة للريموت تظهر في قائمة تطبيقات التلفزيون، مع تشغيل سريع بمشغّل أندرويد الأصلي ودعم المشاهدة المتعددة.']],
        ['على الجوال والتابلت', null, ['تصميم بأسلوب تطبيقات البث الكبرى مع شريط تبويب سفلي', 'صورة داخل صورة لمتابعة المشاهدة أثناء استخدام تطبيقات أخرى', 'إرسال الفيديو إلى التلفزيون عبر Chromecast', 'دليل البرامج ووضع الأطفال على الجوال أيضاً']],
        ['الأجهزة المدعومة', ['أندرويد 7 فما بعد على الجوالات والتابلت، وأجهزة Android TV و Google TV، و Chromecast with Google TV، و Amazon Fire TV Stick.']],
      ],
      faq: [
        ['هل يعمل سهرة على Fire TV Stick؟', 'نعم، يعمل على أجهزة Amazon Fire TV التي تعمل بنظام Fire OS المبني على أندرويد.'],
        ['هل يدعم سهرة Chromecast؟', 'نعم، يمكنك إرسال الفيلم أو القناة من جوالك إلى أي جهاز Chromecast أو تلفزيون يدعم Google Cast.'],
        ['هل التطبيق مجاني على Google Play؟', 'نعم، سهرة مجاني وبدون إعلانات. تحتاج فقط إلى اشتراك IPTV من مزوّد خدمة.'],
      ],
    },
    en: {
      title: 'IPTV App for Android TV, Google TV & Fire TV | Sahra',
      description: 'Sahra is a free IPTV player for Android TV, Google TV, Fire TV and phones: Xtream Codes and M3U, TV guide, Chromecast, picture-in-picture and an Arabic interface.',
      h1: 'IPTV for <span class="grad-text">Android TV</span> and phones',
      lead: 'One Sahra app runs on Android TV, Google TV, Fire TV devices, phones and tablets, with the same polished experience on every screen.',
      sections: [
        ['On the big screen', ['A remote-first interface that appears in your TV’s app row, with fast native Android playback and multi-view.']],
        ['On phones and tablets', null, ['Streaming-app style design with a bottom tab bar', 'Picture-in-picture while you use other apps', 'Cast to your TV with Chromecast', 'TV guide and kids mode on mobile too']],
        ['Supported devices', ['Android 7 and later on phones and tablets, Android TV and Google TV devices, Chromecast with Google TV and Amazon Fire TV Stick.']],
      ],
      faq: [
        ['Does Sahra work on Fire TV Stick?', 'Yes. It runs on Amazon Fire TV devices with Fire OS, which is based on Android.'],
        ['Does Sahra support Chromecast?', 'Yes. Cast a movie or channel from your phone to any Chromecast or Google Cast TV.'],
        ['Is the app free on Google Play?', 'Yes. Sahra is free with no ads. You only need an IPTV subscription from a provider.'],
      ],
    },
    related: ['guides/setup', 'samsung-tv-iptv', 'm3u-player'],
  },
  {
    slug: 'xtream-codes-player',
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
    ar: {
      title: 'مشغل M3U و M3U8 لتشغيل روابط IPTV على التلفزيون والجوال | سهرة',
      description: 'شغّل روابط M3U و M3U8 على شاشة سامسونج وأندرويد تي في والجوال مع سهرة: الصق رابط القائمة وشاهد القنوات مرتّبة مع الشعارات ودليل البرامج.',
      h1: 'مشغل <span class="grad-text">M3U و M3U8</span> سريع ومرتّب',
      lead: 'الصق رابط قائمة M3U من مزوّد الخدمة، ويحوّلها سهرة إلى قنوات مرتّبة بالتصنيفات والشعارات خلال ثوانٍ.',
      sections: [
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
      ],
    },
    related: ['xtream-codes-player', 'm3u-player', 'samsung-tv-iptv'],
  },
  {
    slug: 'iptv-smarters-alternative',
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
      faq: [['هل يعمل اشتراكي من IPTV Smarters في سهرة؟', 'نعم، طالما أنه اشتراك Xtream Codes أو رابط M3U، فهو يعمل في سهرة.']],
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
      faq: [['Will my IPTV Smarters subscription work in Sahra?', 'Yes, as long as it is an Xtream Codes login or an M3U link.']],
    },
    related: ['guides/setup', 'xtream-codes-player', 'samsung-tv-iptv'],
  },
];

/* ---------- closed test page (temporary, noindex, not in the sitemap or menus) ---------- */
export const TEST = {
  group: 'https://groups.google.com/g/sahratv-testers',
  optIn: 'https://play.google.com/apps/testing/app.sahratv.player',
  store: 'https://play.google.com/store/apps/details?id=app.sahratv.player',
};
export const test = {
  ar: {
    title: 'جرّب سهرة قبل الجميع | سهرة', h1: 'جرّب سهرة <span class="grad-text">قبل الجميع</span>',
    description: 'انضم إلى الاختبار المغلق لتطبيق سهرة على Google Play: خطوات بسيطة ومجانية على جوال أندرويد.',
    lead: 'نختبر تطبيق سهرة على Google Play قبل نشره للعموم، ونحتاج مساعدتك. التجربة مجانية وتستغرق دقيقتين.',
    cta: 'انضم إلى مجموعة المختبرين',
    steps: [
      ['انضم إلى مجموعة المختبرين', 'افتح <a class="grad-text" href="{group}">مجموعة Sahra testers</a> بحساب Google نفسه المستخدم في متجر Play على جوالك، ثم اضغط «الانضمام إلى المجموعة».'],
      ['وافق على الاختبار', 'افتح <a class="grad-text" href="{optIn}">رابط الاختبار</a> بالحساب نفسه، ثم اضغط «Become a tester». إن لم يعمل الرابط فالاختبار لم يُفتح بعد، فعُد إليه لاحقاً.'],
      ['ثبّت التطبيق', 'نزّل سهرة من <a class="grad-text" href="{store}">Google Play</a>. قد يحتاج ظهوره إلى بعض الوقت بعد الانضمام.'],
      ['سجّل الدخول بالحساب التجريبي', 'اختر Xtream Codes ثم اكتب: رابط السيرفر <b dir="ltr">https://demo.sahratv.app</b>، اسم المستخدم <b dir="ltr">demo</b>، كلمة المرور <b dir="ltr">sahra2026</b>. أو استخدم اشتراكك الخاص.'],
      ['ابقَ منضماً 14 يوماً على الأقل', 'افتح التطبيق عدة مرات خلال هذه المدة، وجرّب ما يهمّك، ولا تغادر الاختبار قبل انتهائها.'],
    ],
    sections: [
      ['ماذا تجرّب؟', [], ['التنقّل في الواجهة والبحث والمفضلة', 'تشغيل القنوات والأفلام والمسلسلات', 'دليل البرامج ووضع الأطفال', 'Chromecast وصورة داخل صورة إن كانا متاحين على جهازك']],
      ['أرسل ملاحظاتك', ['أخبرنا بأي مشكلة أو اقتراح على <a href="mailto:support@sahratv.app">support@sahratv.app</a>، واذكر نوع جوالك وإصدار أندرويد.']],
    ],
    faq: [
      ['هل أحتاج إلى اشتراك IPTV؟', 'لا. الحساب التجريبي أعلاه يعرض أفلاماً مفتوحة الترخيص من Blender، ويمكنك أيضاً استخدام اشتراكك إن كان لديك.'],
      ['هل التجربة مدفوعة؟', 'لا، التجربة مجانية ولا نطلب أي بيانات دفع.'],
      ['من يرى بريدي؟', 'تظهر قائمة أعضاء المجموعة لمديريها فقط، ونستخدمها لإتاحة الاختبار على Google Play. يمكنك مغادرة المجموعة في أي وقت.'],
    ],
  },
  en: {
    title: 'Try Sahra before everyone else | Sahra', h1: 'Try Sahra <span class="grad-text">before everyone else</span>',
    description: 'Join the closed test of the Sahra app on Google Play: a few free, simple steps on your Android phone.',
    lead: 'We are testing Sahra on Google Play before the public launch and we need your help. It is free and takes two minutes.',
    cta: 'Join the testers group',
    steps: [
      ['Join the testers group', 'Open the <a class="grad-text" href="{group}">Sahra testers group</a> with the same Google account you use in the Play Store on your phone, then tap “Join group”.'],
      ['Accept the test', 'Open the <a class="grad-text" href="{optIn}">test link</a> with the same account and tap “Become a tester”. If the link does not work, the test is not open yet, so please come back later.'],
      ['Install the app', 'Get Sahra from <a class="grad-text" href="{store}">Google Play</a>. It may take a while to appear after you join.'],
      ['Sign in with the demo account', 'Choose Xtream Codes and enter: server URL <b>https://demo.sahratv.app</b>, username <b>demo</b>, password <b>sahra2026</b>. Or use your own subscription.'],
      ['Stay in for at least 14 days', 'Open the app a few times during that period, try what you like, and please do not leave the test before it ends.'],
    ],
    sections: [
      ['What to try', [], ['Browsing, search and favourites', 'Playing channels, movies and series', 'The TV guide and kids mode', 'Chromecast and picture-in-picture, if your device supports them']],
      ['Send feedback', ['Tell us about any problem or idea at <a href="mailto:support@sahratv.app">support@sahratv.app</a>, with your phone model and Android version.']],
    ],
    faq: [
      ['Do I need an IPTV subscription?', 'No. The demo account above plays open-licence Blender movies, and you can also use your own subscription if you have one.'],
      ['Does it cost anything?', 'No. The test is free and we never ask for payment details.'],
      ['Who can see my email?', 'Only the group managers can see the member list, and we use it to give you access to the test on Google Play. You can leave the group at any time.'],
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
        ['3. الاتصال بمزوّد الخدمة', ['يتصل التطبيق مباشرة بسيرفر مزوّد الخدمة لجلب القنوات والأفلام والصور ودليل البرامج، ولا يمرّ هذا الاتصال عبر أي سيرفر تابع لنا.']],
        ['4. إحصاءات الاستخدام في التطبيق', ['نستخدم Google Analytics for Firebase لمعرفة كيفية استخدام التطبيق ومعالجة المشكلات، مثل الشاشات التي تُفتح والميزات المستخدمة ونوع الجهاز وإصدار النظام والدولة التقريبية ومعرّف تثبيت عشوائي.', 'لا نرسل أبداً بيانات اشتراكك أو روابط البث أو أسماء القنوات والأفلام التي تشاهدها. يمكنك إيقاف الإحصاءات في أي وقت من الإعدادات > الخصوصية.']],
        ['5. الموقع الإلكتروني وملفات تعريف الارتباط', ['يستخدم موقع sahratv.app أداة Google Tag Manager و Google Analytics لقياس الزيارات، ولا تُفعّل ملفات تعريف الارتباط التحليلية إلا بعد موافقتك عبر شريط الموافقة. يمكنك تغيير اختيارك من رابط "إعدادات ملفات تعريف الارتباط" أسفل الصفحة. لا نستخدم ملفات تعريف الارتباط للإعلانات.']],
        ['6. Chromecast وصورة داخل صورة', ['عند استخدام Chromecast يُرسل رابط الفيديو مباشرة إلى جهاز الإرسال على شبكتك المحلية عبر خدمات Google Cast. ميزة صورة داخل صورة تعمل على جهازك فقط.']],
        ['7. الأطفال', ['التطبيق غير موجّه للأطفال ولا نجمع عن قصد بيانات منهم. يوفّر وضع الأطفال والرقابة الأبوية تقييد المحتوى المعروض.']],
        ['8. مشاركة البيانات وحذفها', ['لا نبيع أي بيانات. تُعالج الإحصاءات لدى Google بصفتها مزوّد خدمة. لطلب حذف بيانات الإحصاءات راجع صفحة <a href="/delete-data/">حذف البيانات</a>.']],
        ['9. التغييرات والتواصل', ['قد نحدّث هذه السياسة ويظهر تاريخ آخر تحديث أعلاه. للأسئلة: <a href="mailto:support@sahratv.app">support@sahratv.app</a>']],
      ],
    },
    en: {
      title: 'Privacy Policy | Sahra',
      h1: 'Privacy policy',
      intro: 'This policy explains how the Sahra app and the sahratv.app website handle your information. In short: your subscription details and what you watch stay on your device, and we collect anonymous usage statistics to improve the app and site.',
      sections: [
        ['1. Subscription details', ['When you add a subscription you enter your provider’s details (server URL, username, password or an M3U link). They are stored on your device only and are never sent to us or any third party.']],
        ['2. Watch history and settings', ['Watch history, favourites, settings and the parental-control PIN are stored locally on your device. You can delete them at any time in Settings.']],
        ['3. Connection to your provider', ['The app connects directly to your provider’s server for channels, movies, artwork and the TV guide. This traffic never passes through any server of ours.']],
        ['4. Usage statistics in the app', ['We use Google Analytics for Firebase to understand how the app is used and to fix problems: screens opened, features used, device type, OS version, approximate country and a random installation ID.', 'We never send your subscription details, stream links or the names of channels and titles you watch. You can turn statistics off at any time in Settings > Privacy.']],
        ['5. Website and cookies', ['sahratv.app uses Google Tag Manager and Google Analytics to measure visits. Analytics cookies are only set after you accept them in the consent bar, and you can change your choice with the “Cookie settings” link in the footer. We do not use cookies for advertising.']],
        ['6. Chromecast and picture-in-picture', ['When you cast, the video URL is sent directly to the cast device on your local network through Google Cast. Picture-in-picture runs on your device only.']],
        ['7. Children', ['The app is not directed at children and we do not knowingly collect data from them. Kids mode and parental controls restrict what is shown.']],
        ['8. Sharing and deletion', ['We never sell data. Statistics are processed by Google as our service provider. To request deletion of analytics data see <a href="/en/delete-data/">Delete data</a>.']],
        ['9. Changes and contact', ['We may update this policy; the date above shows the latest version. Questions: <a href="mailto:support@sahratv.app">support@sahratv.app</a>']],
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
        ['5. التواصل', ['<a href="mailto:support@sahratv.app">support@sahratv.app</a>']],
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
        ['5. Contact', ['<a href="mailto:support@sahratv.app">support@sahratv.app</a>']],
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
        ['بيانات الإحصاءات', ['إحصاءات الاستخدام مجهولة ومرتبطة بمعرّف تثبيت عشوائي، وتُحذف تلقائياً بعد 14 شهراً. لطلب حذفها مبكراً راسلنا على <a href="mailto:support@sahratv.app">support@sahratv.app</a> وسنعالج الطلب خلال 30 يوماً.']],
      ],
    },
    en: {
      title: 'Delete Your Data | Sahra', h1: 'Delete your data',
      intro: 'Sahra needs no account and keeps your data on your device. Here is how to remove everything:',
      sections: [
        ['Inside the app', [], ['Settings > Accounts: remove any subscription you added', 'Settings > Clear watch history', 'Settings > Privacy: turn off usage statistics']],
        ['Delete everything', ['Uninstall the app or clear its data in your system settings to remove all local data.']],
        ['Analytics data', ['Usage statistics are anonymous, tied to a random installation ID and deleted automatically after 14 months. To request earlier deletion email <a href="mailto:support@sahratv.app">support@sahratv.app</a> and we will process it within 30 days.']],
      ],
    },
  },
};
