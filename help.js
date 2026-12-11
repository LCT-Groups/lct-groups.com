// Help phone: a small iPhone 14 Pro Max in the lower right corner. A click lets it grow,
// but only within the lower part of the screen, and shows a short help chat.
(() => {
  const t = s => (window.lctT ? window.lctT(s) : s);
  const onHome = /(^\/$|index\.html$)/.test(location.pathname);
  const home = onHome ? '' : 'index.html';

  // Answers only repeat what the website itself says.
  const TOPICS = [
    { q: 'Was bietet LCT an?', a: 'Social Media aus einer Hand: Positionierung, Content-Produktion, Storys und Reels sowie Social Ads.', link: [home + '#leistungen', 'Leistungen ansehen'] },
    { q: 'Wie läuft ein Projekt ab?', a: 'In drei Schritten: Wir hören zu, Sie sehen einen Entwurf, dann setzen wir um. Auf Wunsch begleiten wir Sie danach Monat für Monat.', link: [home + '#ablauf', 'Zum Ablauf'] },
    { q: 'Was kostet das?', a: 'Jedes Angebot wird auf Ihr Vorhaben zugeschnitten. Die Preise nennen wir nach einem ersten Gespräch.', link: [home + '#projekt', 'Gespräch anfragen'] },
    { q: 'Projekt oder Abonnement?', a: 'Beides ist möglich: als abgeschlossenes Projekt oder im Abonnement mit laufender Betreuung.', link: [home + '#mandate', 'Mandate ansehen'] },
    { q: 'Wo sitzt LCT?', a: 'Das Atelier ist in Traunstein im Chiemgau. Erstgespräche gibt es nach Vereinbarung.', link: ['team.html', 'Den Gründer kennenlernen'] },
  ];

  let root, chat, open = false, lastFocus = null;

  function bubble(text, who) {
    const b = document.createElement('p');
    b.className = 'help-bubble ' + (who === 'me' ? 'is-me' : 'is-lct');
    b.textContent = text;
    chat.append(b);
    chat.scrollTo({ top: chat.scrollHeight, behavior: 'smooth' });
    return b;
  }

  function answer(topic) {
    bubble(t(topic.q), 'me');
    const typing = document.createElement('p');
    typing.className = 'help-bubble is-lct is-typing';
    typing.innerHTML = '<i></i><i></i><i></i>';
    typing.setAttribute('aria-label', t('LCT schreibt'));
    chat.append(typing);
    chat.scrollTo({ top: chat.scrollHeight, behavior: 'smooth' });
    setTimeout(() => {
      typing.remove();
      bubble(t(topic.a), 'lct');
      if (topic.link) {
        const a = document.createElement('a');
        a.className = 'help-link';
        a.href = topic.link[0];
        a.textContent = t(topic.link[1]);
        a.addEventListener('click', () => setOpen(false));
        chat.append(a);
        chat.scrollTo({ top: chat.scrollHeight, behavior: 'smooth' });
      }
    }, matchMedia('(prefers-reduced-motion: reduce)').matches ? 0 : 900);
  }

  function render() {
    root.querySelector('.help-title').textContent = t('LCT Hilfe');
    root.querySelector('.help-status').textContent = t('Antwortet sofort');
    root.querySelector('.help-toggle').setAttribute('aria-label', open ? t('Hilfe schließen') : t('Hilfe öffnen'));
    root.querySelector('.help-close').setAttribute('aria-label', t('Hilfe schließen'));
    root.querySelector('.help-mini').textContent = t('Hilfe');
    chat.innerHTML = '';
    bubble(t('Willkommen bei LCT. Wobei dürfen wir Ihnen helfen?'), 'lct');
    const chips = root.querySelector('.help-chips');
    chips.innerHTML = '';
    for (const topic of TOPICS) {
      const b = document.createElement('button');
      b.type = 'button';
      b.textContent = t(topic.q);
      b.addEventListener('click', () => answer(topic));
      chips.append(b);
    }
  }

  function setOpen(value) {
    open = value;
    root.classList.toggle('is-open', open);
    root.querySelector('.help-toggle').setAttribute('aria-expanded', String(open));
    root.querySelector('.help-toggle').setAttribute('aria-label', open ? t('Hilfe schließen') : t('Hilfe öffnen'));
    root.querySelector('.help-panel').inert = !open;
    if (open) {
      lastFocus = document.activeElement;
      setTimeout(() => root.querySelector('.help-chips button')?.focus({ preventScroll: true }), 450);
    } else if (lastFocus && root.contains(document.activeElement)) {
      root.querySelector('.help-toggle').focus({ preventScroll: true });
    }
  }

  function build() {
    root = document.createElement('aside');
    root.className = 'help-phone';
    root.setAttribute('aria-label', 'Hilfe');
    root.innerHTML = `
      <button type="button" class="help-toggle" aria-expanded="false" aria-controls="help-panel"><span class="help-mini"></span></button>
      <div class="help-body" aria-hidden="true"><span class="help-island"></span><span class="help-btn help-btn-l1"></span><span class="help-btn help-btn-l2"></span><span class="help-btn help-btn-r"></span></div>
      <div class="help-panel" id="help-panel" role="dialog" aria-label="LCT Hilfe" inert>
        <header class="help-head">
          <span class="help-avatar" aria-hidden="true"></span>
          <span class="help-who"><strong class="help-title"></strong><small class="help-status"></small></span>
          <button type="button" class="help-close">×</button>
        </header>
        <div class="help-chat" aria-live="polite"></div>
        <div class="help-chips"></div>
      </div>`;
    document.body.append(root);
    chat = root.querySelector('.help-chat');
    root.querySelector('.help-toggle').addEventListener('click', () => setOpen(!open));
    root.querySelector('.help-close').addEventListener('click', () => setOpen(false));
    document.addEventListener('keydown', e => { if (open && e.key === 'Escape') setOpen(false); });
    document.addEventListener('pointerdown', e => { if (open && !root.contains(e.target)) setOpen(false); });
    addEventListener('lct-lang-change', render);
    render();
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', build);
  else build();
})();
