// Profile check page: the large iPhone is filmed like a camera move in a presentation. Scrolling drives
// the camera directly: it holds on one feature, pulls back a little on the way, flies to the next feature
// and zooms in close. While the camera rests on a feature it turns from before to after. A gold thread in
// the text column shows how far along the story is. Story and reel are played inside the phone.
(() => {
  const live = document.querySelector('.pc-live .ps-host');
  const steps = [...document.querySelectorAll('.pc-step')];
  if (!live || !steps.length) return;
  const screen = live.closest('.ps-screen');
  const thread = document.querySelector('.pc-thread b');
  const dots = [...document.querySelectorAll('.pc-progress i')];
  const calm = matchMedia('(prefers-reduced-motion: reduce)');
  const TARGET = {
    avatar: ['.ps-avatar-wrap'],
    name: ['.ps-name', '.ps-cat'],
    bio: ['.ps-bio', '.ps-link-line'],
    high: ['.ps-high li'],
    story: ['.ps-avatar-wrap', '.ps-stats'],
    grid: ['.ps-grid'],
    video: ['.ps-grid > .ps-reel:first-child']
  };
  const PLAY = { story: 'story', video: 'reel' };
  const TEXT = { name: 1, bio: 1 };
  // Features the text names in full: the camera keeps all of them in the picture instead of cropping.
  const WHOLE = { name: 1, bio: 1, high: 1 };

  const lens = document.createElement('span');
  lens.className = 'pc-lens';
  lens.setAttribute('aria-hidden', 'true');

  // ---------- Geometry: every feature's box in the unscaled profile, measured once per size ----------
  let boxes = {}, sw = 1, sh = 1, hh = 1;
  function measure() {
    const keep = live.style.transform;
    live.style.transform = 'none';
    const h = live.getBoundingClientRect();
    sw = screen.clientWidth; sh = screen.clientHeight; hh = live.offsetHeight;
    boxes = {};
    for (const [k, sels] of Object.entries(TARGET)) {
      // Text lines count with the width of their words (the "after" wording), not with the full line box.
      const rs = sels.flatMap(q => [...live.querySelectorAll(q)]).map(el => {
        const txt = TEXT[k] && (el.querySelector('.ps-good') || el.querySelector('span'));
        if (!txt) return el.getBoundingClientRect();
        const range = document.createRange();
        range.selectNodeContents(txt);
        return range.getBoundingClientRect();
      }).filter(r => r.width);
      if (!rs.length) continue;
      const l = Math.min(...rs.map(r => r.left)), t = Math.min(...rs.map(r => r.top));
      const r = Math.max(...rs.map(r => r.right)), b = Math.max(...rs.map(r => r.bottom));
      boxes[k] = { x: l - h.left, y: t - h.top, w: r - l, h: b - t };
    }
    live.style.transform = keep;
  }

  // A camera is the point of the profile in the middle of the screen plus the zoom.
  const OVERVIEW = () => ({ cx: sw / 2, cy: sh / 2, s: 1, box: null });
  function cameraFor(key) {
    const b = boxes[key];
    if (!b) return OVERVIEW();
    // Close in until the feature fills the screen. Very wide features may be cropped down to their
    // start, so the zoom stays strong.
    const fitW = (sw * .92) / b.w, fitH = (sh * .62) / b.h;
    const s = Math.max(1, Math.min(4.6, fitH, WHOLE[key] ? fitW : Math.max(fitW, 2.6)));
    const viewW = Math.min(b.w, (sw * .9) / s);
    return { cx: b.x + viewW / 2, cy: b.y + b.h / 2, s, box: { ...b, w: viewW } };
  }

  // ---------- The script: keyframes along the scroll, one unit per step ----------
  // Each step: arrive, hold while the feature turns over, then travel on. Story and reel step back to
  // the whole screen and play inside the phone.
  let keys = [];
  function script() {
    const over = OVERVIEW();
    keys = [{ f: -1, cam: over }, { f: -.25, cam: over }];
    steps.forEach((st, i) => {
      const k = st.dataset.step, cam = TARGET[k] ? cameraFor(k) : over;
      keys.push({ f: i, cam }, { f: i + (PLAY[k] ? .4 : .55), cam });
      if (PLAY[k]) keys.push({ f: i + .52, cam: over }, { f: i + .9, cam: over });
    });
    keys.push({ f: steps.length, cam: over });
  }

  const ease = t => (t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
  const lerp = (a, b, t) => a + (b - a) * t;
  function cameraAt(f) {
    if (f <= keys[0].f) return { ...keys[0].cam, lensOn: 0 };
    for (let i = 1; i < keys.length; i++) {
      const a = keys[i - 1], b = keys[i];
      if (f > b.f) continue;
      if (a.cam === b.cam) return { ...a.cam, lensOn: a.cam.box ? 1 : 0 };
      const raw = (f - a.f) / (b.f - a.f || 1), t = ease(raw);
      // Fly-over: between two close-ups the camera pulls back, like a zoom in a presentation.
      const far = Math.hypot(b.cam.cx - a.cam.cx, b.cam.cy - a.cam.cy) / sh;
      const dip = a.cam.s > 1.05 && b.cam.s > 1.05 && !calm.matches ? Math.min(.55, .25 + far) : 0;
      const s = Math.exp(lerp(Math.log(a.cam.s), Math.log(b.cam.s), t)) * (1 - dip * Math.sin(Math.PI * raw));
      const box = a.cam.box && b.cam.box ? Object.fromEntries(['x', 'y', 'w', 'h'].map(p => [p, lerp(a.cam.box[p], b.cam.box[p], t)]))
        : (a.cam.box || b.cam.box);
      const lensOn = a.cam.box && b.cam.box ? 1 : a.cam.box ? Math.max(0, 1 - raw * 2) : b.cam.box ? Math.max(0, raw * 2 - 1) : 0;
      return { cx: lerp(a.cam.cx, b.cam.cx, t), cy: lerp(a.cam.cy, b.cam.cy, t), s: Math.max(1, s), box, lensOn };
    }
    return { ...keys[keys.length - 1].cam, lensOn: 0 };
  }

  // ---------- Scroll position as a step number with fraction ----------
  // Each step's headline is its anchor: when the headline sits on the reading line, the camera is in the
  // middle of that step's hold (f = i + .3), so the phone always shows what the text beside it explains.
  const AT = .3;
  function progress() {
    const line = innerHeight * (innerWidth <= 860 ? .7 : .45);
    const ys = steps.map(st => { const r = st.querySelector('h2').getBoundingClientRect(); return r.top + r.height / 2; });
    if (line < ys[0]) return AT - 1 + Math.max(0, 1 - (ys[0] - line) / (ys[1] - ys[0]));
    for (let i = 0; i < steps.length - 1; i++) {
      if (line < ys[i + 1]) return i + AT + (line - ys[i]) / (ys[i + 1] - ys[i]);
    }
    const last = steps.length - 1;
    return Math.min(steps.length, last + AT + (line - ys[last]) / (ys[last] - ys[last - 1]));
  }

  // ---------- Applying a camera, the before/after state, the text and the thread ----------
  const fixed = {};
  let viewerOpen = null;
  function apply(cam, f) {
    let tx = sw / 2 - cam.cx * cam.s, ty = sh / 2 - cam.cy * cam.s;
    tx = Math.min(0, Math.max(sw - sw * cam.s, tx));
    ty = Math.min(0, Math.max(Math.min(0, sh - hh * cam.s), ty));
    live.style.transform = `translate(${tx.toFixed(2)}px, ${ty.toFixed(2)}px) scale(${cam.s.toFixed(4)})`;
    live.classList.toggle('is-zoomed', cam.s > 1.02 || ty < -1);
    const b = cam.box;
    if (b) {
      const pad = 6 / cam.s;
      Object.assign(lens.style, { left: b.x - pad + 'px', top: b.y - pad + 'px', width: b.w + pad * 2 + 'px', height: b.h + pad * 2 + 'px', borderRadius: 12 / cam.s + 'px' });
      lens.style.setProperty('--lw', (1.6 / cam.s).toFixed(3) + 'px');
    }
    lens.style.opacity = String(cam.lensOn ?? 0);

    // Before/after: a feature turns over once the camera has arrived on it.
    live.ps.steps.forEach(([k]) => {
      const i = steps.findIndex(st => st.dataset.step === k);
      const on = i >= 0 && f >= i + .12;
      if (fixed[k] !== on) { fixed[k] = on; live.ps.setFix(k, on, true); }
    });
    dots.forEach((dot, j) => dot.classList.toggle('done', f >= j + .12));

    // Story and reel play while the camera shows the whole screen.
    const cur = steps[Math.floor(f)]?.dataset.step, local = f - Math.floor(f);
    const want = PLAY[cur] && local > .54 && local < .88 ? PLAY[cur] : null;
    if (want !== viewerOpen) {
      viewerOpen = want;
      if (want) live.ps.openViewer(want, 0, true); else live.ps.closeViewer();
    }

    // Text: the step at the reading line is bright, its neighbours fade.
    steps.forEach((st, i) => {
      const d = Math.abs(f - (i + .35));
      st.style.opacity = String(Math.max(.16, 1 - Math.max(0, d - .3) * 1.4).toFixed(3));
      st.classList.toggle('is-active', d < .65);
      st.classList.toggle('is-passed', f >= i + .12);
    });
    if (thread) thread.style.transform = `scaleY(${Math.max(0, Math.min(1, (f + .35) / steps.length)).toFixed(4)})`;
  }

  // ---------- The loop: the camera follows the scroll with a soft lag, so every move glides ----------
  let shown = null, raf = 0;
  function frame() {
    raf = 0;
    const f = progress(), target = cameraAt(f);
    if (!shown || calm.matches) shown = { ...target };
    else {
      const k = .13;
      shown = { ...target, cx: lerp(shown.cx, target.cx, k), cy: lerp(shown.cy, target.cy, k), s: Math.exp(lerp(Math.log(shown.s), Math.log(target.s), k)) };
    }
    apply(shown, f);
    const settled = Math.abs(shown.s - target.s) < .002 && Math.abs(shown.cx - target.cx) < .3 && Math.abs(shown.cy - target.cy) < .3;
    if (!settled) raf = requestAnimationFrame(frame);
  }
  const kick = () => { if (!raf) raf = requestAnimationFrame(frame); };
  addEventListener('scroll', kick, { passive: true });
  addEventListener('resize', () => { measure(); script(); shown = null; kick(); });

  const start = () => {
    if (!live.ps) return setTimeout(start, 50);
    live.append(lens);
    measure(); script(); kick();
    // Fonts change the line breaks, so measure again once they are in.
    document.fonts?.ready.then(() => { measure(); script(); shown = null; kick(); });
  };
  start();
})();

// "Ihr Profil": the visitor names their profile and gets an e-mail draft to LCT. Nothing is sent or stored
// by the website; the address is the one in the site's contact details.
(() => {
  const form = document.getElementById('pc-form');
  if (!form) return;
  const handle = form.querySelector('#pc-handle'), err = form.querySelector('#pc-handle-error');
  const t = s => (window.lctT ? window.lctT(s) : s);
  // Accepts "name", "@name" or a pasted profile link and keeps only the name.
  const clean = v => v.trim().replace(/^https?:\/\/(www\.)?(instagram\.com|tiktok\.com)\/@?/i, '').replace(/^@/, '').replace(/[/?#].*$/, '');
  handle.addEventListener('input', () => { err.textContent = ''; handle.removeAttribute('aria-invalid'); });
  form.addEventListener('submit', e => {
    e.preventDefault();
    err.textContent = ''; handle.removeAttribute('aria-invalid');
    const name = clean(handle.value);
    if (!name) { err.textContent = t('Bitte geben Sie Ihren Profilnamen ein.'); handle.setAttribute('aria-invalid', 'true'); handle.focus(); return; }
    if (!/^[A-Za-z0-9._]{1,30}$/.test(name)) { err.textContent = t('Ein Profilname besteht aus Buchstaben, Zahlen, Punkt und Unterstrich.'); handle.setAttribute('aria-invalid', 'true'); handle.focus(); return; }
    const net = form.querySelector('#pc-net').value, goal = form.querySelector('#pc-goal').value.trim().replace(/\r?\n/g, '\r\n');
    const links = net === 'TikTok' ? [`https://www.tiktok.com/@${name}`] : net === 'Instagram' ? [`https://www.instagram.com/${name}/`] : [`https://www.instagram.com/${name}/`, `https://www.tiktok.com/@${name}`];
    const en = window.lctLang && window.lctLang() === 'en';
    const netLabel = t(net);
    const subject = encodeURIComponent(en ? `Profile check – @${name}` : `Profilcheck – @${name}`);
    const body = encodeURIComponent(en
      ? `Hello LCT,\r\n\r\nI would like a profile check for my profile on ${netLabel}:\r\n@${name}\r\n${links.join('\r\n')}\r\n${goal ? `\r\nWhat should improve:\r\n${goal}\r\n` : ''}\r\nBest regards\r\n`
      : `Hallo LCT,\r\n\r\nich hätte gern einen Profilcheck für mein Profil auf ${net}:\r\n@${name}\r\n${links.join('\r\n')}\r\n${goal ? `\r\nWas besser werden soll:\r\n${goal}\r\n` : ''}\r\nViele Grüße\r\n`);
    location.href = `mailto:gratzsebastien@lct-groups.com?subject=${subject}&body=${body}`;
  });
})();
