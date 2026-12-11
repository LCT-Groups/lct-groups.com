(() => {
  const groups = {
    motion: ['Bewegung', {auto:'System', on:'An', off:'Aus'}],
    palette: ['Akzentfarbe', {gold:'LCT-Gold', violet:'CS-Violett', jade:'Jade', blue:'Saphir', montreal:'EB-Montrealblau'}],
    type: ['Schriftbild', {sans:'Sans', serif:'Klassische Serif', mono:'Mono', baskerville:'Baskerville', garamond:'Garamond'}],
    shape: ['Form', {round:'Rund', soft:'Abgerundet', square:'Eckig'}],
    finish: ['Interaktive Flächen', {line:'Feine Kontur', relief:'Relief', inset:'Innenrahmen'}]
  };
  const key = 'lct.design.v1';
  const root = document.documentElement;
  let choice = {};
  try { choice = JSON.parse(sessionStorage.getItem(key)) || {}; } catch {}
  for (const [group, [, options]] of Object.entries(groups)) {
    if (Object.hasOwn(options, choice[group])) root.dataset[group] = choice[group];
  }
  // Custom accent colour: any hex value, stored next to the preset choices.
  const HEX = /^#?([0-9a-f]{3}|[0-9a-f]{6})$/i;
  function normalizeHex(value) {
    const m = String(value || '').trim().match(HEX);
    if (!m) return null;
    let h = m[1].toLowerCase();
    if (h.length === 3) h = h.split('').map(c => c + c).join('');
    return '#' + h;
  }
  function applyCustomColor(hex) {
    if (hex) {
      root.dataset.palette = 'custom';
      root.style.setProperty('--gold', hex);
      const [r, g, b] = [1, 3, 5].map(i => parseInt(hex.slice(i, i + 2), 16) / 255)
        .map(c => c <= .03928 ? c / 12.92 : ((c + .055) / 1.055) ** 2.4);
      // Dark accents need light text on filled buttons.
      if (.2126 * r + .7152 * g + .0722 * b < .18) root.dataset.accentTone = 'dark';
      else delete root.dataset.accentTone;
    } else {
      root.style.removeProperty('--gold');
      delete root.dataset.accentTone;
    }
  }
  if (choice.palette === 'custom') applyCustomColor(normalizeHex(choice.customColor));
  // Explicit motion preferences also apply when the system normally reduces motion.
  const motionQuery = '(prefers-reduced-motion: no-preference)';
  const stylesheet = document.querySelector('link[rel="stylesheet"]');
  let motionRules;
  function syncMotion() {
    if (!stylesheet.sheet || location.protocol === 'file:') return;
    let rules;
    try { rules = stylesheet.sheet.cssRules; } catch { return; }
    motionRules ??= Array.from(rules).filter(rule =>
      rule.media?.mediaText.replace(/\s/g, '') === motionQuery.replace(/\s/g, '')
    );
    for (const rule of motionRules) {
      rule.media.mediaText = root.dataset.motion === 'on' ? 'all' : motionQuery;
    }
  }
  stylesheet.addEventListener('load', syncMotion);
  syncMotion();
  const brand = document.querySelector('.site-header .brand');
  brand?.addEventListener('click', event => {
    if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey || event.button !== 0) return;
    if (root.dataset.motion === 'off' || (root.dataset.motion !== 'on' && matchMedia('(prefers-reduced-motion: reduce)').matches)) return;
    event.preventDefault();
    if (brand.classList.contains('lit')) return;
    brand.classList.add('lit');
    setTimeout(() => location.assign(brand.href), 220);
  });
  window.addEventListener('pageshow', () => brand?.classList.remove('lit'));
  const panel = document.querySelector('#design-controls');
  if (!panel) return;
  const labels = [];
  let syncPicker = () => {};
  function buildCustomPicker() {
    const row = document.createElement('div');
    row.className = 'custom-color';
    const picker = document.createElement('input');
    picker.type = 'color';
    picker.setAttribute('aria-label', 'Eigene Farbe auswählen');
    const text = document.createElement('input');
    text.type = 'text';
    text.inputMode = 'text';
    text.maxLength = 7;
    text.spellcheck = false;
    text.autocomplete = 'off';
    text.placeholder = '#eeba2b';
    text.setAttribute('aria-label', 'Eigene Farbe als Hex-Code');
    const label = document.createElement('span');
    label.textContent = 'Eigene Farbe';
    function choose(hex) {
      applyCustomColor(hex);
      choice.palette = 'custom';
      choice.customColor = hex;
      try { sessionStorage.setItem(key, JSON.stringify(choice)); } catch {}
      refresh();
    }
    picker.addEventListener('input', () => { text.value = picker.value; text.removeAttribute('aria-invalid'); choose(picker.value); });
    text.addEventListener('input', () => {
      const hex = normalizeHex(text.value);
      if (!hex) { text.setAttribute('aria-invalid', 'true'); return; }
      text.removeAttribute('aria-invalid');
      picker.value = hex;
      choose(hex);
    });
    text.addEventListener('blur', () => { const hex = normalizeHex(text.value); if (hex) text.value = hex; });
    syncPicker = () => {
      const current = getComputedStyle(root).getPropertyValue('--gold').trim();
      const hex = normalizeHex(current) || '#eeba2b';
      picker.value = hex;
      if (document.activeElement !== text) text.value = hex;
      row.classList.toggle('active', root.dataset.palette === 'custom');
    };
    row.append(label, picker, text);
    return row;
  }
  function refresh() {
    syncPicker();
    syncMotion();
    for (const button of labels) button.setAttribute('aria-pressed', String((root.dataset[button.dataset.group] || (button.dataset.group === 'motion' ? 'auto' : '')) === button.value));
    window.dispatchEvent(new Event('lct-design-change'));
  }
  for (const [group, [title, options]] of Object.entries(groups)) {
    const field = document.createElement('fieldset');
    const legend = document.createElement('legend');
    legend.textContent = title;
    field.append(legend);
    for (const [value, label] of Object.entries(options)) {
      const button = document.createElement('button');
      button.type = 'button'; button.value = value; button.dataset.group = group;
      if (group === 'type') {
        const sample = document.createElement('span');
        sample.className = 'type-sample';
        sample.setAttribute('aria-hidden', 'true');
        sample.textContent = 'Aa';
        button.append(sample);
      }
      button.append(document.createTextNode(label));
      button.addEventListener('click', () => {
        if (group === 'palette') { applyCustomColor(null); delete choice.customColor; }
        root.dataset[group] = value;
        choice[group] = value;
        try { sessionStorage.setItem(key, JSON.stringify(choice)); } catch {}
        refresh();
      });
      field.append(button); labels.push(button);
    }
    if (group === 'palette') field.append(buildCustomPicker());
    panel.append(field);
  }
  const reset = document.createElement('button');
  reset.type = 'button'; reset.textContent = 'Zurücksetzen';
  reset.addEventListener('click', () => {
    for (const group of Object.keys(groups)) delete root.dataset[group];
    applyCustomColor(null);
    choice = {};
    try { sessionStorage.removeItem(key); } catch {}
    refresh();
  });
  panel.append(reset); refresh();
})();
