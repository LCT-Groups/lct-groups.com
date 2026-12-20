// Christmas layer: garland, snowfall, snow-capped logos, a festive announcement strip and snow on dividers.
// The normal site stays untouched; this only adds decoration on top and can be removed again live.
//
// Who decides:
// - Season: with AUTO = true it runs by itself from 1 December to 6 January.
// - Visitors: the snowflake switch bottom left (every page) turns Christmas and the snowfall on or off;
//   the Designstudio, where shown, offers Festlich, Ohne Schneefall and Aus.
//   The choice lives in sessionStorage for this tab, like every other Designstudio choice.
// - Preview links: ?weihnachten=1 turns it on (also outside the season), ?weihnachten=0 turns it off.
// - Bewegung: Aus in the Designstudio or a system preference for reduced motion stops the snowfall.
(() => {
  const AUTO = true;
  const KEY = 'lct-weihnachten';          // '1' festive · 'nosnow' without snowfall · '0' off
  const root = document.documentElement;
  const t = s => (window.lctT ? window.lctT(s) : s);
  const store = {
    get() { try { return sessionStorage.getItem(KEY); } catch (e) { return null; } },
    set(v) { try { v == null ? sessionStorage.removeItem(KEY) : sessionStorage.setItem(KEY, v); } catch (e) { /* storage blocked */ } },
  };

  const param = new URLSearchParams(location.search).get('weihnachten');
  if (param === '1' || param === '0' || param === 'nosnow') store.set(param);

  const now = new Date();
  const season = now.getMonth() === 11 || (now.getMonth() === 0 && now.getDate() <= 6);
  const offered = (AUTO && season) || store.get() === '1' || store.get() === 'nosnow';

  // Resolved mode: 'festive', 'nosnow' or 'off'.
  function mode() {
    const v = store.get();
    if (v === '0') return 'off';
    if (v === 'nosnow') return 'nosnow';
    if (v === '1') return 'festive';
    return 'off'; // test: decoration only on request via the snowflake switch
  }

  // ---------- Snow cap on every LCT logo, drawn in the logo's own 500 x 500 coordinates ----------
  const CAP = `<svg class="xmas-cap xmas-added" viewBox="0 0 500 500" aria-hidden="true" focusable="false">
    <path fill="#f7fbff" d="M181 238 C178 214 190 190 206 175 C218 163 232 157 246 153 C252 150 262 152 266 155 C276 150 292 156 302 167 C314 178 324 196 328 226 C329 232 326 233 323 227 C318 214 311 203 300 193 C288 183 273 178 258 177 C243 176 228 180 216 187 C203 195 192 210 186 228 C185 236 182 240 181 238 Z"/>
    <path fill="#f7fbff" d="M214 98 C212 82 224 72 232 76 C242 70 252 82 247 96 C246 102 236 103 230 102 C222 103 215 103 214 98 Z"/>
  </svg>`;
  const observers = [];

  function capLogos() {
    for (const img of document.querySelectorAll('img[src*="lct-logo"]')) {
      const box = img.parentElement;
      if (!box || box.closest('.luxe-intro, .luxe-veil') || box.querySelector(':scope > .xmas-cap')) continue;
      if (getComputedStyle(box).position === 'static') { box.style.position = 'relative'; box.dataset.xmasPos = '1'; }
      box.insertAdjacentHTML('beforeend', CAP);
      const cap = box.lastElementChild;
      const place = () => {
        // offsetLeft/Top are measured from the img's offsetParent; if that is not the box, subtract the box's own offset.
        const viaBox = img.offsetParent === box;
        cap.style.left = (img.offsetLeft - (viaBox ? 0 : box.offsetLeft + box.clientLeft)) + 'px';
        cap.style.top = (img.offsetTop - (viaBox ? 0 : box.offsetTop + box.clientTop)) + 'px';
        cap.style.width = img.offsetWidth + 'px';
        cap.style.height = img.offsetHeight + 'px';
        cap.style.transform = getComputedStyle(img).transform.replace('none', '');
      };
      place();
      if ('ResizeObserver' in window) { const ro = new ResizeObserver(place); ro.observe(img); observers.push(ro); }
      img.addEventListener('load', place, { once: true });
    }
  }

  // ---------- Announcement strip: greeting, star and a string of lights ----------
  function dressAnnouncement() {
    const bar = document.querySelector('.luxe-announce');
    if (!bar || bar.classList.contains('xmas-announce')) return;
    bar.classList.add('xmas-announce');
    const greet = document.createElement('span');
    greet.className = 'xmas-greet xmas-added';
    greet.textContent = t('Frohe Weihnachten');
    const star = document.createElement('b');
    star.className = 'xmas-star xmas-added';
    star.textContent = '✶';
    bar.prepend(greet, star);
    const lights = document.createElement('i');
    lights.className = 'xmas-lights xmas-added';
    lights.setAttribute('aria-hidden', 'true');
    for (let n = 0; n < 48; n++) lights.append(document.createElement('i'));
    bar.append(lights);
  }

  // ---------- Garland and drifts on header and footer ----------
  function headerAndFooter() {
    const header = document.querySelector('.site-header');
    if (header && !header.querySelector('.xmas-drift')) header.insertAdjacentHTML('beforeend', '<span class="xmas-drift xmas-added" aria-hidden="true"></span>');
    if (header && !header.querySelector('.xmas-garland')) header.insertAdjacentHTML('afterbegin', '<span class="xmas-garland xmas-added" aria-hidden="true"></span>');
    const footer = document.querySelector('.site-footer');
    if (footer && !footer.querySelector('.xmas-drift')) footer.insertAdjacentHTML('afterbegin', '<span class="xmas-drift xmas-drift-ground xmas-added" aria-hidden="true"></span>');
  }

  // ---------- Snow on dividers, cards and buttons ----------
  // Elements that are already positioned get the ledge inside; all others get one in a page overlay.
  const LEDGE_TARGETS = [
    '.site-nav .nav-cta', '.button',
    'section.location', 'section.atelier-profile', '.kollektion-grid', '.services-grid', '.team-principles-list',
    '.team-quote', '.history-coda', '.mandat', '.mandate-project', '.disc-card', '.ig-channel', '.ig-marquee',
    '.project-form', '.district-map', '.luxe-ornament',
  ].join(',');
  let layer = null;
  let floating = [];

  function ledges() {
    for (const el of document.querySelectorAll(LEDGE_TARGETS)) {
      if (el.dataset.xmasLedge || el.closest('.help-phone, .curtain-egg, .reel-overlay')) continue;
      el.dataset.xmasLedge = '1';
      // The sticky header scrolls with the page, so its ledges must live inside their element.
      if (el.closest('.site-header') && getComputedStyle(el).position === 'static') { el.style.position = 'relative'; el.dataset.xmasPos = '1'; }
      const cs = getComputedStyle(el);
      const ledge = document.createElement('span');
      ledge.className = 'xmas-ledge xmas-added' + (el.matches('.luxe-ornament') ? ' xmas-ledge-ornament' : '');
      ledge.setAttribute('aria-hidden', 'true');
      if (cs.position !== 'static' && cs.overflow === 'visible' && !el.matches('.luxe-ornament')) {
        el.append(ledge);
      } else {
        if (!layer) {
          layer = document.createElement('div');
          layer.className = 'xmas-layer xmas-added';
          layer.setAttribute('aria-hidden', 'true');
          document.body.append(layer);
        }
        layer.append(ledge);
        floating.push([el, ledge]);
      }
    }
    placeFloating();
  }

  let pending = 0;
  function placeFloating() {
    if (!floating.length) return;
    cancelAnimationFrame(pending);
    pending = requestAnimationFrame(() => {
      const sx = scrollX, sy = scrollY;
      for (const [el, ledge] of floating) {
        const r = el.getBoundingClientRect();
        const reveal = el.closest('.luxe-reveal');
        ledge.style.opacity = !r.width || (reveal && !reveal.classList.contains('is-in')) ? '0' : '';
        ledge.style.left = (r.left + sx) + 'px';
        ledge.style.width = r.width + 'px';
        ledge.style.top = (r.top + sy + (el.matches('.luxe-ornament') ? r.height / 2 - 7 : -7)) + 'px';
      }
    });
  }

  // ---------- Snowfall ----------
  let snow = null;
  function motionAllowed() {
    if (root.dataset.motion === 'off') return false;
    if (root.dataset.motion === 'on') return true;
    return !matchMedia('(prefers-reduced-motion: reduce)').matches;
  }

  function startSnow() {
    if (snow || !motionAllowed()) return;
    const canvas = document.createElement('canvas');
    canvas.className = 'xmas-snow xmas-added';
    canvas.setAttribute('aria-hidden', 'true');
    document.body.append(canvas);
    const ctx = canvas.getContext('2d');
    let w = 0, h = 0, flakes = [], raf = 0, last = performance.now();

    const make = (y) => {
      const z = Math.random();                 // depth: 0 far, 1 near
      return {
        x: Math.random() * w, y: y ?? Math.random() * h,
        r: .9 + z * z * 3.4, vy: 18 + z * 42, vx: (Math.random() - .5) * 10,
        a: .4 + z * .55, ph: Math.random() * Math.PI * 2, sw: .6 + Math.random() * 1.4,
      };
    };
    const resize = () => {
      const dpr = Math.min(devicePixelRatio || 1, 2);
      w = innerWidth; h = innerHeight;
      canvas.width = w * dpr; canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.fillStyle = '#fff';
      const want = Math.min(420, Math.round(w * h / 4200));
      while (flakes.length < want) flakes.push(make());
      flakes.length = want;
    };
    const frame = (now) => {
      const dt = Math.min(.05, (now - last) / 1000);
      last = now;
      ctx.clearRect(0, 0, w, h);
      for (const f of flakes) {
        f.ph += dt * f.sw;
        f.y += f.vy * dt;
        f.x += (f.vx + Math.sin(f.ph) * 14) * dt;
        if (f.y - f.r > h) Object.assign(f, make(-6));
        if (f.x < -10) f.x = w + 10; else if (f.x > w + 10) f.x = -10;
        ctx.globalAlpha = f.a;
        ctx.beginPath();
        ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
        ctx.fill();
      }
      raf = requestAnimationFrame(frame);
    };
    const onVisible = () => {
      cancelAnimationFrame(raf);
      if (!document.hidden) { last = performance.now(); raf = requestAnimationFrame(frame); }
    };
    resize();
    addEventListener('resize', resize);
    document.addEventListener('visibilitychange', onVisible);
    raf = requestAnimationFrame(frame);
    snow = {
      stop() {
        cancelAnimationFrame(raf);
        removeEventListener('resize', resize);
        document.removeEventListener('visibilitychange', onVisible);
        canvas.remove();
      },
    };
  }

  function stopSnow() { if (snow) { snow.stop(); snow = null; } }

  // ---------- Switching on and off ----------
  let cssLink = null;
  let decorated = false;
  let watching = false;

  function decorate() {
    if (!cssLink) {
      cssLink = document.createElement('link');
      cssLink.rel = 'stylesheet';
      cssLink.href = 'xmas.css?v=9';
      document.head.append(cssLink);
    }
    root.classList.add('xmas');
    dressAnnouncement(); capLogos(); headerAndFooter(); ledges();
    decorated = true;
    if (!watching) {
      watching = true;
      addEventListener('resize', placeFloating);
      document.addEventListener('transitionend', placeFloating, true);
      if ('ResizeObserver' in window) { const ro = new ResizeObserver(placeFloating); ro.observe(document.body); }
      new MutationObserver(placeFloating).observe(document.body, { subtree: true, attributes: true, attributeFilter: ['class', 'hidden'] });
    }
  }

  function undecorate() {
    stopSnow();
    root.classList.remove('xmas');
    document.querySelectorAll('.xmas-added').forEach(n => n.remove());
    document.querySelector('.luxe-announce')?.classList.remove('xmas-announce');
    document.querySelectorAll('[data-xmas-pos]').forEach(el => { el.style.position = ''; delete el.dataset.xmasPos; });
    document.querySelectorAll('[data-xmas-ledge]').forEach(el => { delete el.dataset.xmasLedge; });
    observers.splice(0).forEach(o => o.disconnect());
    layer = null; floating = [];
    decorated = false;
  }

  function apply() {
    const m = mode();
    if (m === 'off') { if (decorated) undecorate(); }
    else {
      decorate();
      if (m === 'festive') startSnow(); else stopSnow();
    }
    syncStudio();
    syncSwitch();
  }

  // ---------- Designstudio group ----------
  const OPTIONS = [['festive', 'Festlich'], ['nosnow', 'Ohne Schneefall'], ['off', 'Aus']];
  const VALUE = { festive: '1', nosnow: 'nosnow', off: '0' };
  const studioButtons = [];

  function buildStudio() {
    const panel = document.querySelector('#design-controls');
    if (!panel || !offered || panel.querySelector('.xmas-field')) return;
    const field = document.createElement('fieldset');
    field.className = 'xmas-field';
    const legend = document.createElement('legend');
    legend.textContent = 'Weihnachten';
    field.append(legend);
    for (const [value, label] of OPTIONS) {
      const b = document.createElement('button');
      b.type = 'button';
      b.value = value;
      b.dataset.group = 'weihnachten';
      b.textContent = label;
      b.addEventListener('click', () => { store.set(VALUE[value]); apply(); });
      field.append(b);
      studioButtons.push(b);
    }
    // Place it before the reset button, which appearance-v18.js adds last.
    const reset = [...panel.children].find(c => c.tagName === 'BUTTON');
    panel.insertBefore(field, reset || null);
    // „Zurücksetzen“ also returns Christmas to the seasonal default.
    reset?.addEventListener('click', () => { store.set(null); apply(); });
    syncStudio();
  }

  let syncing = false;
  function syncStudio() {
    const m = mode();
    for (const b of studioButtons) b.setAttribute('aria-pressed', String(b.value === m));
    if (studioButtons.length && !syncing) {
      syncing = true;
      dispatchEvent(new Event('lct-design-change'));
      syncing = false;
    }
  }

  // Bewegung An/Aus in the Designstudio starts or stops the snowfall.
  addEventListener('lct-design-change', () => {
    if (syncing || mode() !== 'festive') return;
    if (motionAllowed()) startSnow(); else stopSnow();
  });

  // ---------- Switch on every page: a snowflake button bottom left, two switches in a small panel ----------
  let sw = null;
  function buildSwitch() {
    if (sw || !document.body) return;
    sw = document.createElement('div');
    sw.className = 'xmas-switch';
    sw.innerHTML = `
      <button type="button" class="xmas-switch-btn" aria-expanded="false" aria-controls="xmas-switch-panel" aria-label="${t('Weihnachten und Schnee')}">❄</button>
      <div class="xmas-switch-panel" id="xmas-switch-panel" hidden>
        <p class="xmas-switch-title">${t('Weihnachten')}</p>
        <label><span>${t('Weihnachten')}</span><button type="button" role="switch" data-sw="xmas"><i></i></button></label>
        <label><span>${t('Schnee')}</span><button type="button" role="switch" data-sw="snow"><i></i></button></label>
      </div>`;
    document.body.append(sw);
    const btn = sw.querySelector('.xmas-switch-btn'), panel = sw.querySelector('.xmas-switch-panel');
    const open = on => { panel.hidden = !on; btn.setAttribute('aria-expanded', String(on)); sw.classList.toggle('is-open', on); };
    btn.addEventListener('click', () => open(panel.hidden));
    document.addEventListener('click', e => { if (!sw.contains(e.target)) open(false); });
    document.addEventListener('keydown', e => { if (e.key === 'Escape') open(false); });
    sw.querySelector('[data-sw=xmas]').addEventListener('click', () => {
      store.set(mode() === 'off' ? '1' : '0'); apply();
    });
    sw.querySelector('[data-sw=snow]').addEventListener('click', () => {
      if (mode() === 'off') return;
      store.set(mode() === 'festive' ? 'nosnow' : '1'); apply();
    });
    syncSwitch();
  }
  function syncSwitch() {
    if (!sw) return;
    const m = mode(), xs = sw.querySelector('[data-sw=xmas]'), ss = sw.querySelector('[data-sw=snow]');
    xs.setAttribute('aria-checked', String(m !== 'off'));
    ss.setAttribute('aria-checked', String(m === 'festive'));
    ss.disabled = m === 'off';
    sw.classList.toggle('is-off', m === 'off');
  }

  const start = () => { buildStudio(); buildSwitch(); apply(); };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start);
  else start();
  // luxe.js and appearance-v18.js also build on DOMContentLoaded; catch whatever came later.
  addEventListener('load', () => { buildStudio(); if (mode() !== 'off') { dressAnnouncement(); capLogos(); ledges(); } });
})();
