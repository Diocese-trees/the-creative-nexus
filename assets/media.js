/* Media system
   - fills [data-media-slot] placeholders from assets/media-manifest.json
   - builds sliders for [data-slider] from published items
   - filters the gallery grid

   Nothing here creates a network request beyond the local manifest.
   A slot with no published entry keeps its placeholder, so the page is
   honest before the photography exists. */

(() => {
  'use strict';

  const MANIFEST = 'assets/media-manifest.json';

  const load = async () => {
    try {
      const res = await fetch(MANIFEST, { cache: 'no-cache' });
      if (!res.ok) return { items: {} };
      const data = await res.json();
      return { items: data.items || {} };
    } catch (error) {
      return { items: {} };
    }
  };

  const isPublished = (entry) => Boolean(
    entry && entry.status === 'published' && entry.src
  );

  const buildMedia = (entry, { lazy = true } = {}) => {
    const node = document.createElement(entry.type === 'video' ? 'video' : 'img');

    node.src = entry.src;

    if (node.tagName === 'VIDEO') {
      node.controls = true;
      node.playsInline = true;
      node.preload = 'metadata';
      if (entry.poster) node.poster = entry.poster;
      if (entry.alt) node.setAttribute('aria-label', entry.alt);
    } else {
      node.alt = entry.alt || '';
      node.loading = lazy ? 'lazy' : 'eager';
      node.decoding = 'async';
    }

    return node;
  };

  const fillSlot = (slot, entry) => {
    slot.classList.add('has-media');
    const media = buildMedia(entry, { lazy: true });
    const art = slot.querySelector('.imgslot__art');

    if (art) art.replaceWith(media);
    else slot.prepend(media);

    /* A plate carries role="img" and a description of the empty frame.
       Once a real file is inside, the file speaks for itself. */
    if (slot.getAttribute('role') === 'img') {
      slot.removeAttribute('role');
      slot.removeAttribute('aria-label');
    }

    const fig = slot.querySelector('figcaption');
    if (fig && entry.caption) {
      const spans = fig.querySelectorAll('span');
      if (spans[0]) spans[0].textContent = entry.caption;
      if (spans[1]) spans[1].textContent = entry.date || '';
    }
  };

  const hydrateSlots = (items) => {
    for (const slot of document.querySelectorAll('[data-media-slot]')) {
      const entry = items[slot.dataset.mediaSlot];
      if (isPublished(entry)) fillSlot(slot, entry);
    }
  };

  const hydrateFigures = (items) => {
    for (const fig of document.querySelectorAll('[data-media-figure]')) {
      const entry = items[fig.dataset.mediaFigure];
      if (!isPublished(entry)) continue;
      const holder = fig.querySelector('.imgslot');
      if (holder) fillSlot(holder, entry);
      const cap = fig.querySelector('.mfig__cap');
      if (cap && entry.caption) cap.textContent = entry.caption;
    }
  };

  /* ---------------------------------------------------------------- slider */

  const initSlider = (root) => {
    const track = root.querySelector('.mslider__track');
    if (!track) return;

    const slides = [...track.children];
    if (!slides.length) return;

    const prev = root.querySelector('[data-slider-prev]');
    const next = root.querySelector('[data-slider-next]');
    const count = root.querySelector('[data-slider-count]');
    const dots = root.querySelector('.mslider__dots');
    let index = 0;

    const paint = () => {
      if (count) count.textContent = `${String(index + 1).padStart(2, '0')} / ${String(slides.length).padStart(2, '0')}`;
      if (prev) prev.disabled = index === 0;
      if (next) next.disabled = index === slides.length - 1;
      if (dots) {
        [...dots.children].forEach((dot, i) => {
          dot.setAttribute('aria-current', i === index ? 'true' : 'false');
        });
      }
      for (const slide of slides) {
        const video = slide.querySelector('video');
        if (video && slide !== slides[index]) video.pause();
      }
    };

    const go = (i) => {
      index = Math.max(0, Math.min(slides.length - 1, i));
      track.scrollTo({ left: slides[index].offsetLeft - track.offsetLeft, behavior: 'smooth' });
      paint();
    };

    if (dots) {
      slides.forEach((_, i) => {
        const dot = document.createElement('button');
        dot.type = 'button';
        dot.className = 'mslider__dot';
        dot.setAttribute('aria-label', `Go to item ${i + 1}`);
        dot.addEventListener('click', () => go(i));
        dots.appendChild(dot);
      });
    }

    prev?.addEventListener('click', () => go(index - 1));
    next?.addEventListener('click', () => go(index + 1));

    track.addEventListener('keydown', (event) => {
      if (event.key === 'ArrowRight') { event.preventDefault(); go(index + 1); }
      if (event.key === 'ArrowLeft') { event.preventDefault(); go(index - 1); }
    });

    let frame = 0;
    track.addEventListener('scroll', () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const mid = track.scrollLeft + track.clientWidth / 2;
        const nearest = slides.reduce((best, slide, i) => {
          const centre = slide.offsetLeft - track.offsetLeft + slide.clientWidth / 2;
          return Math.abs(centre - mid) < Math.abs(best.distance - mid) ? { i, distance: centre } : best;
        }, { i: 0, distance: Infinity });
        if (nearest.i !== index) { index = nearest.i; paint(); }
      });
    }, { passive: true });

    paint();
  };

  const buildSlides = (root, items) => {
    const ids = (root.dataset.slider || '').split(',').map((s) => s.trim()).filter(Boolean);
    const track = root.querySelector('.mslider__track');
    if (!track) return;

    let built = 0;

    for (const id of ids) {
      const entry = items[id];
      if (!isPublished(entry)) continue;
      const slide = document.createElement('figure');
      slide.className = 'mslider__slide';
      const media = buildMedia(entry, { lazy: false });
      slide.appendChild(media);
      if (entry.caption) {
        const cap = document.createElement('figcaption');
        cap.className = 'mslider__cap';
        const label = document.createElement('span');
        label.textContent = entry.caption;
        const meta = document.createElement('b');
        meta.textContent = entry.date || '';
        cap.append(label, meta);
        slide.appendChild(cap);
      }
      track.appendChild(slide);
      built += 1;
    }

    /* The static slide is the "awaiting media" state. Remove it once real
       items exist, so the slider never opens on an empty frame. */
    if (built) {
      for (const stub of track.querySelectorAll('[data-placeholder-slide]')) stub.remove();
    }
  };

  /* --------------------------------------------------------------- filters */

  const initFilters = (items) => {
    const bar = document.querySelector('[data-mfilters]');
    const grid = document.querySelector('[data-mgrid]');
    if (!bar || !grid) return;

    const apply = (tag) => {
      for (const cell of grid.querySelectorAll('[data-tags]')) {
        const tags = (cell.dataset.tags || '').split(' ');
        cell.hidden = tag !== 'all' && !tags.includes(tag);
      }
    };

    for (const chip of bar.querySelectorAll('.mchip')) {
      chip.addEventListener('click', () => {
        for (const other of bar.querySelectorAll('.mchip')) {
          other.setAttribute('aria-pressed', other === chip ? 'true' : 'false');
        }
        apply(chip.dataset.tag || 'all');
      });
    }

    const empty = grid.querySelector('[data-mempty]');
    if (empty) empty.hidden = Object.values(items).some(isPublished);
  };

  /* ------------------------------------------------------------------ boot */

  const boot = async () => {
    const { items } = await load();

    hydrateSlots(items);
    hydrateFigures(items);

    for (const slider of document.querySelectorAll('[data-slider]')) {
      buildSlides(slider, items);
      initSlider(slider);
    }

    initFilters(items);
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot, { once: true });
  } else {
    boot();
  }
})();
