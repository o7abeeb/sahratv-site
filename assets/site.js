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
