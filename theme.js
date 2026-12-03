// Theme: dark by default; a visitor's choice is remembered in this browser.
// Loaded in <head> (not deferred) so the page never flashes the wrong theme.
(function () {
  'use strict';
  var root = document.documentElement, KEY = 'theme';
  function saved() { try { return localStorage.getItem(KEY); } catch (e) { return null; } }
  function apply(t) {
    if (t === 'light') root.setAttribute('data-theme', 'light'); else root.removeAttribute('data-theme');
    var m = document.querySelector('meta[name="theme-color"]');
    if (m) m.setAttribute('content', t === 'light' ? '#F7F9FB' : '#0D1B2A');
    var b = document.getElementById('theme-toggle');
    if (b) {
      b.textContent = t === 'light' ? '\u263E' : '\u2600';
      b.setAttribute('aria-label', t === 'light' ? 'Switch to dark theme' : 'Switch to light theme');
    }
  }
  var theme = saved() === 'light' ? 'light' : 'dark';
  apply(theme);
  document.addEventListener('DOMContentLoaded', function () {
    apply(theme);
    var b = document.getElementById('theme-toggle');
    if (!b) return;
    b.addEventListener('click', function () {
      theme = theme === 'light' ? 'dark' : 'light';
      try { localStorage.setItem(KEY, theme); } catch (e) {}
      apply(theme);
    });
  });
})();
