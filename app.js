/* ==========================================================================
   THE CREATIVE NEXUS — SHARED SITE SCRIPT
   Vanilla ES6, no dependencies. Progressive enhancement only.
   ========================================================================== */

(function () {
  'use strict';

  /* ---------------------------------------------------------------------
     1. Highlight the current page in the menu bar
     --------------------------------------------------------------------- */
  var path = window.location.pathname.replace(/\/index\.html$/, '/').replace(/\.html$/, '');
  if (path === '' ) path = '/';
  if (path.length > 1 && path.charAt(path.length - 1) === '/') path = path.slice(0, -1);

  document.querySelectorAll('.menubar__link').forEach(function (link) {
    var target = link.getAttribute('href') || '';
    var normalised = target.replace(/\/index\.html$/, '/').replace(/\.html$/, '');
    if (normalised.length > 1 && normalised.charAt(normalised.length - 1) === '/') {
      normalised = normalised.slice(0, -1);
    }
    if (normalised === path || (path === '/' && (normalised === '' || normalised === 'index' || normalised === '/'))) {
      link.setAttribute('aria-current', 'page');
    }
  });

  /* ---------------------------------------------------------------------
     2. Mobile menu
     --------------------------------------------------------------------- */
  var toggle = document.querySelector('.menubar__toggle');
  var nav = document.getElementById('site-nav');
  if (toggle && nav) {
    toggle.addEventListener('click', function () {
      var open = nav.classList.toggle('is-open');
      toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
    nav.addEventListener('click', function (event) {
      if (event.target.closest('a')) {
        nav.classList.remove('is-open');
        toggle.setAttribute('aria-expanded', 'false');
      }
    });
  }

  /* ---------------------------------------------------------------------
     3. Generic tab groups: [data-tabs] > [role="tab"] + [role="tabpanel"]
     Used by membership tiers and the compliance drawer.
     --------------------------------------------------------------------- */
  document.querySelectorAll('[data-tabs]').forEach(function (group) {
    var tabs = Array.prototype.slice.call(group.querySelectorAll('[role="tab"]'));

    function select(tab) {
      tabs.forEach(function (t) {
        var selected = t === tab;
        t.setAttribute('aria-selected', selected ? 'true' : 'false');
        t.setAttribute('tabindex', selected ? '0' : '-1');
        var panel = document.getElementById(t.getAttribute('aria-controls'));
        if (panel) panel.hidden = !selected;
      });
    }

    tabs.forEach(function (tab) {
      tab.addEventListener('click', function () { select(tab); });
      tab.addEventListener('keydown', function (event) {
        var index = tabs.indexOf(tab);
        var next = null;
        if (event.key === 'ArrowRight') next = tabs[(index + 1) % tabs.length];
        if (event.key === 'ArrowLeft') next = tabs[(index - 1 + tabs.length) % tabs.length];
        if (event.key === 'Home') next = tabs[0];
        if (event.key === 'End') next = tabs[tabs.length - 1];
        if (next) {
          event.preventDefault();
          next.focus();
          select(next);
        }
      });
    });

    var initial = tabs.filter(function (t) { return t.getAttribute('aria-selected') === 'true'; })[0] || tabs[0];
    if (initial) select(initial);
  });

  /* ---------------------------------------------------------------------
     4. Filter chips: [data-filter-group] with buttons[data-filter]
        filtering [data-filter-target] children by data-line.
     --------------------------------------------------------------------- */
  document.querySelectorAll('[data-filter-group]').forEach(function (group) {
    var buttons = Array.prototype.slice.call(group.querySelectorAll('[data-filter]'));
    var list = document.querySelector(group.getAttribute('data-filter-group'));
    if (!list) return;
    var items = Array.prototype.slice.call(list.querySelectorAll('[data-line]'));

    function apply(filter) {
      items.forEach(function (item) {
        var line = item.getAttribute('data-line');
        /* "All XI" means the starting eleven, not the bench. */
        var show = filter === 'all' ? line !== 'bench' : line === filter;
        item.hidden = !show;
      });
    }

    buttons.forEach(function (button) {
      button.addEventListener('click', function () {
        var filter = button.getAttribute('data-filter');
        buttons.forEach(function (b) {
          b.setAttribute('aria-pressed', b === button ? 'true' : 'false');
        });
        apply(filter);
      });
    });

    var initial = buttons.filter(function (b) {
      return b.getAttribute('aria-pressed') === 'true';
    })[0] || buttons[0];
    if (initial) apply(initial.getAttribute('data-filter'));
  });

  /* ---------------------------------------------------------------------
     5. Footer year
     --------------------------------------------------------------------- */
  document.querySelectorAll('[data-year]').forEach(function (el) {
    el.textContent = String(new Date().getFullYear());
  });
})();