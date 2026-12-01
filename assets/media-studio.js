/* Media studio
   A static-host workbench. Nothing is uploaded anywhere.

   1. Drop images or video.
   2. Images are resized to a 1600px long edge and encoded as WebP.
   3. Each card asks for the slot, alt text, caption, date and tags.
   4. "Build manifest" merges the entries into assets/media-manifest.json.
   5. Download the converted files and the manifest, drop them into the
      repository, commit. The site reads the manifest on the next load.

   Set ENDPOINT to an upload URL if a server is added later. With an empty
   string the studio stays entirely local. */

(() => {
  'use strict';

  const MANIFEST = 'assets/media-manifest.json';
  const ENDPOINT = '';
  const MAX_EDGE = 1600;
  const QUALITY = 0.82;
  const VIDEO_WARN_MB = 12;

  const state = {
    manifest: null,
    slots: {},
    queue: [],
    seq: 0
  };

  const $ = (sel, root = document) => root.querySelector(sel);

  const el = (tag, attrs = {}, ...children) => {
    const node = document.createElement(tag);
    for (const [key, value] of Object.entries(attrs)) {
      if (key === 'class') node.className = value;
      else if (key === 'text') node.textContent = value;
      else if (key === 'html') node.innerHTML = value;
      else node.setAttribute(key, value);
    }
    for (const child of children) if (child) node.append(child);
    return node;
  };

  const slug = (name) =>
    name.replace(/\.[^.]+$/, '')
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-+|-+$/g, '')
      .slice(0, 40) || 'media';

  const today = () => new Date().toISOString().slice(0, 10);

  /* --------------------------------------------------------------- manifest */

  const loadManifest = async () => {
    try {
      const res = await fetch(MANIFEST, { cache: 'no-cache' });
      if (!res.ok) throw new Error(String(res.status));
      const data = await res.json();
      state.manifest = data;
      state.slots = data.items || {};
      return true;
    } catch (error) {
      state.manifest = { version: 1, updated: today(), note: '', items: {} };
      state.slots = {};
      return false;
    }
  };

  const slotOptions = () => {
    const ids = Object.keys(state.slots);
    if (!ids.length) return ['gallery-01'];
    return ids;
  };

  /* ---------------------------------------------------------------- convert */

  const convertImage = (file) => new Promise((resolve, reject) => {
    const img = new Image();
    const url = URL.createObjectURL(file);

    img.onload = () => {
      const scale = Math.min(1, MAX_EDGE / Math.max(img.naturalWidth, img.naturalHeight));
      const width = Math.round(img.naturalWidth * scale);
      const height = Math.round(img.naturalHeight * scale);
      const canvas = document.createElement('canvas');
      canvas.width = width;
      canvas.height = height;

      const ctx = canvas.getContext('2d');
      ctx.imageSmoothingQuality = 'high';
      ctx.drawImage(img, 0, 0, width, height);
      URL.revokeObjectURL(url);

      canvas.toBlob((blob) => {
        if (!blob) { reject(new Error('Encoding failed')); return; }
        const type = blob.type || 'image/webp';
        const ext = type === 'image/webp' ? 'webp' : type === 'image/jpeg' ? 'jpg' : 'png';
        resolve({ blob, ext, type, width, height, bytes: blob.size });
      }, 'image/webp', QUALITY);
    };

    img.onerror = () => {
      URL.revokeObjectURL(url);
      reject(new Error('Could not read image'));
    };

    img.src = url;
  });

  const probeVideo = (file) => new Promise((resolve) => {
    const video = document.createElement('video');
    const url = URL.createObjectURL(file);
    const done = (duration) => {
      URL.revokeObjectURL(url);
      resolve({ duration, bytes: file.size });
    };
    video.preload = 'metadata';
    video.onloadedmetadata = () => done(video.duration || 0);
    video.onerror = () => done(0);
    video.src = url;
  });

  /* ------------------------------------------------------------------ queue */

  const addFiles = async (files) => {
    for (const file of files) {
      const isVideo = file.type.startsWith('video/');
      const isImage = file.type.startsWith('image/');

      if (!isVideo && !isImage) continue;
      if (file.size > 200 * 1024 * 1024) {
        note(`${file.name} is over 200 MB and was skipped.`);
        continue;
      }

      const item = {
        key: `q${++state.seq}`,
        file,
        name: file.name,
        kind: isVideo ? 'video' : 'image',
        slot: slotOptions()[0],
        alt: '',
        caption: '',
        date: today(),
        tags: ''
      };

      if (isVideo) {
        const probe = await probeVideo(file);
        item.duration = probe.duration;
        item.bytes = probe.bytes;
        item.src = `assets/media/${slug(file.name)}.mp4`;
        item.previewUrl = URL.createObjectURL(file);
      } else {
        try {
          const out = await convertImage(file);
          item.bytes = out.bytes;
          item.width = out.width;
          item.height = out.height;
          item.blob = out.blob;
          item.fileName = `${slug(file.name)}.${out.ext}`;
          item.src = `assets/media/${item.fileName}`;
          item.previewUrl = URL.createObjectURL(out.blob);
        } catch (error) {
          note(`${file.name} could not be read.`);
          continue;
        }
      }

      state.queue.push(item);
    }
    renderQueue();
    syncButtons();
  };

  const note = (message) => {
    const box = $('#studio-note');
    if (box) box.textContent = message;
  };

  /* ------------------------------------------------------------------ cards */

  const tagsFromSlot = (slot) => {
    const entry = state.slots[slot];
    return entry && Array.isArray(entry.tags) ? entry.tags.join(' ') : '';
  };

  const captionFromSlot = (slot) => {
    const entry = state.slots[slot];
    return entry && entry.caption ? entry.caption : '';
  };

  const card = (item) => {
    const thumb = item.kind === 'video'
      ? el('video', { class: 'mcard__thumb', src: item.previewUrl, muted: '', playsinline: '', preload: 'metadata' })
      : el('img', { class: 'mcard__thumb', src: item.previewUrl, alt: '' });

    const sizeMb = (item.bytes / 1048576).toFixed(2);
    const dims = item.width ? `${item.width}×${item.height}` : item.duration ? `${Math.round(item.duration)}s` : '';
    const meta = [dims, `${sizeMb} MB`].filter(Boolean).join(' · ');

    const slot = el('select', { 'data-field': 'slot' });
    for (const id of slotOptions()) {
      const opt = el('option', { value: id, text: id });
      if (id === item.slot) opt.selected = true;
      slot.append(opt);
    }

    const alt = el('input', {
      'data-field': 'alt',
      type: 'text',
      required: '',
      placeholder: 'Describe what the picture shows',
      value: item.alt
    });
    alt.setAttribute('value', item.alt);

    const caption = el('input', {
      'data-field': 'caption',
      type: 'text',
      placeholder: 'Caption shown under the frame',
      value: item.caption || captionFromSlot(item.slot)
    });

    const date = el('input', { 'data-field': 'date', type: 'date', value: item.date });

    const tags = el('input', {
      'data-field': 'tags',
      type: 'text',
      placeholder: 'events community elite partners',
      value: item.tags || tagsFromSlot(item.slot)
    });

    const warn = item.kind === 'video' && item.bytes > VIDEO_WARN_MB * 1048576
      ? el('span', { class: 'mcard__note', text: `Compress before publishing, ${sizeMb} MB is heavy for a phone.` })
      : null;

    const body = el('div', { class: 'mcard__body' },
      el('span', { class: 'mcard__name', text: `${item.name} → ${item.src}` }),
      el('span', { class: 'mcard__name', text: meta }),
      el('label', {}, 'Slot', slot),
      el('label', {}, 'Alt text (required)', alt),
      el('label', {}, 'Caption', caption),
      el('div', { class: 'mcard__row' },
        el('label', {}, 'Date', date),
        el('label', {}, 'Tags', tags)
      ),
      warn
    );

    const li = el('li', { class: 'mcard', 'data-key': item.key }, thumb, body);

    slot.addEventListener('change', () => {
      const entry = state.slots[slot.value];
      if (entry && entry.tags && !tags.value) tags.value = entry.tags.join(' ');
      if (entry && entry.caption && !caption.value) caption.value = entry.caption;
      if (entry && entry.type === 'video' && item.kind !== 'video') {
        note(`${slot.value} expects video. This file is an image.`);
      }
    });

    const read = () => {
      item.slot = slot.value;
      item.alt = alt.value.trim();
      item.caption = caption.value.trim();
      item.date = date.value;
      item.tags = tags.value.trim();
    };
    for (const input of [alt, caption, date, tags]) input.addEventListener('input', read);
    slot.addEventListener('change', read);
    read();

    return li;
  };

  const renderQueue = () => {
    const list = $('#studio-queue');
    if (!list) return;
    list.replaceChildren(...state.queue.map(card));
  };

  const syncButtons = () => {
    const build = $('#studio-build');
    const count = $('#studio-count');
    if (count) count.textContent = state.queue.length
      ? `${state.queue.length} file${state.queue.length === 1 ? '' : 's'} ready`
      : 'No files yet';
    if (build) build.disabled = state.queue.length === 0;
  };

  /* ----------------------------------------------------------------- output */

  const withDate = (date) => {
    if (!date) return today();
    const parts = date.split('-');
    return parts.length === 3 ? `${parts[0]}-${parts[1]}-${parts[2]}` : today();
  };

  const ratioOf = (width, height) => {
    if (!width || !height) return '16:9';
    const r = width / height;
    if (r > 1.45) return '16:9';
    if (r > 1.12) return '4:3';
    if (r > 0.92) return '1:1';
    return '4:5';
  };

  const buildManifest = () => {
    const missing = state.queue.filter((item) => !item.alt);
    if (missing.length) {
      note(`Alt text is missing on ${missing.length} file${missing.length === 1 ? '' : 's'}. It is required for accessibility.`);
      for (const item of missing) {
        const input = $(`.mcard[data-key="${item.key}"] [data-field="alt"]`);
        if (input) input.focus();
      }
      return null;
    }

    const merged = JSON.parse(JSON.stringify(state.manifest || { version: 1, note: '', items: {} }));
    merged.version = 1;
    merged.updated = today();
    merged.note = merged.note || '';
    merged.items = merged.items || {};

    for (const item of state.queue) {
      const previous = merged.items[item.slot];
      const entry = {
        status: 'published',
        type: item.kind,
        tags: item.tags ? item.tags.split(/\s+/).filter(Boolean) : [],
        slot: (previous && previous.slot) || ratioOf(item.width, item.height),
        caption: item.caption,
        date: withDate(item.date),
        alt: item.alt,
        src: item.src
      };
      if (item.kind === 'image') {
        entry.width = item.width;
        entry.height = item.height;
      }
      if (item.kind === 'video' && item.duration) entry.duration = Math.round(item.duration);
      merged.items[item.slot] = entry;
    }

    const text = JSON.stringify(merged, null, 2) + '\n';
    const pre = $('#studio-out');
    if (pre) pre.textContent = text;
    note(`${state.queue.length} entr${state.queue.length === 1 ? 'y' : 'ies'} merged into the manifest.`);
    syncOutput(true);
    return { text, merged };
  };

  const syncOutput = (ready) => {
    for (const id of ['#studio-copy', '#studio-download-manifest', '#studio-download-files']) {
      const btn = $(id);
      if (btn) btn.disabled = !ready;
    }
  };

  const copyManifest = async () => {
    const pre = $('#studio-out');
    if (!pre) return;
    try {
      await navigator.clipboard.writeText(pre.textContent);
      note('Manifest copied. Paste it into assets/media-manifest.json.');
    } catch (error) {
      note('Clipboard blocked. Select the text and copy it by hand.');
    }
  };

  const downloadBlob = (blob, filename) => {
    const link = document.createElement('a');
    link.href = URL.createObjectURL(blob);
    link.download = filename;
    document.body.append(link);
    link.click();
    link.remove();
    setTimeout(() => URL.revokeObjectURL(link.href), 4000);
  };

  const downloadManifest = () => {
    const pre = $('#studio-out');
    if (!pre || !pre.textContent.trim()) return;
    downloadBlob(new Blob([pre.textContent], { type: 'application/json' }), 'media-manifest.json');
    note('media-manifest.json downloaded. Replace the file of the same name in assets/.');
  };

  const downloadFiles = () => {
    const files = state.queue.filter((item) => item.blob);
    if (!files.length) {
      note('Nothing to download. Videos keep their original file.');
      return;
    }
    files.forEach((item, i) => {
      setTimeout(() => downloadBlob(item.blob, item.fileName), i * 300);
    });
    note(`${files.length} converted file${files.length === 1 ? '' : 's'} downloaded. Place them in assets/media/.`);
  };

  const sendToEndpoint = async () => {
    if (!ENDPOINT) return;
    const out = $('#studio-out');
    if (!out || !out.textContent.trim()) return;
    try {
      const payload = JSON.parse(out.textContent);
      const res = await fetch(ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });
      note(res.ok ? 'Manifest accepted by the endpoint.' : `Endpoint returned ${res.status}.`);
    } catch (error) {
      note('The endpoint did not accept the request.');
    }
  };

  /* ------------------------------------------------------------------- boot */

  const wire = () => {
    const drop = $('#studio-drop');
    const input = $('#studio-input');

    const setOver = (value) => drop && drop.setAttribute('data-over', value ? 'true' : 'false');

    if (drop && input) {
      drop.addEventListener('click', (event) => {
        if (event.target.closest('button')) return;
        input.click();
      });
      drop.addEventListener('keydown', (event) => {
        if (event.key === 'Enter' || event.key === ' ') {
          event.preventDefault();
          input.click();
        }
      });
      input.addEventListener('change', () => {
        addFiles([...input.files]);
        input.value = '';
      });

      for (const type of ['dragenter', 'dragover']) {
        drop.addEventListener(type, (event) => {
          event.preventDefault();
          setOver(true);
        });
      }
      for (const type of ['dragleave', 'drop']) {
        drop.addEventListener(type, (event) => {
          event.preventDefault();
          if (type === 'dragleave' && drop.contains(event.relatedTarget)) return;
          setOver(false);
        });
      }
      drop.addEventListener('drop', (event) => {
        const files = [...(event.dataTransfer?.files || [])];
        if (files.length) addFiles(files);
      });
    }

    $('#studio-build')?.addEventListener('click', buildManifest);
    $('#studio-copy')?.addEventListener('click', copyManifest);
    $('#studio-download-manifest')?.addEventListener('click', downloadManifest);
    $('#studio-download-files')?.addEventListener('click', () => {
      downloadFiles();
      if (ENDPOINT) sendToEndpoint();
    });

    syncOutput(false);
    syncButtons();
  };

  const boot = async () => {
    const ok = await loadManifest();
    if (!ok) note('The manifest could not be read. Start again from the page served over HTTP, not from a file.');
    wire();
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot, { once: true });
  } else {
    boot();
  }
})();
