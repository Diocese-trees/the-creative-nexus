/* ==========================================================================
   THE CREATIVE NEXUS — SHARED SITE SCRIPT (2026)
   Vanilla ES2020, no dependencies, no build step. Progressive enhancement only:
   the site is fully readable and navigable with this file removed.
   ========================================================================== */

(() => {
  'use strict';

  document.documentElement.classList.add('js');

  /* ---------------------------------------------------------------------
     1. Mark the current page in the menu bar
     --------------------------------------------------------------------- */
  const normalise = (value) =>
    value
      .replace(/\/index\.html$/, '/')
      .replace(/\.html$/, '')
      .replace(/\/+$/, '') || '/';

  const here = normalise(window.location.pathname);

  for (const link of document.querySelectorAll('.menubar__link')) {
    const target = normalise(link.getAttribute('href') || '');
    const isHome = here === '/' || here.endsWith('/the-creative-nexus');
    if (target === here || (isHome && target === '')) {
      link.setAttribute('aria-current', 'page');
    }
  }

  /* ---------------------------------------------------------------------
     2. Mobile menu — Escape closes, outside click closes, focus returns
     --------------------------------------------------------------------- */
  const toggle = document.querySelector('.menubar__toggle');
  const nav = document.getElementById('site-nav');

  if (toggle && nav) {
    const setOpen = (open) => {
      nav.classList.toggle('is-open', open);
      toggle.setAttribute('aria-expanded', String(open));
    };

    toggle.addEventListener('click', () => {
      setOpen(toggle.getAttribute('aria-expanded') !== 'true');
    });

    nav.addEventListener('click', (event) => {
      if (event.target.closest('a')) setOpen(false);
    });

    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && toggle.getAttribute('aria-expanded') === 'true') {
        setOpen(false);
        toggle.focus();
      }
    });

    document.addEventListener('click', (event) => {
      if (!nav.classList.contains('is-open')) return;
      if (!nav.contains(event.target) && !toggle.contains(event.target)) setOpen(false);
    });
  }

  /* ---------------------------------------------------------------------
     3. Tab groups: [data-tabs] > [role="tab"] + [role="tabpanel"]
     --------------------------------------------------------------------- */
  for (const group of document.querySelectorAll('[data-tabs]')) {
    const tabs = [...group.querySelectorAll('[role="tab"]')];

    const select = (tab) => {
      for (const item of tabs) {
        const selected = item === tab;
        item.setAttribute('aria-selected', String(selected));
        item.tabIndex = selected ? 0 : -1;
        const panel = document.getElementById(item.getAttribute('aria-controls'));
        if (panel) panel.hidden = !selected;
      }
    };

    for (const tab of tabs) {
      tab.addEventListener('click', () => select(tab));
      tab.addEventListener('keydown', (event) => {
        const index = tabs.indexOf(tab);
        let next = null;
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
    }

    const initial = tabs.find((tab) => tab.getAttribute('aria-selected') === 'true') || tabs[0];
    if (initial) select(initial);
  }

  /* ---------------------------------------------------------------------
     4. Filter chips: [data-filter-group] buttons filtering [data-line] items
        "All XI" means the starting eleven — the bench stays separate.
     --------------------------------------------------------------------- */
  const motions = window.matchMedia('(prefers-reduced-motion: no-preference)');

  for (const group of document.querySelectorAll('[data-filter-group]')) {
    const buttons = [...group.querySelectorAll('[data-filter]')];
    const list = document.querySelector(group.getAttribute('data-filter-group'));
    if (!list) continue;

    const items = [...list.querySelectorAll('[data-line]')];

    // A polite live region tells screen readers what the filter did.
    const status = document.createElement('p');
    status.className = 'sr-only';
    status.setAttribute('aria-live', 'polite');
    group.appendChild(status);

    const apply = (filter, announce = false) => {
      let shown = 0;
      for (const item of items) {
        const line = item.getAttribute('data-line');
        const visible = filter === 'all' ? line !== 'bench' : line === filter;
        item.hidden = !visible;
        if (visible) shown += 1;
      }
      if (announce) status.textContent = `Showing ${shown} of ${items.length} positions.`;
    };

    for (const button of buttons) {
      button.addEventListener('click', () => {
        for (const other of buttons) {
          other.setAttribute('aria-pressed', String(other === button));
        }
        const filter = button.getAttribute('data-filter');
        apply(filter, true);
        if (motions.matches) button.scrollIntoView({ block: 'nearest' });
      });
    }

    const initial = buttons.find((b) => b.getAttribute('aria-pressed') === 'true') || buttons[0];
    if (initial) apply(initial.getAttribute('data-filter'));
  }

  /* ---------------------------------------------------------------------
     5. Footer year
     --------------------------------------------------------------------- */
  for (const el of document.querySelectorAll('[data-year]')) {
    el.textContent = String(new Date().getFullYear());
  }
})();