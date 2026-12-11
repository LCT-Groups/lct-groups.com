// Social media page: the phone leans towards the pointer and the feed comes alive
// (tiles light up in turn, now and then a heart rises over one of them).
(() => {
  const stage = document.querySelector('.ig-stage');
  if (!stage) return;
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduce) return;
  const phone = stage.querySelector('.ig-phone');
  const tiles = [...stage.querySelectorAll('.ig-grid i')];
  const heart = stage.querySelector('.ig-heart');

  if (matchMedia('(pointer: fine)').matches) {
    let tx = 0, ty = 0, x = 0, y = 0, raf = 0;
    const loop = () => {
      x += (tx - x) * .08; y += (ty - y) * .08;
      phone.style.setProperty('--rx', (-y * 9).toFixed(2) + 'deg');
      phone.style.setProperty('--ry', (x * 12).toFixed(2) + 'deg');
      raf = Math.abs(tx - x) + Math.abs(ty - y) > .001 ? requestAnimationFrame(loop) : 0;
    };
    addEventListener('pointermove', e => {
      const r = stage.getBoundingClientRect();
      tx = Math.max(-1, Math.min(1, (e.clientX - (r.left + r.width / 2)) / (innerWidth / 2)));
      ty = Math.max(-1, Math.min(1, (e.clientY - (r.top + r.height / 2)) / (innerHeight / 2)));
      if (!raf) raf = requestAnimationFrame(loop);
    });
  }

  let last = -1;
  setInterval(() => {
    if (document.hidden || !tiles.length) return;
    let i; do { i = Math.floor(Math.random() * tiles.length); } while (i === last && tiles.length > 1);
    last = i;
    const tile = tiles[i];
    tile.classList.remove('is-lit'); void tile.offsetWidth; tile.classList.add('is-lit');
    if (heart && Math.random() < .6) {
      heart.style.left = (tile.offsetLeft + tile.offsetWidth / 2) + 'px';
      heart.style.top = (tile.offsetTop + tile.offsetHeight / 2) + 'px';
      heart.classList.remove('is-up'); void heart.offsetWidth; heart.classList.add('is-up');
    }
  }, 1700);
})();

// Live profile figures: read instagram.json (written by the sync job) on load and every
// minute after. A changed number counts up and flashes, so a new follower shows without reload.
(() => {
  const root = document.querySelector('.ig-screen');
  if (!root) return;
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const fmt = n => new Intl.NumberFormat(document.documentElement.lang === 'en' ? 'en' : 'de-DE').format(n);
  const shown = {};
  const count = (el, to) => {
    const from = shown[el.dataset.ig] ?? Number(el.textContent.replace(/\D/g, '')) ?? 0;
    shown[el.dataset.ig] = to;
    if (from === to) { el.textContent = fmt(to); return; }
    el.classList.remove('is-new'); void el.offsetWidth; el.classList.add('is-new');
    if (reduce) { el.textContent = fmt(to); return; }
    const t0 = performance.now(), d = 1200;
    const step = now => {
      const k = Math.min(1, (now - t0) / d), e = 1 - Math.pow(1 - k, 3);
      el.textContent = fmt(Math.round(from + (to - from) * e));
      if (k < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  };
  const load = async () => {
    try {
      const r = await fetch('instagram.json?ts=' + Date.now(), { cache: 'no-store' });
      if (!r.ok) return;
      const d = await r.json();
      for (const el of root.querySelectorAll('[data-ig]')) {
        const key = el.dataset.ig;
        if (['posts', 'followers', 'following'].includes(key) && Number.isFinite(d[key])) count(el, d[key]);
        else if (['handle', 'name', 'bio'].includes(key) && d[key]) el.textContent = d[key];
        else if (key === 'live') {
          // Only call it live when the sync job writes the file; otherwise state the date.
          const auto = d.sync === 'auto';
          const t = s => (window.lctT ? window.lctT(s) : s);
          const day = d.checked ? new Date(d.checked).toLocaleDateString(document.documentElement.lang === 'en' ? 'en-GB' : 'de-DE') : '';
          el.textContent = auto ? t('Live von Instagram') : `${t('Stand')} ${day}`;
          el.classList.toggle('is-auto', auto);
        }
      }
    } catch {}
  };
  // Start from zero once, so the figures visibly count up on arrival.
  if (!reduce) for (const el of root.querySelectorAll('[data-ig=posts],[data-ig=followers],[data-ig=following]')) { shown[el.dataset.ig] = 0; el.textContent = '0'; }
  load();
  addEventListener('lct-lang-change', load); // rewrite the date stamp in the new language
  setInterval(() => { if (!document.hidden) load(); }, 60000);
  document.addEventListener('visibilitychange', () => { if (!document.hidden) load(); });
})();
