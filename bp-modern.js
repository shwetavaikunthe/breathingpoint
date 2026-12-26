/* Breathing Point shared behaviour: sticky-header shadow, mobile menu, fade-in on scroll.
   Load this BEFORE js/main.js. It takes over the menu button so the two scripts never toggle the menu twice. */
(function () {
  var hdr = document.querySelector('.site-header');
  var nav = document.querySelector('.nav-links');
  var tg = document.querySelector('.nav-toggle');
  function onScroll() { if (hdr) hdr.classList.toggle('scrolled', window.scrollY > 8); }
  onScroll(); window.addEventListener('scroll', onScroll, { passive: true });

  if (tg && nav) {
    tg.setAttribute('aria-controls', 'nav'); tg.setAttribute('aria-expanded', 'false');
    tg.addEventListener('click', function (e) {
      e.stopImmediatePropagation(); e.stopPropagation();
      var open = nav.classList.toggle('open');
      tg.setAttribute('aria-expanded', open ? 'true' : 'false');
    }, true);
    nav.addEventListener('click', function (e) {
      if (e.target.closest && e.target.closest('a')) { nav.classList.remove('open'); tg.setAttribute('aria-expanded', 'false'); }
    });
  }

  var els = document.querySelectorAll('.rv');
  if (!('IntersectionObserver' in window)) { els.forEach(function (e) { e.classList.add('in'); }); return; }
  var io = new IntersectionObserver(function (es) {
    es.forEach(function (x) { if (x.isIntersecting) { x.target.classList.add('in'); io.unobserve(x.target); } });
  }, { threshold: 0.12 });
  els.forEach(function (e) { io.observe(e); });
})();
