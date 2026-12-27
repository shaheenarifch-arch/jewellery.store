/* Maison Aurelia regional edition: menu, rails, filters, region memory, reveal */
(function () {
  var store = {
    get: function (k) { try { return localStorage.getItem(k); } catch (e) { return null; } },
    set: function (k, v) { try { localStorage.setItem(k, v); } catch (e) {} }
  };

  // Mobile menu
  var b = document.querySelector('.burger'), d = document.getElementById('drawer');
  if (b && d) b.addEventListener('click', function () {
    var o = d.classList.toggle('open'); b.setAttribute('aria-expanded', o ? 'true' : 'false');
  });

  // Remember the region a visitor picks
  document.querySelectorAll('[data-region]').forEach(function (a) {
    a.addEventListener('click', function () { store.set('ma-region', a.getAttribute('data-region')); });
  });

  // Root chooser: suggest a region (no automatic redirect, so search engines see every page)
  var regions = document.querySelectorAll('.region[data-region]');
  if (regions.length) {
    var saved = store.get('ma-region'), guess = saved;
    if (!guess) {
      var tz = '', lang = (navigator.language || '').toLowerCase();
      try { tz = Intl.DateTimeFormat().resolvedOptions().timeZone || ''; } catch (e) {}
      if (tz === 'Europe/London' || lang === 'en-gb') guess = 'uk';
      else if (tz.indexOf('America/') === 0 || lang === 'en-us') guess = 'us';
      else if (tz.indexOf('Europe/') === 0) guess = 'eu';
      else if (tz === 'Asia/Dubai') guess = 'uae';
      else if (tz === 'Asia/Riyadh') guess = 'saudi';
    }
    regions.forEach(function (r) { if (r.getAttribute('data-region') === guess) r.classList.add('suggested'); });
  }

  // Product rails
  document.querySelectorAll('[data-rail]').forEach(function (wrap) {
    var rail = wrap.querySelector('.rail');
    wrap.querySelectorAll('[data-dir]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        rail.scrollBy({ left: (btn.getAttribute('data-dir') === 'next' ? 1 : -1) * rail.clientWidth * 0.9, behavior: 'smooth' });
      });
    });
  });

  // Category filters
  var chips = document.querySelectorAll('.chip[data-type]'), cards = document.querySelectorAll('.grid .card');
  var count = document.querySelector('.count');
  function apply(t) {
    var n = 0;
    cards.forEach(function (c) { var show = t === 'all' || c.getAttribute('data-type') === t; c.hidden = !show; if (show) n++; });
    chips.forEach(function (c) { c.setAttribute('aria-pressed', c.getAttribute('data-type') === t ? 'true' : 'false'); });
    if (count) count.textContent = count.getAttribute('data-tpl').replace('{n}', n);
  }
  chips.forEach(function (c) { c.addEventListener('click', function () { apply(c.getAttribute('data-type')); }); });

  // Gentle reveal on scroll
  var els = document.querySelectorAll('.rv');
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
    }, { rootMargin: '0px 0px -8% 0px' });
    els.forEach(function (e) { io.observe(e); });
  } else els.forEach(function (e) { e.classList.add('in'); });
})();
