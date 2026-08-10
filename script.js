/* ===============================================================
   4S MOTO — interactions (vanilla, dependency-free)
   =============================================================== */
(function () {
  'use strict';
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- Loader ---------- */
  window.addEventListener('load', function () {
    var loader = document.getElementById('loader');
    setTimeout(function () { if (loader) loader.classList.add('done'); }, 900);
  });
  // Safety: never let the loader trap the page
  setTimeout(function () {
    var l = document.getElementById('loader');
    if (l) l.classList.add('done');
  }, 2600);

  /* ---------- Year ---------- */
  var y = document.getElementById('year');
  if (y) y.textContent = new Date().getFullYear();

  /* ---------- Nav scroll state + progress ---------- */
  var nav = document.getElementById('nav');
  var progress = document.getElementById('scrollProgress');
  function onScroll() {
    var sc = window.pageYOffset || document.documentElement.scrollTop;
    if (nav) nav.classList.toggle('scrolled', sc > 40);
    if (progress) {
      var h = document.documentElement.scrollHeight - window.innerHeight;
      progress.style.width = (h > 0 ? (sc / h) * 100 : 0) + '%';
    }
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* ---------- Mobile nav ---------- */
  var toggle = document.getElementById('navToggle');
  var links = document.getElementById('navLinks');
  function closeMenu() { if (links) links.classList.remove('open'); if (toggle) toggle.classList.remove('open'); }
  if (toggle && links) {
    toggle.addEventListener('click', function () {
      links.classList.toggle('open');
      toggle.classList.toggle('open');
    });
    links.querySelectorAll('a').forEach(function (a) { a.addEventListener('click', closeMenu); });
  }

  /* ---------- Reveal on scroll ---------- */
  var revealEls = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window && !reduce) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) {
          var el = e.target;
          // stagger siblings a touch
          var siblings = el.parentElement ? el.parentElement.querySelectorAll(':scope > .reveal') : [];
          var idx = Array.prototype.indexOf.call(siblings, el);
          el.style.transitionDelay = (idx > 0 ? Math.min(idx * 0.08, 0.4) : 0) + 's';
          el.classList.add('in');
          io.unobserve(el);
        }
      });
    }, { threshold: 0.14, rootMargin: '0px 0px -8% 0px' });
    revealEls.forEach(function (el) { io.observe(el); });
  } else {
    revealEls.forEach(function (el) { el.classList.add('in'); });
  }

  /* ---------- Animated counters ---------- */
  function animateCount(el) {
    var text = el.getAttribute('data-text');
    if (text) { el.textContent = text; return; }
    var target = parseFloat(el.getAttribute('data-count')) || 0;
    var suffix = el.getAttribute('data-suffix') || '';
    var dur = 1400, start = null;
    function step(ts) {
      if (!start) start = ts;
      var p = Math.min((ts - start) / dur, 1);
      var eased = 1 - Math.pow(1 - p, 3);
      el.textContent = Math.round(target * eased) + suffix;
      if (p < 1) requestAnimationFrame(step);
      else el.textContent = target + suffix;
    }
    requestAnimationFrame(step);
  }
  var counters = document.querySelectorAll('.stat-num');
  if ('IntersectionObserver' in window && !reduce) {
    var cio = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { animateCount(e.target); cio.unobserve(e.target); }
      });
    }, { threshold: 0.6 });
    counters.forEach(function (c) { cio.observe(c); });
  } else {
    counters.forEach(function (c) {
      var t = c.getAttribute('data-text');
      c.textContent = t ? t : (c.getAttribute('data-count') + (c.getAttribute('data-suffix') || ''));
    });
  }

  /* ---------- Parallax (hero + quote) ---------- */
  var heroImg = document.getElementById('heroImg');
  var quoteImg = document.getElementById('quoteImg');
  var quoteSec = document.getElementById('quote');
  var ticking = false;
  function parallax() {
    var sc = window.pageYOffset || document.documentElement.scrollTop;
    if (heroImg) heroImg.style.transform = 'translate3d(0,' + (sc * 0.32) + 'px,0) scale(1.02)';
    if (quoteImg && quoteSec) {
      var rect = quoteSec.getBoundingClientRect();
      var offset = (rect.top - window.innerHeight / 2) * -0.12;
      quoteImg.style.transform = 'translate3d(0,' + offset + 'px,0)';
    }
    ticking = false;
  }
  if (!reduce) {
    window.addEventListener('scroll', function () {
      if (!ticking) { requestAnimationFrame(parallax); ticking = true; }
    }, { passive: true });
    parallax();
  }

  /* ---------- Active nav link ---------- */
  var sections = document.querySelectorAll('main section[id]');
  var navAnchors = document.querySelectorAll('.nav-links a');
  if ('IntersectionObserver' in window) {
    var sio = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) {
          var id = e.target.getAttribute('id');
          navAnchors.forEach(function (a) {
            a.style.color = (a.getAttribute('href') === '#' + id) ? 'var(--ink)' : '';
          });
        }
      });
    }, { threshold: 0.5 });
    sections.forEach(function (s) { sio.observe(s); });
  }
})();
