/* vinodhn.dev — site behaviour. Served from the same origin, so CSP script-src 'self' allows it.
   Everything here is an enhancement: with JS off, all content is visible and every link works. */
(function () {
  'use strict';
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)');

  /* 1. Nav background once the page scrolls */
  var nav = document.getElementById('nav');
  if (nav) {
    var onScroll = function () { nav.classList.toggle('scrolled', window.scrollY > 50); };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  /* 2. Fade sections in as they enter the viewport (skipped for reduced motion) */
  if (!reduce.matches && 'IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add('visible'); io.unobserve(e.target); }
      });
    }, { threshold: 0.1 });
    Array.prototype.forEach.call(document.querySelectorAll('.fade-in'), function (el) {
      var r = el.getBoundingClientRect();
      if (r.top < window.innerHeight) return; /* already on screen: never hide it */
      el.classList.add('animate');
      io.observe(el);
    });
  }

  /* 3. In-page links: move focus to the target so keyboard and screen-reader users land there too.
        Scrolling itself is CSS (scroll-behavior), which already respects reduced motion. */
  document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('a[href^="#"]');
    if (!a) return;
    var id = a.getAttribute('href').slice(1);
    var t = id ? document.getElementById(id) : null;
    if (!t) return;
    if (!t.hasAttribute('tabindex')) t.setAttribute('tabindex', '-1');
    setTimeout(function () { t.focus({ preventScroll: true }); }, 0);
  });

  /* 4. "How my guardrails work": progressive tabs.
        No JS: all four systems are shown stacked, each with its own heading. */
  Array.prototype.forEach.call(document.querySelectorAll('[data-tabs]'), function (root) {
    var panels = Array.prototype.slice.call(root.querySelectorAll('[data-tab-label]'));
    if (panels.length < 2) return;
    var list = document.createElement('div');
    list.setAttribute('role', 'tablist');
    list.className = 'tablist';
    if (root.getAttribute('data-tabs-label')) list.setAttribute('aria-label', root.getAttribute('data-tabs-label'));
    var tabs = panels.map(function (p, i) {
      if (!p.id) p.id = root.id + '-p' + i;
      var t = document.createElement('button');
      t.type = 'button';
      t.setAttribute('role', 'tab');
      t.id = p.id + '-tab';
      t.setAttribute('aria-controls', p.id);
      t.textContent = p.getAttribute('data-tab-label');
      p.setAttribute('role', 'tabpanel');
      p.setAttribute('aria-labelledby', t.id);
      p.setAttribute('tabindex', '0');
      list.appendChild(t);
      return t;
    });
    function select(i, focus) {
      tabs.forEach(function (t, j) {
        var on = i === j;
        t.setAttribute('aria-selected', on ? 'true' : 'false');
        t.tabIndex = on ? 0 : -1;
        panels[j].hidden = !on;
      });
      if (focus) tabs[i].focus();
    }
    list.addEventListener('click', function (e) {
      var i = tabs.indexOf(e.target.closest('[role=tab]'));
      if (i > -1) select(i, false);
    });
    list.addEventListener('keydown', function (e) {
      var i = tabs.indexOf(document.activeElement), n = tabs.length, j = null;
      if (i < 0) return;
      if (e.key === 'ArrowRight' || e.key === 'ArrowDown') j = (i + 1) % n;
      else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') j = (i - 1 + n) % n;
      else if (e.key === 'Home') j = 0;
      else if (e.key === 'End') j = n - 1;
      if (j !== null) { e.preventDefault(); select(j, true); }
    });
    root.insertBefore(list, panels[0]);
    root.classList.add('tabs-on');
    select(0, false);
  });
})();
