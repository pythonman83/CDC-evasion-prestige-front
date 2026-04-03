'use strict';
  document.addEventListener('DOMContentLoaded', function () {

    /* --- Loader --- */
    var loader = document.getElementById('page-loader');
    window.addEventListener('load', function () {
      if (loader) loader.classList.add('loaded');
    });
    setTimeout(function () { if (loader && !loader.classList.contains('loaded')) loader.classList.add('loaded'); }, 4000);

    /* --- Reading progress --- */
    var progressBar = document.getElementById('reading-progress');
    function updateProgress() {
      if (!progressBar) return;
      var s = window.scrollY, d = document.documentElement.scrollHeight - document.documentElement.clientHeight;
      progressBar.style.width = (d > 0 ? (s / d) * 100 : 0) + '%';
    }

    /* --- Navbar scroll --- */
    var navbar = document.querySelector('.navbar-premium');
    function updateNavbar() { if (navbar) { if (window.scrollY > 80) navbar.classList.add('scrolled'); else navbar.classList.remove('scrolled'); } }

    /* --- Back to top --- */
    var btnTop = document.getElementById('btn-top');
    function updateBtn() { if (btnTop) { if (window.scrollY > 400) btnTop.classList.add('visible'); else btnTop.classList.remove('visible'); } }
    if (btnTop) btnTop.addEventListener('click', function () { window.scrollTo({ top: 0, behavior: 'smooth' }); });

    /* --- Reveal animations --- */
    var reveals = document.querySelectorAll('.reveal, .reveal-left, .reveal-right');
    if ('IntersectionObserver' in window) {
      var obs = new IntersectionObserver(function (entries) {
        entries.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('visible'); obs.unobserve(e.target); } });
      }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });
      reveals.forEach(function (el) { obs.observe(el); });
    } else { reveals.forEach(function (el) { el.classList.add('visible'); }); }

    /* --- Animated counters --- */
    var counters = document.querySelectorAll('[data-count]');
    function animateCounter(el) {
      var target = parseInt(el.getAttribute('data-count'), 10), suffix = el.getAttribute('data-suffix') || '', dur = 2000, start = null;
      function step(ts) {
        if (!start) start = ts;
        var p = Math.min((ts - start) / dur, 1), eased = 1 - Math.pow(1 - p, 3);
        el.textContent = Math.floor(eased * target).toLocaleString('fr-FR') + suffix;
        if (p < 1) requestAnimationFrame(step); else el.textContent = target.toLocaleString('fr-FR') + suffix;
      }
      requestAnimationFrame(step);
    }
    if ('IntersectionObserver' in window && counters.length > 0) {
      var cObs = new IntersectionObserver(function (entries) {
        entries.forEach(function (e) { if (e.isIntersecting) { animateCounter(e.target); cObs.unobserve(e.target); } });
      }, { threshold: 0.5 });
      counters.forEach(function (el) { cObs.observe(el); });
    }

    /* --- Progress bars --- */
    var bars = document.querySelectorAll('.progress-bar-gold[data-width]');
    if ('IntersectionObserver' in window && bars.length > 0) {
      var pObs = new IntersectionObserver(function (entries) {
        entries.forEach(function (e) { if (e.isIntersecting) { e.target.style.width = e.target.getAttribute('data-width'); pObs.unobserve(e.target); } });
      }, { threshold: 0.3 });
      bars.forEach(function (b) { b.style.width = '0%'; pObs.observe(b); });
    }

    /* --- TOC sidebar --- */
    var toc = document.querySelector('.toc-sidebar'), dots = document.querySelectorAll('.toc-dot'), sections = document.querySelectorAll('.section-premium[id]');
    function updateTOC() {
      if (!toc || !sections.length) return;
      if (window.scrollY > 600) toc.classList.add('active'); else toc.classList.remove('active');
      var cur = '';
      sections.forEach(function (s) { if (window.scrollY >= s.offsetTop - 200) cur = s.id; });
      dots.forEach(function (d) { d.classList.remove('active'); if (d.getAttribute('data-section') === cur) d.classList.add('active'); });
    }
    dots.forEach(function (d) { d.addEventListener('click', function () { var t = document.getElementById(this.getAttribute('data-section')); if (t) t.scrollIntoView({ behavior: 'smooth', block: 'start' }); }); });

    /* --- Scroll listener --- */
    var ticking = false;
    window.addEventListener('scroll', function () {
      if (!ticking) { requestAnimationFrame(function () { updateProgress(); updateNavbar(); updateBtn(); updateTOC(); ticking = false; }); ticking = true; }
    }, { passive: true });
    updateProgress(); updateNavbar(); updateBtn(); updateTOC();

    /* --- Smooth scroll anchors --- */
    document.querySelectorAll('a[href^="#"]').forEach(function (a) {
      a.addEventListener('click', function (e) {
        var id = this.getAttribute('href'); if (id && id !== '#') { var t = document.querySelector(id); if (t) { e.preventDefault(); window.scrollTo({ top: t.getBoundingClientRect().top + window.scrollY - 80, behavior: 'smooth' }); } }
      });
    });

    /* --- Mobile nav close --- */
    var navLinks = document.querySelectorAll('.nav-link-premium'), navCollapse = document.querySelector('.navbar-collapse');
    navLinks.forEach(function (l) { l.addEventListener('click', function () { if (navCollapse && navCollapse.classList.contains('show')) { var c = bootstrap.Collapse.getInstance(navCollapse); if (c) c.hide(); } }); });

  });