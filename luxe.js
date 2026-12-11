// LCT luxury layer (proposal): intro curtain, cursor light, card spotlight.
(() => {
  const root = document.documentElement;
  root.classList.add('luxe');
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const isHistory = /geschichte\.html$/.test(location.pathname);
  const historyEnter = isHistory && !reduce;
  if (historyEnter) {
    root.classList.add('luxe-history-enter');
    // The history page brings its own entrance, so no second intro.
    try { sessionStorage.setItem('lct.luxe.intro', '1'); } catch {}
    setTimeout(() => root.classList.remove('luxe-history-enter'), 3200);
  }

  // Arrival back from the history page: the veil opens downwards, the monogram flies into the header.
  let historyReturn = false;
  try { historyReturn = !isHistory && !reduce && sessionStorage.getItem('lct.luxe.return') === '1'; sessionStorage.removeItem('lct.luxe.return'); } catch {}
  if (historyReturn) {
    root.classList.add('luxe-history-return');
    setTimeout(() => root.classList.remove('luxe-history-return', 'luxe-return-fly'), 2600);
    document.addEventListener('DOMContentLoaded', () => {
      const logo = document.createElement('img');
      logo.className = 'luxe-return-logo';
      logo.src = 'assets/lct-logo.png';
      logo.alt = '';
      logo.setAttribute('aria-hidden', 'true');
      document.body.append(logo);
      root.classList.add('luxe-return-fly');
      const from = logo.getBoundingClientRect();
      const target = document.querySelector('.site-header .brand-icon');
      const to = target?.getBoundingClientRect();
      const visible = to && to.width && to.bottom > 0 && to.top < innerHeight;
      const end = visible
        ? { transform: `translate(${to.left + to.width / 2 - (from.left + from.width / 2)}px, ${to.top + to.height / 2 - (from.top + from.height / 2)}px) scale(${to.width / from.width})`, opacity: 0 }
        : { transform: 'translateY(-2rem) scale(.6)', opacity: 0 };
      const fly = logo.animate([
        { transform: 'none', opacity: 1, offset: 0 },
        { transform: 'none', opacity: 1, offset: .18 },
        { ...end, opacity: 1, offset: .88 },
        end
      ], { duration: 1500, easing: 'cubic-bezier(.65, 0, .25, 1)', fill: 'forwards' });
      fly.finished.then(() => logo.remove(), () => logo.remove());
    });
  }

  // Intro curtain: once per tab session.
  if (!reduce && !sessionStorage.getItem('lct.luxe.intro')) {
    const intro = document.createElement('div');
    intro.className = 'luxe-intro';
    intro.setAttribute('aria-hidden', 'true');
    intro.innerHTML = '<img src="assets/lct-logo.png" alt=""><i></i>';
    document.addEventListener('DOMContentLoaded', () => document.body.prepend(intro));
    setTimeout(() => intro.classList.add('done'), 1500);
    setTimeout(() => intro.remove(), 2900);
    try { sessionStorage.setItem('lct.luxe.intro', '1'); } catch {}
  }

  // Page transition into and out of the history page: a dark veil with the monogram.
  function veilTo(href) {
    const veil = document.createElement('div');
    veil.className = 'luxe-veil';
    veil.setAttribute('aria-hidden', 'true');
    veil.innerHTML = '<img src="assets/lct-logo.png" alt=""><i></i>';
    // Leaving the history page: the veil drops from above and the home page answers with its own entrance.
    if (isHistory) {
      veil.classList.add('back');
      try { sessionStorage.setItem('lct.luxe.return', '1'); } catch {}
    }
    document.body.append(veil);
    requestAnimationFrame(() => requestAnimationFrame(() => veil.classList.add('on')));
    setTimeout(() => location.assign(href), 720);
  }
  addEventListener('pageshow', e => { if (e.persisted) document.querySelectorAll('.luxe-veil').forEach(v => v.remove()); });
  document.addEventListener('click', e => {
    if (reduce || e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    const a = e.target.closest('a[href]');
    if (!a || a.target === '_blank' || a.hasAttribute('download')) return;
    const url = new URL(a.href, location.href);
    if (url.origin !== location.origin) return;
    const toHistory = /geschichte\.html$/.test(url.pathname);
    const samePage = url.pathname === location.pathname;
    if (samePage || !(toHistory || isHistory)) return;
    e.preventDefault();
    e.stopImmediatePropagation();
    veilTo(url.href);
  }, true);

  // Designstudio: show the current choice next to each group title.
  function labelChoices() {
    for (const field of document.querySelectorAll('#design-controls fieldset')) {
      const legend = field.querySelector('legend');
      if (!legend) continue;
      let current = legend.querySelector('.luxe-current');
      if (!current) { current = document.createElement('em'); current.className = 'luxe-current'; legend.append(current); }
      const pressed = field.querySelector('button[aria-pressed=true]');
      const custom = field.querySelector('.custom-color.active');
      const name = custom ? 'Eigene Farbe' : pressed ? [...pressed.childNodes].filter(n => n.nodeType === 3).map(n => n.textContent).join('').trim() : '';
      current.textContent = name;
    }
    for (const b of document.querySelectorAll('#design-controls button[data-group=palette]')) b.title = b.textContent;
  }
  addEventListener('lct-design-change', labelChoices);
  addEventListener('lct-lang-change', labelChoices);

  document.addEventListener('DOMContentLoaded', () => {
    labelChoices();
    if (reduce || !matchMedia('(pointer: fine)').matches) return;
    const light = document.createElement('div');
    light.className = 'luxe-light';
    document.body.append(light);
    const hero = document.querySelector('.hero-band');
    let frame = 0, x = 0, y = 0;
    addEventListener('pointermove', e => {
      x = e.clientX; y = e.clientY;
      if (!frame) frame = requestAnimationFrame(() => {
        light.style.setProperty('--lx', x + 'px');
        light.style.setProperty('--ly', y + 'px');
        const r = hero?.getBoundingClientRect();
        light.classList.toggle('on', !!r && y >= r.top && y <= r.bottom);
        frame = 0;
      });
    }, { passive: true });

    for (const card of document.querySelectorAll('.service-card')) {
      card.addEventListener('pointermove', e => {
        const r = card.getBoundingClientRect();
        card.style.setProperty('--mx', (e.clientX - r.left) + 'px');
        card.style.setProperty('--my', (e.clientY - r.top) + 'px');
      });
    }
  });

  // Boutique strip above the header and gentle reveal on scroll.
  document.addEventListener('DOMContentLoaded', () => {
    const header = document.querySelector('.site-header');
    if (header && !document.querySelector('.luxe-announce')) {
      const bar = document.createElement('div');
      bar.className = 'luxe-announce';
      bar.innerHTML = '<span>Atelier für Social Media</span><b class="hide-sm">✦</b><span class="hide-sm">Erstgespräche nach Vereinbarung</span>';
      header.before(bar);
    }
    const items = document.querySelectorAll('.luxe-reveal');
    if (reduce || !('IntersectionObserver' in window)) { items.forEach(el => el.classList.add('is-in')); return; }
    const io = new IntersectionObserver(entries => {
      for (const e of entries) if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target); }
    }, { threshold: .12, rootMargin: '0px 0px -6% 0px' });
    items.forEach(el => io.observe(el));
  });
})();
