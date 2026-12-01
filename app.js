/* ==========================================================================
   THE CREATIVE NEXUS · SHARED SITE SCRIPT (2026)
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
     2. Mobile menu · Escape closes, outside click closes, focus returns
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
     2b. Section nav · mark the section currently in view (ELITE sub-site)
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

    const select = (tab, syncHash = false) => {
      for (const item of tabs) {
        const selected = item === tab;
        item.setAttribute('aria-selected', String(selected));
        item.tabIndex = selected ? 0 : -1;
        const panel = document.getElementById(item.getAttribute('aria-controls'));
        if (panel) panel.hidden = !selected;
      }
      // Deep links: governance/#page-4 opens page 4 and cites cleanly.
      const panel = document.getElementById(tab.getAttribute('aria-controls'));
      if (syncHash && panel && panel.id) {
        history.replaceState(null, '', '#' + panel.id);
      }
    };

    const fromHash = () => {
      const id = window.location.hash.slice(1);
      return id ? tabs.find((tab) => tab.getAttribute('aria-controls') === id) || null : null;
    };

    window.addEventListener('hashchange', () => {
      const wanted = fromHash();
      if (wanted) select(wanted);
    });

    for (const tab of tabs) {
      tab.addEventListener('click', () => select(tab, true));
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

    const initial = fromHash() || tabs.find((tab) => tab.getAttribute('aria-selected') === 'true') || tabs[0];
    if (initial) select(initial);
  }

  /* ---------------------------------------------------------------------
     4. Filter chips: [data-filter-group] buttons filtering [data-line] items
        "All XI" means the starting eleven; the squad beyond it stays separate.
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
     6. Colour theme · light / dark, remembered, OS-aware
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
     8. Share / copy link · native sheet, clipboard fallback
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
     9. Copy text · [data-copy] buttons, with a real fallback
     --------------------------------------------------------------------- */
  for (const button of document.querySelectorAll('[data-copy]')) {
    const status = document.createElement('p');
    status.className = 'sr-only';
    status.setAttribute('role', 'status');
    button.insertAdjacentElement('afterend', status);
    const original = button.textContent;

    button.addEventListener('click', async () => {
      const text = button.getAttribute('data-copy') || '';
      let copied = false;
      try {
        await navigator.clipboard.writeText(text);
        copied = true;
      } catch (error) {
        // Older browsers, or a page served over plain http: select the text.
        const scratch = document.createElement('textarea');
        scratch.value = text;
        scratch.setAttribute('readonly', '');
        scratch.style.position = 'fixed';
        scratch.style.opacity = '0';
        document.body.appendChild(scratch);
        scratch.select();
        try { copied = document.execCommand('copy'); } catch (err) { copied = false; }
        scratch.remove();
      }
      const label = button.getAttribute('data-copy-label') || 'Copy';
      button.textContent = copied ? 'Copied' : 'Select it above';
      status.textContent = copied
        ? (label + ': copied to the clipboard.')
        : 'Copying was blocked. Select the text and copy it by hand.';
      button.toggleAttribute('data-copied', copied);
      setTimeout(() => {
        button.textContent = original;
        button.removeAttribute('data-copied');
      }, 1800);
    });
  }

  /* ---------------------------------------------------------------------
     10. Site search · a dialog over assets/search-index.json
         Opens with the header button, "/" or Ctrl/Cmd+K.
     --------------------------------------------------------------------- */
  (() => {
    if (!window.fetch) return;
    const host = document.querySelector('.menubar__inner') || document.querySelector('.ebar__inner');

    const script = document.querySelector('script[src$="app.js"]');
    const root = script ? script.src.replace(/app\.js(\?.*)?$/, '') : './';

    if (host) {
      const trigger = document.createElement('button');
      trigger.type = 'button';
      trigger.className = 'themetoggle searchtoggle';
      trigger.setAttribute('aria-label', 'Search the site');
      trigger.setAttribute('data-search-open', '');
      trigger.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false" class="themetoggle__icon"><circle cx="11" cy="11" r="6.2" fill="none" stroke="currentColor" stroke-width="1.6"/><path d="M15.6 15.6 21 21" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg>';
      const theme = host.querySelector('.themetoggle');
      if (theme) theme.before(trigger);
      else host.appendChild(trigger);
    }

    const dialog = document.createElement('dialog');
    dialog.className = 'search';
    dialog.setAttribute('aria-label', 'Search the Creative Nexus');
    dialog.innerHTML =
      '<form class="search__form" method="dialog">' +
        '<label class="sr-only" for="search-input">Search pages and sections</label>' +
        '<input class="search__input" id="search-input" type="search" autocomplete="off" ' +
          'placeholder="Search pages and sections" aria-describedby="search-status" />' +
        '<button class="search__close" value="close" aria-label="Close search">Close</button>' +
      '</form>' +
      '<p class="search__status" id="search-status" role="status" aria-live="polite"></p>' +
      '<ul class="search__results"></ul>';
    document.body.appendChild(dialog);

    const input = dialog.querySelector('.search__input');
    const status = dialog.querySelector('.search__status');
    const list = dialog.querySelector('.search__results');
    let index = null;
    let loading = null;

    const START = [
      { f: 'index.html', t: 'Home', k: 'Start' },
      { f: 'value.html', t: 'Value', k: 'Start' },
      { f: 'governance/index.html', t: 'Governance charter', k: 'Start' },
      { f: 'contact.html', t: 'Contact', k: 'Start' }
    ];

    const load = () => {
      if (index) return Promise.resolve(index);
      if (!loading) {
        loading = fetch(root + 'assets/search-index.json')
          .then((res) => (res.ok ? res.json() : Promise.reject(new Error('index'))))
          .then((data) => { index = data.entries || []; return index; })
          .catch(() => { index = []; return index; });
      }
      return loading;
    };

    const render = (rows, query) => {
      list.textContent = '';
      for (const row of rows) {
        const item = document.createElement('li');
        const link = document.createElement('a');
        link.href = root + row.f + (row.i ? '#' + row.i : '');
        link.className = 'search__hit';
        const title = document.createElement('span');
        title.className = 'search__hit-title';
        title.textContent = row.t;
        const page = document.createElement('span');
        page.className = 'search__hit-page';
        page.textContent = row.h === 0 ? row.k : row.k;
        link.append(title, page);
        item.appendChild(link);
        list.appendChild(item);
      }
      if (!query) {
        status.textContent = 'Start here. Type a word to search every page.';
      } else {
        status.textContent = rows.length
          ? rows.length + (rows.length === 1 ? ' result for ' : ' results for ') + '\u201c' + query + '\u201d'
          : 'Nothing matched \u201c' + query + '\u201d. Try a section name, like Governance, Partners or Contact.';
      }
    };

    const search = (raw) => {
      const query = raw.trim().toLowerCase();
      if (!query) { render(START, ''); return; }
      const terms = query.split(/\s+/).filter(Boolean);
      const scored = [];
      for (const row of index || []) {
        const hay = (row.t + ' ' + row.k).toLowerCase();
        if (!terms.every((term) => hay.includes(term))) continue;
        let score = row.h === 0 ? 3 : row.h === 2 ? 2 : 1;
        if (row.t.toLowerCase().startsWith(terms[0])) score += 3;
        for (const term of terms) if (row.t.toLowerCase().includes(term)) score += 2;
        scored.push({ row, score });
      }
      scored.sort((a, b) => b.score - a.score);
      render(scored.slice(0, 12).map((s) => s.row), query);
    };

    let timer = 0;
    input.addEventListener('input', () => {
      clearTimeout(timer);
      timer = setTimeout(() => search(input.value), 70);
    });

    input.addEventListener('keydown', (event) => {
      // A search input swallows Escape to clear itself; close the dialog instead
      // once there is nothing left to clear.
      if (event.key === 'Escape') {
        if (input.value) {
          input.value = '';
          search('');
          event.preventDefault();
        }
        return;
      }
      if (event.key === 'ArrowDown') {
        event.preventDefault();
        const first = list.querySelector('a');
        if (first) first.focus();
      }
    });

    list.addEventListener('keydown', (event) => {
      const links = [...list.querySelectorAll('a')];
      const at = links.indexOf(document.activeElement);
      if (event.key === 'ArrowDown') {
        event.preventDefault();
        (links[at + 1] || links[0]).focus();
      } else if (event.key === 'ArrowUp') {
        event.preventDefault();
        if (at <= 0) input.focus();
        else links[at - 1].focus();
      }
    });

    const open = async () => {
      if (dialog.open) return;
      dialog.showModal();
      await load();
      input.value = '';
      search('');
      input.focus();
    };

    for (const opener of document.querySelectorAll('[data-search-open]')) {
      opener.addEventListener('click', open);
    }
    dialog.addEventListener('click', (event) => {
      if (event.target === dialog) dialog.close();
    });

    document.addEventListener('keydown', (event) => {
      const typing = /^(INPUT|TEXTAREA|SELECT)$/.test(document.activeElement.tagName) ||
        document.activeElement.isContentEditable;
      if (dialog.open) return;
      if (event.key === '/' && !typing) {
        event.preventDefault();
        open();
      } else if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault();
        open();
      }
    });
  })();

  /* ---------------------------------------------------------------------
     11. Contact form · topic cards, validation, draft, honest handoff
     --------------------------------------------------------------------- */
  const CONTACT = Object.assign(
    { endpoint: '', email: '' },
    window.TCN_CONTACT || {}
  );

  const form = document.querySelector('[data-contact-form]');
  if (form) {
    const statusBox = form.querySelector('.form__status');
    const draftKey = 'tcn-draft-contact';
    const submitButton = form.querySelector('[type="submit"]');
    const message = form.elements.message;
    const counter = form.querySelector('[data-count-for="message"]');
    const topicGroup = form.querySelector('[data-field-group="topic"]');
    const topicRadios = topicGroup ? [...topicGroup.querySelectorAll('input[name="topic"]')] : [];

    const topicValue = () => (form.elements.topic ? form.elements.topic.value : '');
    const topicLabel = () => {
      const checked = topicRadios.find((radio) => radio.checked);
      const card = checked && checked.closest('.topicopt');
      const text = card && card.querySelector('.topicopt__label');
      return text ? text.textContent.trim() : '';
    };
    const setTopic = (value) => {
      for (const radio of topicRadios) radio.checked = radio.value === value;
    };

    if (submitButton) submitButton.textContent = CONTACT.endpoint ? 'Send message' : 'Prepare message';

    // Deep links: contact.html?topic=press preselects that card.
    const params = new URLSearchParams(window.location.search);
    const wanted = params.get('topic');
    if (wanted && topicRadios.some((radio) => radio.value === wanted)) setTopic(wanted);

    // Field lookup that understands the radio group.
    const fieldFor = (name) => (name === 'topic' ? topicGroup : form.elements[name]);

    const setError = (name, text) => {
      const field = fieldFor(name);
      const box = form.querySelector(`[data-error-for="${name}"]`);
      if (!field) return;
      if (text) {
        field.setAttribute('aria-invalid', 'true');
        if (box) {
          box.textContent = text;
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

      if (!topicValue()) {
        setError('topic', 'Choose the closest card.');
        if (topicRadios[0]) errors.push(topicRadios[0]);
      } else setError('topic');

      if (message.value.trim().length < 20) {
        setError('message', 'A little more detail helps. 20 characters or more.');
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
    const watched = [
      ['name', form.elements.name, 'input'],
      ['email', form.elements.email, 'input'],
      ['message', message, 'input'],
      ['consent', form.elements.consent, 'change']
    ];
    for (const [name, field, eventName] of watched) {
      if (!field) continue;
      field.addEventListener(eventName, () => {
        if (field.getAttribute('aria-invalid') === 'true') setError(name);
      });
    }
    if (topicGroup) {
      topicGroup.addEventListener('change', () => {
        if (topicGroup.getAttribute('aria-invalid') === 'true') setError('topic');
      });
    }

    // Live character count on the message.
    if (counter && message) {
      const paintCount = () => {
        const n = message.value.trim().length;
        counter.textContent = `${n} ${n === 1 ? 'character' : 'characters'}`;
        counter.classList.toggle('is-ok', n >= 20);
      };
      message.addEventListener('input', paintCount);
      paintCount();
    }

    // A short prompt under each topic, so the box is never just blank.
    const PROMPTS = {
      join: 'Who you are, what you make, and which room you want to join.',
      elite: 'Your strongest work, and why the top tier fits.',
      members: 'The portrait you have in mind, and the credit line.',
      partner: 'What you bring, and what a partnership would look like.',
      host: 'The event, the date, and what you can host or sponsor.',
      impact: 'The school or community, and the change you want to make.',
      press: 'The outlet, the angle, and your deadline.',
      governance: 'The clause or decision you want to raise.',
      other: 'Whatever it is. Start anywhere.'
    };
    const paintPrompt = () => {
      if (!message) return;
      message.placeholder = PROMPTS[topicValue()] || 'Who you are, what you make, and what you need.';
    };
    if (topicGroup) topicGroup.addEventListener('change', paintPrompt);
    paintPrompt();

    // Drafts: keep the words, not the consent. Cleared on request.
    const draftBar = document.querySelector('[data-draft-bar]');
    const draftFields = ['name', 'email', 'organisation', 'message'];
    const saveDraft = () => {
      const draft = { topic: topicValue() };
      for (const name of draftFields) {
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
        for (const name of draftFields) {
          if (restored[name] != null && form.elements[name]) form.elements[name].value = restored[name];
        }
        if (restored.topic) {
          setTopic(restored.topic);
          paintPrompt();
        }
        if (message) message.dispatchEvent(new Event('input'));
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
      `Topic: ${topicLabel() || data.get('topic')}`,
      '',
      String(data.get('message'))
    ].filter((line) => line !== null).join('\n');

    const showHandoff = (text) => {
      if (!statusBox) return;
      statusBox.replaceChildren();
      const title = document.createElement('h3');
      title.textContent = 'Your message is ready to paste';
      const copy = document.createElement('p');
      copy.textContent = 'Nothing has been sent yet. This site has no server behind it. Your message was copied to the clipboard: send it by email, or paste it into a direct message.';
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
      mail.href = `mailto:${CONTACT.email || ''}?subject=${encodeURIComponent('Website enquiry: ' + (topicLabel() || 'general'))}&body=${encodeURIComponent(text)}`;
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
          if (statusBox) statusBox.textContent = 'The message could not be sent. Nothing was lost. Copy it and DM us instead.';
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