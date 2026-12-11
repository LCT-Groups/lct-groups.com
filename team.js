const profile = document.querySelector('.atelier-profile-inner');
if (profile && 'IntersectionObserver' in window) {
  const reveal = new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (entry.isIntersecting) {
        entry.target.classList.add('revealed');
        reveal.unobserve(entry.target);
      }
    }
  }, { threshold: 0.12 });
  reveal.observe(profile);
  profile.querySelectorAll('p, h2, h3, a').forEach(element => reveal.observe(element));
}

// Easter egg: a click on "der Marke" draws a stage curtain. Through the gap one reads
// "Coming soon". The curtain sways on its own, follows the pointer and billows on click,
// but it never opens.
(() => {
  const trigger = document.querySelector('#team-title em');
  if (!trigger) return;
  const t = s => (window.lctT ? window.lctT(s) : s);
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  trigger.classList.add('curtain-trigger');
  trigger.setAttribute('role', 'button');
  trigger.tabIndex = 0;

  let overlay = null, raf = 0, lastFocus = null;
  const STRIPS = 14;

  function build() {
    overlay = document.createElement('div');
    overlay.className = 'curtain-egg';
    overlay.setAttribute('role', 'dialog');
    overlay.setAttribute('aria-modal', 'true');
    overlay.setAttribute('aria-label', 'Coming soon');
    const strips = Array.from({ length: STRIPS }, () => '<i></i>').join('');
    overlay.innerHTML = `
      <div class="curtain-behind" aria-hidden="true"><p class="curtain-soon">Coming soon</p></div>
      <div class="curtain-panel curtain-left" aria-hidden="true">${strips}</div>
      <div class="curtain-panel curtain-right" aria-hidden="true">${strips}</div>
      <p class="curtain-note">${t('Noch nicht. Aber bald.')}</p>
      <button type="button" class="curtain-close">${t('Schließen')}</button>`;
    // The site's own header stays visible: the curtain hangs directly below it.
    const header = document.querySelector('.site-header');
    overlay.style.top = header ? Math.max(0, Math.round(header.getBoundingClientRect().bottom)) + 'px' : '0';
    document.body.append(overlay);
    overlay.querySelector('.curtain-close').addEventListener('click', close);
    overlay.tabIndex = -1;
    return overlay;
  }

  function open() {
    if (overlay) return;
    lastFocus = document.activeElement;
    build();
    document.documentElement.style.overflow = 'hidden';
    requestAnimationFrame(() => overlay.classList.add('is-open'));
    overlay.querySelector('.curtain-close').focus({ preventScroll: true });
    animate();
  }

  function close() {
    if (!overlay) return;
    const el = overlay;
    overlay = null;
    cancelAnimationFrame(raf);
    el.classList.remove('is-open');
    document.documentElement.style.overflow = '';
    setTimeout(() => el.remove(), 700);
    if (lastFocus) lastFocus.focus({ preventScroll: true });
  }

  function animate() {
    const left = [...overlay.querySelectorAll('.curtain-left i')];
    const right = [...overlay.querySelectorAll('.curtain-right i')];
    const panels = overlay.querySelectorAll('.curtain-panel');
    let energy = 0, px = -1, kick = 0;
    overlay.addEventListener('pointermove', e => { px = e.clientX / innerWidth; });
    overlay.addEventListener('pointerleave', () => { px = -1; });
    overlay.addEventListener('pointerdown', e => {
      if (e.target.closest('.curtain-close')) return;
      energy = Math.min(energy + 1, 3);
      kick = e.clientX / innerWidth < .5 ? -1 : 1;
      overlay.classList.remove('is-rustle'); void overlay.offsetWidth; overlay.classList.add('is-rustle');
    });
    if (reduce) return;
    const start = performance.now();
    const frame = now => {
      if (!overlay) return;
      const s = (now - start) / 1000;
      energy *= 0.982;
      const amp = 1.1 + energy * 3.2;             // degrees of sway at the inner edge
      const speed = 1 + energy * .9;
      // The gap breathes but stays a slit: between about 3.6rem and 6.8rem.
      const gap = 5.2 + Math.sin(s * .8) * .5 + Math.sin(s * 2.3 * speed) * .35 * energy;
      for (const p of panels) p.style.setProperty('--gap', gap.toFixed(2) + 'rem');
      const swing = (strips, side) => strips.forEach((el, i) => {
        // i counts from the outer edge (0) to the inner edge (STRIPS - 1)
        const k = side < 0 ? i : STRIPS - 1 - i;
        const w = .25 + .75 * (k / (STRIPS - 1));
        const pos = side < 0 ? i / (2 * STRIPS) : .5 + (STRIPS - 1 - k) / (2 * STRIPS);
        let push = 0;
        if (px >= 0) { const d = pos - px; push = Math.exp(-(d * d) / .006) * Math.sign(d || 1) * 2.4; }
        const wave = Math.sin(s * 1.3 * speed + k * .55) * amp * w
          + Math.sin(s * .55 + k * 1.7) * .6 * w
          + kick * energy * 1.4 * w * Math.sin(s * 5 + k * .3);
        el.style.transform = `skewX(${(wave * side + push).toFixed(3)}deg)`;
      });
      swing(left, -1);
      swing(right, 1);
      raf = requestAnimationFrame(frame);
    };
    raf = requestAnimationFrame(frame);
  }

  document.addEventListener('keydown', e => {
    if (!overlay) return;
    if (e.key === 'Escape') { e.preventDefault(); close(); }
    else if (e.key === 'Tab') { e.preventDefault(); overlay.querySelector('.curtain-close').focus(); }
  });
  trigger.addEventListener('click', open);
  trigger.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); open(); } });
})();
