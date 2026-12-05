// Header turns solid on scroll; elements with .rv fade in when they enter the viewport.
(function () {
  var top = document.getElementById('top');
  var onScroll = function () { if (top) top.classList.toggle('solid', window.scrollY > 20); };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
  var els = document.querySelectorAll('.rv');
  if (!('IntersectionObserver' in window)) { els.forEach(function (e) { e.classList.add('in'); }); return; }
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
  }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
  els.forEach(function (e) { io.observe(e); });
  var y = document.getElementById('y');
  if (y) y.textContent = new Date().getFullYear();
})();

// Home: hero screens cycle and tilt with the pointer; multi-view layouts and sound; the kids-mode story.
// Everything runs only while it is on screen, and stays still for people who prefer reduced motion.
(function () {
  var reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  var each = function (sel, fn) { Array.prototype.forEach.call(document.querySelectorAll(sel), fn); };
  var onView = function (el, cb) {
    if (!('IntersectionObserver' in window)) return cb(true);
    new IntersectionObserver(function (es) { es.forEach(function (e) { cb(e.isIntersecting); }); }, { threshold: 0.15 }).observe(el);
  };
  var lazy = function () { each('img[data-src]', function (i) { i.src = i.getAttribute('data-src'); i.removeAttribute('data-src'); }); };
  if (document.readyState === 'complete') lazy(); else window.addEventListener('load', lazy);

  each('.screen[data-cycle]', function (sc) {
    var slides = sc.querySelectorAll('.slide'), i = 0, t = null, ms = +sc.getAttribute('data-cycle');
    if (reduce || slides.length < 2) return;
    var ready = function (s) { return s.tagName !== 'IMG' || (s.complete && s.naturalWidth > 0); };
    var next = function () {
      var j = i;
      do { j = (j + 1) % slides.length; } while (j !== i && !ready(slides[j]));
      if (j === i) return;
      slides[i].classList.remove('on'); slides[j].classList.add('on'); i = j;
    };
    onView(sc, function (v) { clearInterval(t); if (v) t = setInterval(next, ms); });
  });

  var stage = document.querySelector('.stage');
  if (stage && !reduce && matchMedia('(hover: hover) and (pointer: fine)').matches) {
    var hero = stage.closest('.hero'), si = stage.firstElementChild;
    hero.addEventListener('pointermove', function (e) {
      var r = stage.getBoundingClientRect();
      var x = (e.clientX - (r.left + r.width / 2)) / window.innerWidth, y = (e.clientY - (r.top + r.height / 2)) / window.innerHeight;
      si.style.setProperty('--ry', (x * 12).toFixed(2) + 'deg'); si.style.setProperty('--rx', (-y * 9).toFixed(2) + 'deg');
    });
    hero.addEventListener('pointerleave', function () { si.style.setProperty('--ry', '0deg'); si.style.setProperty('--rx', '0deg'); });
  }

  each('.mv', function (mv) {
    var tiles = mv.querySelectorAll('.tile'), spot = mv.closest('.spot');
    var btns = spot ? spot.querySelectorAll('.mv-ctrl button') : [];
    var layout = 4, audio = 0, k = 0, user = false, t = null;
    var setA = function (a) { audio = a; Array.prototype.forEach.call(tiles, function (x, j) { x.classList.toggle('on', j === a); }); };
    var setL = function (l) {
      layout = l; mv.setAttribute('data-l', l);
      Array.prototype.forEach.call(btns, function (b) { b.classList.toggle('on', +b.getAttribute('data-l') === l); });
      if (audio >= l) setA(0);
    };
    Array.prototype.forEach.call(btns, function (b) { b.addEventListener('click', function () { user = true; setL(+b.getAttribute('data-l')); }); });
    if (spot) Array.prototype.forEach.call(tiles, function (x, j) { x.addEventListener('click', function () { if (j < layout) { user = true; setA(j); } }); });
    // the hero's small multi-view only moves the sound; the big one also changes layout
    var seq = spot ? [[4, 1], [4, 3], [4, 2], [3, 0], [3, 2], [2, 1], [2, 0], [4, 0]] : [[4, 1], [4, 3], [4, 2], [4, 0]];
    var tick = function () { if (user) return; k = (k + 1) % seq.length; setL(seq[k][0]); setA(seq[k][1]); };
    if (!reduce) onView(mv, function (v) { clearInterval(t); if (v) t = setInterval(tick, spot ? 2600 : 1300); });
  });

  each('.kphone', function (ph) {
    var spot = ph.closest('.spot'), lis = spot ? spot.querySelectorAll('.ksteps li') : [];
    var kp = Array.prototype.slice.call(ph.querySelectorAll('.kp'));
    var kids = kp.filter(function (x) { return x.classList.contains('kid'); }), other = kp.filter(function (x) { return x.classList.contains('adult'); });
    var normal = [kids[0], other[0], kids[1], other[1], kids[2], other[2]], kidsOnly = kids.slice(0, 6);
    kids.slice(3).forEach(function (x, i) { x.style.setProperty('--c', i); x.style.setProperty('--r', 1); });
    var place = function (list) {
      kp.forEach(function (x) { if (list.indexOf(x) < 0) x.classList.add('gone'); });
      list.forEach(function (x, i) { x.classList.remove('gone'); x.style.setProperty('--c', i % 3); x.style.setProperty('--r', Math.floor(i / 3)); });
    };
    var ms = [2600, 1100, 1500, 2900, 2700, 1400], li = [-1, 0, 0, 1, 2, 2], s = 0, t = null;
    [2600, 2900, 4100].forEach(function (v, j) { if (lis[j]) lis[j].style.setProperty('--t', v + 'ms'); });
    var show = function (n) {
      s = n; ph.setAttribute('data-step', n); place(n >= 3 ? kidsOnly : normal);
      Array.prototype.forEach.call(lis, function (x, j) { x.classList.toggle('on', j === li[n]); });
    };
    var run = function () { t = setTimeout(function () { show((s + 1) % ms.length); run(); }, ms[s]); };
    if (reduce) return show(3);
    show(0);
    onView(ph, function (v) { clearTimeout(t); if (v) run(); });
  });
})();

// WebMCP: let in-browser AI agents ask about Sahra (read-only, same data as /mcp and /api/v1).
(function () {
  var mc = document.modelContext || navigator.modelContext;
  if (!mc || typeof mc.registerTool !== 'function') return;
  var kb;
  var load = function () { return kb || (kb = fetch('/agent/knowledge.json').then(function (r) { return r.json(); })); };
  var pageLang = document.documentElement.lang === 'ar' ? 'ar' : 'en';
  var langOf = function (a) { return a && (a.lang === 'ar' || a.lang === 'en') ? a.lang : pageLang; };
  var norm = function (s) { return String(s || '').toLowerCase().replace(/[أإآ]/g, 'ا').replace(/ة/g, 'ه').replace(/ى/g, 'ي').replace(/[^\p{L}\p{N}\s]/gu, ' '); };
  var reply = function (data) { return { content: [{ type: 'text', text: JSON.stringify(data, null, 2) }] }; };
  var ctrl = typeof AbortController === 'function' ? new AbortController() : null;
  var opts = ctrl ? { signal: ctrl.signal } : undefined;
  var langProp = { type: 'string', enum: ['en', 'ar'], description: 'Answer language (defaults to the page language)' };
  var tools = [
    { name: 'get_app_info', description: 'Facts about the Sahra IPTV player: platforms, subscription types, features, price, privacy and where to get it.',
      inputSchema: { type: 'object', properties: { lang: langProp } },
      execute: function (a) { return load().then(function (k) { var l = langOf(a); return reply({ name: k.name, summary: k.summary[l], price: k.price, platforms: k.platforms, subscriptionTypes: k.subscriptionTypes, features: k.features, privacy: k.privacy, install: k.install, downloadPage: k.downloadPage[l], contact: k.contact, disclaimer: k.contentDisclaimer }); }); } },
    { name: 'get_setup_steps', description: 'How to add an Xtream Codes or M3U subscription in Sahra on a device, with install status for that device.',
      inputSchema: { type: 'object', properties: { device: { type: 'string', enum: ['samsung-tv', 'android-tv', 'fire-tv', 'android-phone', 'ios'] }, lang: langProp } },
      execute: function (a) { return load().then(function (k) { var l = langOf(a); return reply({ device: a && a.device || null, install: a && a.device ? k.install[a.device] : k.install, steps: k.setupSteps[l], tips: k.tips[l] }); }); } },
    { name: 'search_faq', description: 'Search Sahra frequently asked questions in Arabic or English.',
      inputSchema: { type: 'object', properties: { query: { type: 'string', description: 'Question or keywords' }, lang: langProp }, required: ['query'] },
      execute: function (a) { return load().then(function (k) {
        var l = langOf(a), words = norm(a && a.query).split(/\s+/).filter(function (w) { return w.length > 1; });
        var hits = k.faq.filter(function (f) { return f.lang === l; }).map(function (f) {
          var hay = norm(f.question + ' ' + f.answer);
          return { f: f, s: words.reduce(function (n, w) { return n + (hay.indexOf(w) >= 0 ? 1 : 0); }, 0) };
        }).filter(function (x) { return x.s > 0 || !words.length; }).sort(function (x, y) { return y.s - x.s; }).slice(0, 5).map(function (x) { return x.f; });
        return reply({ results: hits });
      }); } },
  ];
  tools.forEach(function (t) {
    try { var p = mc.registerTool(t, opts); if (p && p.catch) p.catch(function () {}); } catch (e) { /* older API shape */ }
  });
  window.addEventListener('pagehide', function () { if (ctrl) ctrl.abort(); });
})();
