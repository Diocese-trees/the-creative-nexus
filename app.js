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

  // Compare resolved paths: `getAttribute('href')` is relative, so the old
  // comparison never matched anything outside the home page.
  const here = normalise(window.location.pathname);

  for (const link of document.querySelectorAll('.menubar__link')) {
    let target;
    try {
      target = normalise(new URL(link.getAttribute('href') || '', window.location.href).pathname);
    } catch (error) {
      continue;
    }
    if (target === here) link.setAttribute('aria-current', 'page');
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
     2b. Section nav — mark the section currently in view (ELITE sub-site)
     --------------------------------------------------------------------- */
  const sectionLinks = [...document.querySelectorAll('.ebar__link[href^="#"]')];

  if (sectionLinks.length && 'IntersectionObserver' in window) {
    const mark = (id) => {
      for (const link of sectionLinks) {
        if (id && link.getAttribute('href') === `#${id}`) link.setAttribute('aria-current', 'true');
        else link.removeAttribute('aria-current');
      }
    };

    // The three brackets sit side by side on wide screens, so more than one
    // section can be in view at once. Only mark a link when exactly one is.
    const visible = new Set();
    const spy = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) visible.add(entry.target.id);
          else visible.delete(entry.target.id);
        }
        mark(visible.size === 1 ? [...visible][0] : null);
      },
      { rootMargin: '-45% 0px -50% 0px', threshold: 0 }
    );

    for (const link of sectionLinks) {
      const section = document.getElementById(link.getAttribute('href').slice(1));
      if (section) spy.observe(section);
    }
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
        "All XI" means the starting eleven — the squad beyond it stays separate.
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
        const visible = filter === 'all' ? line !== 'squad' : line === filter;
        item.hidden = !visible;
        if (visible) shown += 1;
      }
      // A band with nothing visible is noise: hide the whole row, label included.
      for (const row of list.querySelectorAll('.xi__row')) {
        const cards = [...row.querySelectorAll('.player')];
        row.hidden = cards.length > 0 && cards.every((card) => card.hidden);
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

  /* ---------------------------------------------------------------------
     6. Colour theme — light / dark, remembered, OS-aware
     --------------------------------------------------------------------- */
  const THEME_KEY = 'tcn-theme';
  const darkQuery = window.matchMedia('(prefers-color-scheme: dark)');

  const storedTheme = () => {
    try {
      return localStorage.getItem(THEME_KEY);
    } catch (error) {
      return null;
    }
  };

  const paintTheme = (theme) => {
    const dark = theme === 'dark';
    document.documentElement.dataset.theme = dark ? 'dark' : 'light';
    // Both theme-color metas are kept in sync so a manual choice wins over
    // the OS media query.
    for (const meta of document.querySelectorAll('meta[name="theme-color"]')) {
      meta.setAttribute('content', dark ? '#0B1622' : '#13294B');
      meta.removeAttribute('media');
    }
    for (const button of document.querySelectorAll('[data-theme-toggle]')) {
      button.setAttribute('aria-pressed', String(dark));
      button.setAttribute('aria-label', dark ? 'Switch to light mode' : 'Switch to dark mode');
      button.setAttribute('title', dark ? 'Light mode' : 'Dark mode');
    }
  };

  paintTheme(document.documentElement.dataset.theme || (darkQuery.matches ? 'dark' : 'light'));

  for (const button of document.querySelectorAll('[data-theme-toggle]')) {
    button.addEventListener('click', () => {
      const next = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
      paintTheme(next);
      try {
        localStorage.setItem(THEME_KEY, next);
      } catch (error) { /* private mode: the choice lasts for this page only */ }
    });
  }

  darkQuery.addEventListener('change', (event) => {
    if (!storedTheme()) paintTheme(event.matches ? 'dark' : 'light');
  });

  /* ---------------------------------------------------------------------
     7. Back to top
     --------------------------------------------------------------------- */
  const totop = document.querySelector('.totop');
  if (totop) {
    const syncTotop = () => totop.classList.toggle('is-visible', window.scrollY > 700);
    window.addEventListener('scroll', syncTotop, { passive: true });
    syncTotop();
  }

  /* ---------------------------------------------------------------------
     8. Share / copy link — native sheet, clipboard fallback
     --------------------------------------------------------------------- */
  for (const button of document.querySelectorAll('[data-share]')) {
    const status = document.createElement('p');
    status.className = 'sr-only';
    status.setAttribute('role', 'status');
    button.insertAdjacentElement('afterend', status);

    button.addEventListener('click', async () => {
      const payload = {
        title: button.getAttribute('data-share-title') || document.title,
        url: window.location.href
      };
      try {
        if (navigator.share) {
          await navigator.share(payload);
          return;
        }
        await navigator.clipboard.writeText(payload.url);
        status.textContent = 'Link copied to the clipboard.';
      } catch (error) {
        status.textContent = 'Sharing was cancelled.';
      }
    });
  }

  /* ---------------------------------------------------------------------
     9. Contact form — validation, draft autosave, honest delivery
     --------------------------------------------------------------------- */
  const CONTACT = Object.assign(
    { endpoint: '', email: '' },
    window.TCN_CONTACT || {}
  );

  const form = document.querySelector('[data-contact-form]');
  if (form) {
    const statusBox = form.querySelector('.form__status');
    const topic = form.elements.topic;
    const draftKey = 'tcn-draft-contact';
    const fields = ['name', 'email', 'organisation', 'topic', 'message'];
    const submitButton = form.querySelector('[type="submit"]');
    if (submitButton) submitButton.textContent = CONTACT.endpoint ? 'Send message' : 'Prepare message';

    const params = new URLSearchParams(window.location.search);
    if (topic && params.get('topic') && !topic.value) {
      const wanted = params.get('topic');
      if ([...topic.options].some((option) => option.value === wanted)) topic.value = wanted;
    }

    const setError = (name, message) => {
      const field = form.elements[name];
      const box = form.querySelector(`[data-error-for="${name}"]`);
      if (!field) return;
      if (message) {
        field.setAttribute('aria-invalid', 'true');
        if (box) {
          box.textContent = message;
          box.hidden = false;
        }
      } else {
        field.removeAttribute('aria-invalid');
        if (box) {
          box.textContent = '';
          box.hidden = true;
        }
      }
    };

    const validate = () => {
      const errors = [];
      const name = form.elements.name;
      const email = form.elements.email;
      const message = form.elements.message;
      const consent = form.elements.consent;

      if (!name.value.trim() || name.value.trim().length < 2) {
        setError('name', 'Please give the name we should reply to.');
        errors.push(name);
      } else setError('name');

      if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email.value.trim())) {
        setError('email', 'Please use an address we can reply to.');
        errors.push(email);
      } else setError('email');

      if (!topic.value) {
        setError('topic', 'Choose the closest topic.');
        errors.push(topic);
      } else setError('topic');

      if (message.value.trim().length < 20) {
        setError('message', 'A little more detail helps — 20 characters or more.');
        errors.push(message);
      } else setError('message');

      if (!consent.checked) {
        setError('consent', 'Tick the box so we know we may reply.');
        errors.push(consent);
      } else setError('consent');

      if (errors.length) {
        errors[0].focus();
        if (statusBox) statusBox.textContent = 'Please check the highlighted fields.';
        return false;
      }
      return true;
    };

    // Clear an error as soon as the field is corrected.
    for (const name of ['name', 'email', 'topic', 'message', 'consent']) {
      const field = form.elements[name];
      if (!field) continue;
      const eventName = field.type === 'checkbox' || field.tagName === 'SELECT' ? 'change' : 'input';
      field.addEventListener(eventName, () => {
        if (field.getAttribute('aria-invalid') === 'true') setError(name);
      });
    }

    // Drafts: keep the words, not the consent. Cleared on send or on request.
    const draftBar = document.querySelector('[data-draft-bar]');
    const saveDraft = () => {
      const draft = {};
      for (const name of fields) {
        if (form.elements[name]) draft[name] = form.elements[name].value;
      }
      try {
        if (draft.message || draft.name || draft.email) {
          localStorage.setItem(draftKey, JSON.stringify(draft));
        }
      } catch (error) { /* storage unavailable */ }
    };

    let saveTimer = null;
    const scheduleSave = () => {
      clearTimeout(saveTimer);
      saveTimer = setTimeout(saveDraft, 500);
    };

    let restored = null;
    try {
      restored = JSON.parse(localStorage.getItem(draftKey) || 'null');
    } catch (error) {
      restored = null;
    }

    if (restored && draftBar) {
      draftBar.hidden = false;
      draftBar.querySelector('[data-draft-keep]').addEventListener('click', () => {
        for (const name of fields) {
          if (restored[name] != null && form.elements[name]) form.elements[name].value = restored[name];
        }
        draftBar.hidden = true;
        form.elements.name.focus();
      });
      draftBar.querySelector('[data-draft-discard]').addEventListener('click', () => {
        try {
          localStorage.removeItem(draftKey);
        } catch (error) { /* ignore */ }
        draftBar.hidden = true;
      });
    }

    form.addEventListener('input', scheduleSave);

    const compose = (data) => [
      `Name: ${data.get('name')}`,
      `Email: ${data.get('email')}`,
      data.get('organisation') ? `Organisation: ${data.get('organisation')}` : null,
      `Topic: ${data.get('topic')}`,
      '',
      String(data.get('message'))
    ].filter((line) => line !== null).join('\n');

    const showHandoff = (text) => {
      if (!statusBox) return;
      statusBox.replaceChildren();
      const title = document.createElement('h3');
      title.textContent = 'Your message is ready to paste';
      const copy = document.createElement('p');
      copy.textContent = 'Nothing has been sent yet — this site has no server behind it. Your message was copied to the clipboard: send it by email, or paste it into a direct message.';
      const area = document.createElement('textarea');
      area.value = text;
      area.readOnly = true;
      area.rows = 7;
      area.setAttribute('aria-label', 'Your message, ready to copy');
      area.style.cssText = 'width:100%;margin-top:10px;font:inherit;font-size:.85rem;padding:10px;border:1px solid var(--rule);border-radius:6px;background:var(--white);color:var(--charcoal);';
      const row = document.createElement('p');
      row.style.cssText = 'display:flex;flex-wrap:wrap;gap:10px;margin-top:12px;';
      const insta = document.createElement('a');
      insta.className = 'btn btn--gold';
      insta.href = 'https://www.instagram.com/tcncreativenexus/';
      insta.target = '_blank';
      insta.rel = 'noopener noreferrer';
      insta.textContent = 'Open Instagram';
      const linkedin = document.createElement('a');
      linkedin.className = 'btn';
      linkedin.href = 'https://www.linkedin.com/showcase/tcnthecreativenexus/';
      linkedin.target = '_blank';
      linkedin.rel = 'noopener noreferrer';
      linkedin.textContent = 'Open LinkedIn';
      const mail = document.createElement('a');
      mail.className = 'btn';
      mail.href = `mailto:${CONTACT.email || ''}?subject=${encodeURIComponent('Website enquiry — ' + (form.elements.topic.value || 'general'))}&body=${encodeURIComponent(text)}`;
      mail.textContent = 'Email instead';
      mail.hidden = !CONTACT.email;
      row.append(insta, linkedin, mail);
      statusBox.append(title, copy, area, row);
      statusBox.tabIndex = -1;
      statusBox.focus();
    };

    form.addEventListener('submit', async (event) => {
      event.preventDefault();

      if (form.elements._gotcha && form.elements._gotcha.value) return;
      if (!validate()) return;

      const data = new FormData(form);
      const text = compose(data);
      if (submitButton) submitButton.disabled = true;

      if (CONTACT.endpoint) {
        try {
          const response = await fetch(CONTACT.endpoint, {
            method: 'POST',
            body: data,
            headers: { Accept: 'application/json' }
          });
          if (!response.ok) throw new Error('Request failed');
          form.reset();
          try {
            localStorage.removeItem(draftKey);
          } catch (error) { /* ignore */ }
          if (statusBox) statusBox.textContent = 'Message sent. We reply from the account you wrote from.';
        } catch (error) {
          if (statusBox) statusBox.textContent = 'The message could not be sent. Nothing was lost — copy it and DM us instead.';
          showHandoff(text);
        }
      } else {
        try {
          await navigator.clipboard.writeText(text);
        } catch (error) { /* clipboard blocked: the textarea still holds the text */ }
        showHandoff(text);
      }

      if (submitButton) submitButton.disabled = false;
    });
  }
})();