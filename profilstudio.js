// Profile check: a fictional bakery profile in the Instagram style, drawn inside an iPhone screen.
// Every element marked [data-profile] gets its own copy. Each step turns one weak element into a strong
// one (class fix-<step> on the host); host.ps gives the page access (setFix, steps, openViewer).
// A small viewer plays a story, the highlights or a reel as they look before and after.
(() => {
const mount = host => {

  const STEPS = [
    ['avatar', 'Profilbild', 'Logo statt Schnappschuss: auch in der kleinsten Größe sofort erkennbar.'],
    ['name', 'Name und Schrift', 'Kurzer Name, eine Schrift: leicht zu finden und wirkt wie eine Marke.'],
    ['bio', 'Bio', 'Drei Zeilen: was Sie machen, wo, und was man als Nächstes tun soll.'],
    ['high', 'Highlights', 'Feste Themen statt Sammelsurium: Besucher finden sofort, was sie suchen.'],
    ['story', 'Storys', 'Jeden Tag eine Story: Der farbige Ring zeigt, dass es Neues gibt, und hält Sie in der Story-Leiste Ihrer Follower vorn.'],
    ['grid', 'Vorschaubilder', 'Ein Farbklima, eine Vorlage: Der Feed wirkt wie aus einem Guss.'],
    ['video', 'Reels', 'Ein Hook in der ersten Sekunde und Untertitel: Mehr Menschen schauen bis zum Ende, der Algorithmus zeigt das Reel weiter.']
  ];
  // How much each step adds to the (fictional) reach. Videos carry the most weight.
  const WEIGHT = { avatar: .07, name: .07, bio: .1, high: .06, story: .1, grid: .17, video: .43 };
  const REELS = [0, 3, 4, 6, 8];
  const METRICS = [
    ['reach', 'Erreichte Konten', 1240, 9800],
    ['plays', 'Videoaufrufe', 2900, 31500],
    ['visits', 'Profilaufrufe', 180, 1450],
    ['clicks', 'Link-Klicks', 6, 92]
  ];
  // Profile head per network: Instagram counts posts, TikTok counts likes.
  const PROFILE = {
    insta: [['Beiträge', 214, 241], ['Follower', 1208, 6940], ['Gefolgt', 1873, 318]],
    tiktok: [['Gefolgt', 412, 38], ['Follower', 870, 12400], ['Likes', 3100, 148000]]
  };
  // Reach card per network (reach, plays, visits, clicks): TikTok spreads further, sends fewer clicks.
  const NET_FACTOR = { insta: [1, 1, 1, 1], tiktok: [1.9, 2.6, .7, .5] };
  // Highlights before and after: [title, frames], a frame is [background, title, subline, link sticker]
  const HIGH = {
    good: [
      ['Brot', [['loaf', 'Dinkel-Sauerteig', '48 Stunden Teigruhe'], ['crumb', 'Roggen mit Kruste', 'Donnerstag und Samstag'], ['type', 'Brot der Woche', 'jeden Montag neu']]],
      ['Kuchen', [['cake', 'Apfelkuchen', 'nur am Wochenende'], ['type', 'Torten auf Bestellung', 'drei Tage Vorlauf']]],
      ['Team', [['hands', 'Lena, Bäckermeisterin', 'seit 2014 in der Backstube'], ['oven', 'Um 3 Uhr geht das Licht an', '']]],
      ['Bestellen', [['type', 'So bestellen Sie', 'Brot wählen, Abholtag nennen, fertig', true], ['loaf', 'Abholen ab 6 Uhr', 'direkt in der Backstube']]]
    ],
    bad: [
      ['Neu', [['bad', 'NEU!!!'], ['shot', 'Screenshot vom Aushang']]],
      ['2021', [['bad', 'Sommerfest 2021 🎉']]],
      ['Bilder', [['bad', '📷📷📷'], ['blur', '']]],
      ['Sonstiges', [['bad', '???']]]
    ]
  };
  const badTiles = ['murky', 'flyer', 'shot', 'bright', 'blur', 'meme', 'tilt', 'green', 'selfie'];
  const goodTiles = [
    ['loaf', ''], ['type', 'Brot der Woche'], ['crumb', ''],
    ['wheat', 'Ab 6 Uhr frisch'], ['hands', ''], ['type', 'Hinter dem Ofen'],
    ['crumb', ''], ['loaf', ''], ['wheat', 'Jetzt vorbestellen']
  ];
  const ttTitles = ['Sauerteig · Teil 1', 'Sauerteig · Teil 2', 'Sauerteig · Teil 3', 'Der erste Laib', 'Ofen um 4 Uhr', 'Brot der Woche', 'Team Kornblume', 'Kruste hören', 'Vorbestellen so'];
  const views = [412, 1103, 286, 734, 2051, 198, 567, 903, 341];
  const viewsTop = [6800, 9400, 3900, 12800, 24300, 2600, 8100, 15700, 5200];

  // Simple line icons in the style of the iOS apps (drawn here, no brand logos).
  const sv = (d, extra = '') => `<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" ${extra}>${d}</svg>`;
  const IC = {
    chev: sv('<path d="m6 9 6 6 6-6"/>'),
    plus: sv('<rect x="3" y="3" width="18" height="18" rx="5"/><path d="M12 8v8M8 12h8"/>'),
    menu: sv('<path d="M4 7h16M4 12h16M4 17h16"/>'),
    at: sv('<circle cx="12" cy="12" r="4"/><path d="M16 8v5a3 3 0 0 0 6 0v-1a10 10 0 1 0-4 8"/>'),
    addp: sv('<circle cx="9" cy="8" r="4"/><path d="M2 21a7 7 0 0 1 14 0M19 8v6M16 11h6"/>'),
    grid: sv('<rect x="3" y="3" width="18" height="18" rx="2"/><path d="M9 3v18M15 3v18M3 9h18M3 15h18"/>'),
    reels: sv('<rect x="3" y="3" width="18" height="18" rx="5"/><path d="M3 8h18M8 3l3 5M14 3l3 5"/><path d="m10 12 5 2.8-5 2.8z" fill="currentColor"/>'),
    tag: sv('<rect x="3" y="3" width="18" height="18" rx="3"/><circle cx="12" cy="10" r="3"/><path d="M6.5 21a6 6 0 0 1 11 0"/>'),
    home: sv('<path d="M3 10.5 12 3l9 7.5V21h-6v-6H9v6H3z"/>'),
    search: sv('<circle cx="11" cy="11" r="7"/><path d="m20 20-4-4"/>'),
    heart: sv('<path d="M12 20s-7-4.4-9.2-9A5 5 0 0 1 12 6a5 5 0 0 1 9.2 5c-2.2 4.6-9.2 9-9.2 9z"/>'),
    heartF: sv('<path d="M12 20s-7-4.4-9.2-9A5 5 0 0 1 12 6a5 5 0 0 1 9.2 5c-2.2 4.6-9.2 9-9.2 9z" fill="currentColor"/>'),
    bubble: sv('<path d="M20.5 12a8.5 8.5 0 1 1-3.4-6.8A8.4 8.4 0 0 1 20.5 12c0 1.6-.4 3.1-1.2 4.4l1.2 4.1-4.1-1.2"/>'),
    send: sv('<path d="M22 3 11 13M22 3l-7 18-4-8-8-4z"/>'),
    dots: sv('<circle cx="5" cy="12" r="1" fill="currentColor"/><circle cx="12" cy="12" r="1" fill="currentColor"/><circle cx="19" cy="12" r="1" fill="currentColor"/>'),
    cam: sv('<path d="M3 8h3l2-3h8l2 3h3v12H3z"/><circle cx="12" cy="13" r="4"/>'),
    bookmark: sv('<path d="M6 3h12v18l-6-5-6 5z"/>'),
    share: sv('<path d="M14 4l7 7-7 7v-4c-6 0-9 2-11 6 1-7 4-11 11-12z"/>'),
    repost: sv('<path d="M17 2l4 4-4 4M3 11V9a3 3 0 0 1 3-3h15M7 22l-4-4 4-4M21 13v2a3 3 0 0 1-3 3H3"/>'),
    friends: sv('<circle cx="9" cy="8" r="3.5"/><circle cx="17" cy="9" r="2.5"/><path d="M2.5 20a6.5 6.5 0 0 1 13 0M15 14.5a5 5 0 0 1 6.5 5"/>'),
    inbox: sv('<path d="M4 5h16v11H9l-5 4z"/>'),
    user: sv('<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>'),
    eye: sv('<path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>'),
    music: sv('<path d="M9 18V5l11-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="17" cy="16" r="3"/>')
  };
  const statusBar = `<div class="ps-status"><b>9:41</b><span class="ps-island"></span><span class="ps-sb">
      <svg viewBox="0 0 18 12" aria-hidden="true"><rect x="0" y="8" width="3" height="4" rx=".8"/><rect x="5" y="5.5" width="3" height="6.5" rx=".8"/><rect x="10" y="3" width="3" height="9" rx=".8"/><rect x="15" y="0" width="3" height="12" rx=".8"/></svg>
      <svg viewBox="0 0 16 12" aria-hidden="true"><path d="M8 11.5 5.6 9a3.4 3.4 0 0 1 4.8 0zM3.4 6.8a6.5 6.5 0 0 1 9.2 0l-1.4 1.4a4.5 4.5 0 0 0-6.4 0zM1.2 4.6a9.6 9.6 0 0 1 13.6 0l-1.4 1.4a7.6 7.6 0 0 0-10.8 0z"/></svg>
      <span class="ps-batt"><i></i></span></span></div>`;

  const tile = i => `
    <span class="ps-tile${REELS.includes(i) ? ' ps-reel' : ''}">
      <i class="ps-bad ps-b-${badTiles[i]}">${badTiles[i] === 'flyer' ? 'AKTION!!!' : badTiles[i] === 'meme' ? 'Montag…' : ''}</i>
      <i class="ps-good ps-g-${goodTiles[i][0]}"><em>${goodTiles[i][1]}</em><b class="ps-tt">${ttTitles[i]}</b></i>
      <small class="ps-views">▶ <span data-view="${i}">${views[i].toLocaleString('de-DE')}</span></small>
      <span class="ps-keep" aria-hidden="true"><i></i></span>
      <b class="ps-hook">Dein Brot hat Zeit verdient</b>
    </span>`;

  // Control panel and reach card: kept off the page, the profile check page drives the steps by scrolling.
  const panel = document.createElement('div');
  host.innerHTML = `
    <div class="ps-profile" aria-label="Fiktives Beispielprofil">
      <div class="ps-appbar">${statusBar}
      <div class="ps-topnav">
        <span class="ps-tt-only ps-ic">${IC.addp}</span>
        <p class="ps-handle"><span class="ps-bad">backstube_kornblume_official_2019</span><span class="ps-good">kornblume.backstube</span></p><span class="ps-ic ps-chev">${IC.chev}</span>
        <span class="ps-nav-r"><span class="ps-ig-only ps-ic">${IC.at}</span><span class="ps-ig-only ps-ic">${IC.plus}</span><span class="ps-tt-only ps-ic">${IC.eye}</span><span class="ps-ic">${IC.menu}</span></span>
      </div></div>
      <span class="ps-badge">Fiktives Beispiel</span>
      <div class="ps-head">
        <span class="ps-avatar-wrap" role="button" tabindex="0" aria-label="Story ansehen"><span class="ps-avatar"><i class="ps-bad"></i><i class="ps-good">K</i></span></span>
        <dl class="ps-stats">${PROFILE.insta.map(([label, a], i) => `<div><dt data-metric="p${i}">${a.toLocaleString('de-DE')}</dt><dd>${label}</dd></div>`).join('')}</dl>
      </div>
      <p class="ps-name"><span class="ps-bad">BACKSTUBE KORNBLUME 🥐🥐🥐</span><span class="ps-good">Backstube Kornblume</span></p>
      <p class="ps-cat"><span class="ps-bad">Persönlicher Blog</span><span class="ps-good">Bäckerei · Traunstein</span></p>
      <p class="ps-bio"><span class="ps-bad">Willkommen auf unserer Seite!!! 😍😍 Öffnungszeiten siehe Website. Like &amp; Follow 🙏 #bäckerei #lecker #food #instafood #traunstein #brot</span><span class="ps-good">Sauerteig, Zeit und Handwerk.<br>Täglich frisch ab 6 Uhr.</span></p>
      <p class="ps-link-line"><span>🔗 Brot vorbestellen</span></p>
      <p class="ps-btns"><span>Folgen</span><span>Nachricht</span><span class="ps-ig-only">Kontakt</span><span class="ps-btn-ic">${IC.addp}</span></p>
      <ul class="ps-high">
        ${[['Neu', 'Brot'], ['2021', 'Kuchen'], ['Bilder', 'Team'], ['Sonstiges', 'Bestellen']].map(([b, g], i) => `<li><span class="ps-ring"><i class="ps-bad ps-hb-${i}"></i><i class="ps-good">${['✦', '◐', '◇', '→'][i]}</i></span><small><span class="ps-bad">${b}</span><span class="ps-good">${g}</span></small></li>`).join('')}
      </ul>
      <div class="ps-tabs"><span class="is-on ps-ig-only">${IC.grid}</span><span class="ps-ig-only">${IC.reels}</span><span class="ps-ig-only">${IC.tag}</span>
        <span class="is-on ps-tt-only">${IC.grid}</span><span class="ps-tt-only">${IC.repost}</span><span class="ps-tt-only">${IC.bookmark}</span><span class="ps-tt-only">${IC.heart}</span></div>
      <div class="ps-grid">${badTiles.map((_, i) => tile(i)).join('')}</div>
      <div class="ps-bottombar"><p class="ps-badge-bar">Fiktives Beispielprofil</p>
      <nav class="ps-tabbar ps-ig-only" aria-hidden="true"><span>${IC.home}</span><span>${IC.search}</span><span>${IC.plus}</span><span>${IC.reels}</span><span class="ps-me"></span></nav>
      <nav class="ps-tabbar ps-tt-only" aria-hidden="true"><span>${IC.home}<small>Startseite</small></span><span>${IC.friends}<small>Freunde</small></span><span class="ps-tt-plus"><i>+</i></span><span>${IC.inbox}<small>Posteingang</small></span><span class="is-on">${IC.user}<small>Profil</small></span></nav>
      <span class="ps-homebar"></span></div>
      <div class="ps-viewer" hidden></div>
    </div>`;

  panel.innerHTML = `
    <div class="ps-controls">
      <div class="ps-net" role="group" aria-label="Ansicht">
        <button type="button" data-net="insta" aria-pressed="true">Insta</button><button type="button" data-net="tiktok" aria-pressed="false">TikTok</button>
      </div>
      <div class="ps-steps" role="group" aria-label="Änderungen">
        ${STEPS.map(([k, label]) => `<button type="button" data-fix="${k}" aria-pressed="false">${label}</button>`).join('')}
      </div>
      <div class="ps-all">
        <button type="button" class="ps-go">Alles verbessern</button><button type="button" class="ps-reset">Vorher</button>
      </div>
      <div class="ps-play" role="group" aria-label="Beispiele ansehen">
        <button type="button" data-play="story">▶ Story</button><button type="button" data-play="high">▶ Highlights</button><button type="button" data-play="reel">▶ Reel</button>
      </div>
      <p class="ps-why" aria-live="polite">Ein fiktives Profil, so wie wir es oft vorfinden. Tippen Sie auf eine Änderung.</p>
      <section class="ps-insights" aria-label="Reichweite, fiktive Werte">
        <p class="ps-ins-head"><span>Reichweite · 30 Tage</span><small>Fiktive Werte</small></p>
        <dl class="ps-metrics">${METRICS.map(([k, label, a]) => `<div><dt data-metric="${k}">${a.toLocaleString('de-DE')}</dt><dd>${label}</dd></div>`).join('')}</dl>
        <div class="ps-chart" aria-hidden="true">${Array.from({ length: 14 }, () => '<i></i>').join('')}</div>
        <p class="ps-keep-line"><span>Reels bis zum Ende angesehen</span><b class="ps-keep-val">18 %</b></p>
        <p class="ps-keep-line"><span>Aufrufe je Story</span><b data-metric="story">34</b></p>
        <p class="ps-keep-line"><span>Storys in 7 Tagen</span><b class="ps-story-n">0</b></p>
      </section>
    </div>`;

  // The profile is drawn at phone width and scaled to whichever screen it sits in.
  const profile = host.querySelector('.ps-profile');
  const screenEl = host.closest('.ps-screen');
  const isPhone = () => !!host.closest('.pc-iphone');
  const fit = () => {
    const z = host.clientWidth / 272;
    profile.style.zoom = String(z);
    // In the iPhone the app fills the whole screen, so the tab bar sits at the bottom edge.
    profile.style.minHeight = isPhone() && screenEl ? screenEl.clientHeight / z + 'px' : '';
  };
  if ('ResizeObserver' in window) { const ro = new ResizeObserver(fit); ro.observe(host); if (screenEl) ro.observe(screenEl); }
  fit();

  const root = host;
  const why = panel.querySelector('.ps-why');
  const t = s => (window.lctT ? window.lctT(s) : s);
  const calm = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
  const has = k => root.classList.contains('fix-' + k);
  let timers = [];

  const base = [3, 4, 3, 5, 4, 3, 4, 5, 3, 4, 4, 3, 5, 4];
  const shown = {};
  function count(el, to) {
    const key = el.dataset.metric || el.dataset.view;
    const from = (shown[key] ?? parseInt(el.textContent.replace(/\D/g, ''), 10)) || 0;
    shown[key] = to;
    const t0 = performance.now(), dur = calm() ? 0 : 900;
    const step = now => {
      const k = dur ? Math.min(1, (now - t0) / dur) : 1, e = 1 - Math.pow(1 - k, 3);
      el.textContent = Math.round(from + (to - from) * e).toLocaleString('de-DE');
      if (k < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }
  function update() {
    const score = STEPS.reduce((n, [k]) => n + (has(k) ? WEIGHT[k] : 0), 0);
    const curve = x => x * x * (3 - 2 * x);
    const net = root.dataset.net || 'insta', F = NET_FACTOR[net];
    METRICS.forEach(([k, , a, b], i) => count(panel.querySelector(`[data-metric="${k}"]`), Math.round((a + (b - a) * curve(score)) * F[i])));
    // Profile head: more followers as the profile gets better, a tidier following list; labels follow the network.
    PROFILE[net].forEach(([label, a, b], i) => {
      const el = root.querySelector(`[data-metric="p${i}"]`), to = Math.round(a + (b - a) * curve(score));
      el.nextElementSibling.textContent = t(label);
      if (to !== shown['p' + i] && shown['p' + i] !== undefined) { el.classList.remove('ps-bump'); void el.offsetWidth; el.classList.add('ps-bump'); }
      count(el, to);
    });
    const vid = has('video') ? 1 : 0, story = has('story') ? 1 : 0;
    root.querySelectorAll('[data-view]').forEach(el => {
      const i = +el.dataset.view, v = Math.min(1, score * .6 + vid * .55);
      count(el, Math.round(views[i] + (viewsTop[i] - views[i]) * curve(v)));
    });
    const keep = Math.round(18 + 46 * Math.min(1, vid * .8 + score * .25));
    root.style.setProperty('--keep', keep + '%');
    panel.querySelector('.ps-keep-val').textContent = keep + ' %';
    count(panel.querySelector('[data-metric="story"]'), Math.round(34 + 376 * curve(Math.min(1, story * .6 + score * .45))));
    panel.querySelector('.ps-story-n').textContent = story ? '7' : '0';
    panel.querySelectorAll('.ps-chart i').forEach((bar, i) => {
      bar.style.height = Math.round((base[i] / 5) * (22 + 78 * curve(score) * (0.35 + 0.65 * i / 13))) + '%';
    });
  }

  // Viewer for a story, the highlights or a reel, drawn on top of the profile.
  const viewer = host.querySelector('.ps-viewer');
  const STORY = {
    good: [
      { bg: 'oven', html: '<p class="ps-v-text">4:12 Uhr.<br>Der Ofen ist heiß.</p>' },
      { bg: 'loaf', html: '<div class="ps-poll"><p>Kruste oder weich?</p><span style="--p:72%">Kruste <b>72 %</b></span><span style="--p:28%">Weich <b>28 %</b></span></div>' },
      { bg: 'type', html: '<p class="ps-v-text">Brot der Woche:<br>Dinkel-Sauerteig</p><span class="ps-link">🔗 Vorbestellen</span>' }
    ],
    bad: [{ bg: 'bad', html: '<p class="ps-v-shout">HEUTE OFFEN!!! 😀😀</p>' }]
  };
  const reelHTML = (good, net) => {
    const tt = net === 'tiktok';
    const scenes = good
      ? `<div class="ps-r-scene ps-s-loaf"></div><div class="ps-r-scene ps-s-crumb"></div><div class="ps-r-scene ps-s-hands"></div>
         <p class="ps-cap" style="--at:0s">Dein Brot</p><p class="ps-cap" style="--at:2.3s">hat Zeit</p><p class="ps-cap" style="--at:4.6s">verdient.</p>
         <span class="ps-note is-ok" style="--at:.2s">✓ Hook in Sekunde 1</span><span class="ps-note is-ok" style="--at:2.4s">✓ Schnitt alle 2 Sekunden</span><span class="ps-note is-ok ps-note-last" style="--at:4.7s">✓ Untertitel, auch ohne Ton klar</span>`
      : `<div class="ps-r-scene ps-s-bad"></div><p class="ps-mumble">…also, hallo, äh, heute zeigen wir mal…</p>
         <span class="ps-note is-no" style="--at:.2s">✕ Drei Sekunden Anlauf</span><span class="ps-note is-no" style="--at:2.4s">✕ Verwackelt und dunkel</span><span class="ps-note is-no ps-note-last" style="--at:4.7s">✕ Keine Untertitel</span>`;
    const n = good ? (tt ? ['48,6K', '412', '2.903', '1.287'] : ['2.140', '86', '311']) : (tt ? ['23', '0', '1', '0'] : ['12', '0', '1']);
    const handle = good ? 'kornblume.backstube' : 'backstube_kornblume_…';
    const desc = good ? 'Warum unser Brot 48 Stunden ruht' : 'neues video 😅 #bäckerei #lecker #food #instafood';
    const top = tt
      ? `<p class="ps-r-top ps-r-top-tt"><span>Folge ich</span><b>Für dich</b><span class="ps-ic">${IC.search}</span></p>`
      : `<p class="ps-r-top"><b>Reels</b><span class="ps-ic">${IC.chev}</span><span class="ps-ic ps-r-cam">${IC.cam}</span></p>`;
    const rail = tt
      ? `<ul class="ps-rail ps-rail-tt"><li class="ps-rail-av"><span class="ps-v-av">${good ? 'K' : ''}</span><i>+</i></li><li>${IC.heartF}<b>${n[0]}</b></li><li>${IC.bubble}<b>${n[1]}</b></li><li>${IC.bookmark}<b>${n[2]}</b></li><li>${IC.share}<b>${n[3]}</b></li><li class="ps-disc"></li></ul>`
      : `<ul class="ps-rail"><li>${IC.heart}<b>${n[0]}</b></li><li>${IC.bubble}<b>${n[1]}</b></li><li>${IC.send}<b>${n[2]}</b></li><li>${IC.dots}</li><li class="ps-disc ps-disc-ig"></li></ul>`;
    const foot = tt
      ? `<div class="ps-r-foot"><b>${handle}</b><p>${desc}</p><small>${IC.music} <span>Originalton</span> · ${handle}</small></div>`
      : `<div class="ps-r-foot"><p class="ps-r-who"><span class="ps-v-av">${good ? 'K' : ''}</span><b>${handle}</b><span class="ps-follow">Folgen</span></p><p>${desc}</p><small>${IC.music} ${handle} · <span>Originalton</span></small></div>`;
    return `${scenes}${top}${rail}${foot}<span class="ps-r-scrub"><i></i></span>`;
  };
  const highFrame = ([bg, title, sub, link], good) => ({
    bg,
    html: good
      ? `<p class="ps-v-text">${title}${sub ? `<small>${sub}</small>` : ''}</p>${link ? '<span class="ps-link">🔗 Jetzt vorbestellen</span>' : ''}`
      : bg === 'shot' ? `<p class="ps-v-note">${title}</p>` : `<p class="ps-v-shout">${title}</p>`
  });
  const SAY = {
    story: ['So sieht eine Story aus, die man ansieht: frühes Bild, Umfrage, Link zum Bestellen.', 'Die letzte Story ist fünf Wochen alt. Wer gerade schaut, sieht nichts Neues.'],
    high: ['Feste Themen mit klaren Titeln: Wer neu auf das Profil kommt, findet in zwei Tipps Brot, Kuchen, Team und Bestellung. Wischen Sie zum nächsten Highlight.', 'Neu, 2021, Bilder, Sonstiges: Niemand weiß, was drinsteckt, also tippt niemand darauf. Wischen Sie zum nächsten Highlight.'],
    reel: ['Hook in der ersten Sekunde, Untertitel Wort für Wort: Auch ohne Ton schaut man bis zum Ende.', 'Langer Anlauf, kein Untertitel, verwackelt: Die meisten wischen nach zwei Sekunden weiter.']
  };
  const FIX_OF = { story: 'story', high: 'high', reel: 'video' };
  let vTimers = [], vNav = null;
  // Share of viewers still watching, second by second (fictional), ends at the card's 18 % / 64 %.
  const WATCH = { good: [100, 94, 88, 83, 77, 72, 68, 64], bad: [100, 70, 45, 32, 25, 21, 19, 18] };
  let vRaf = 0;
  function closeViewer() { vTimers.forEach(clearTimeout); vTimers = []; cancelAnimationFrame(vRaf); vNav = null; viewer.hidden = true; viewer.innerHTML = ''; }
  function watchMeter(good) {
    const box = document.createElement('p');
    box.className = 'ps-meter';
    box.innerHTML = '<span>Schauen noch zu</span><b>100 %</b><i><u></u></i>';
    viewer.append(box);
    const val = box.querySelector('b'), bar = box.querySelector('u'), pts = WATCH[good ? 'good' : 'bad'], t0 = performance.now();
    const tick = now => {
      const sec = Math.min(7, (now - t0) / 1000), i = Math.floor(sec), k = sec - i;
      const v = Math.round(pts[i] + ((pts[i + 1] ?? pts[i]) - pts[i]) * k);
      val.textContent = v + ' %'; bar.style.width = v + '%';
      box.classList.toggle('is-low', v < 40);
      if (sec < 7 && !viewer.hidden) vRaf = requestAnimationFrame(tick);
    };
    vRaf = requestAnimationFrame(tick);
  }
  function openViewer(kind, start = 0, forceGood) {
    closeViewer();
    const good = forceGood ?? has(FIX_OF[kind]);
    const groups = kind === 'story' ? [{ frames: STORY[good ? 'good' : 'bad'] }]
      : kind === 'reel' ? [{ frames: [{ reel: reelHTML(good, root.dataset.net) }] }]
      : HIGH[good ? 'good' : 'bad'].map(([name, fr]) => ({ name, frames: fr.map(f => highFrame(f, good)) }));
    const dur = kind === 'reel' ? 7000 : kind === 'story' ? 3400 : 3000;
    viewer.className = `ps-viewer ps-v-${kind} ${good ? 'is-good' : 'is-bad'}`;
    viewer.style.setProperty('--dur', dur + 'ms');
    viewer.innerHTML = `
      <div class="ps-v-stage"></div>
      <div class="ps-v-bars"></div>
      <p class="ps-v-top"><span class="ps-v-av">${good ? 'K' : ''}</span><b>${good ? 'kornblume.backstube' : 'backstube_kornblume_…'}</b><small class="ps-v-when"></small><span class="ps-ic ps-v-dots">${IC.dots}</span><span class="ps-v-x" role="button" tabindex="0" aria-label="Schließen">×</span></p>
      <p class="ps-v-ctl"><span class="ps-v-ab"><span role="button" tabindex="0" data-ab="0" aria-pressed="${!good}">Vorher</span><span role="button" tabindex="0" data-ab="1" aria-pressed="${good}">Nachher</span></span><span class="ps-v-tag">Fiktives Beispiel</span></p>
      ${kind === 'reel' ? '' : `<p class="ps-v-reply"><span>Nachricht senden …</span><span class="ps-ic">${IC.heart}</span><span class="ps-ic">${IC.send}</span></p>`}`;
    viewer.hidden = false;
    const sc = host.closest('.ps-screen');
    // Fit the viewer to what the device screen shows, at most 9:16.
    const z = parseFloat(profile.style.zoom) || 1, phone = isPhone();
    const off = phone ? profile.querySelector('.ps-status').offsetHeight : 0;
    viewer.style.top = off + 'px';
    viewer.style.height = sc ? (phone ? sc.clientHeight / z - off : Math.min(profile.offsetWidth * 19.5 / 9, (sc.clientHeight - 12) / z)) + 'px' : '';
    if (sc) sc.scrollTo({ top: sc.scrollTop + profile.getBoundingClientRect().top - sc.getBoundingClientRect().top - (phone ? 0 : 6), behavior: calm() ? 'auto' : 'smooth' });
    why.textContent = t(SAY[kind][good ? 0 : 1]);
    const stage = viewer.querySelector('.ps-v-stage'), bars = viewer.querySelector('.ps-v-bars'), when = viewer.querySelector('.ps-v-when');
    let g = 0, f = 0;
    const go = (gi, fi, dir) => {
      if (gi >= groups.length) return closeViewer();
      g = Math.max(0, gi); f = gi < 0 ? 0 : fi;
      const grp = groups[g], fr = grp.frames[f];
      bars.innerHTML = grp.frames.map((_, j) => `<i class="${j < f ? 'done' : j === f ? 'on' : ''}"><b></b></i>`).join('');
      when.textContent = kind === 'high' ? t(grp.name) : kind === 'story' ? (good ? 'vor 2 Std.' : 'vor 5 Wo.') : 'Reel';
      stage.innerHTML = fr.reel || `<div class="ps-v-bg ps-s-${fr.bg}"></div>${fr.html}`;
      stage.classList.remove('ps-from-l', 'ps-from-r');
      if (dir && !calm()) { void stage.offsetWidth; stage.classList.add(dir > 0 ? 'ps-from-r' : 'ps-from-l'); }
      const last = g === groups.length - 1 && f === grp.frames.length - 1;
      vTimers.forEach(clearTimeout); vTimers = [setTimeout(next, dur + (last ? 600 : 0))];
    };
    const next = () => (f + 1 < groups[g].frames.length ? go(g, f + 1) : go(g + 1, 0, 1));
    const prev = () => (f > 0 ? go(g, f - 1) : go(g - 1, 0, -1));
    vNav = { kind, next, prev, jump: d => (g + d < 0 ? go(0, 0) : go(g + d, 0, d)), group: () => g };
    go(start, 0);
    if (kind === 'reel') watchMeter(good);
  }
  // Tap right or left to step, swipe to jump to the next or previous highlight.
  let down = null;
  viewer.addEventListener('pointerdown', e => { down = { x: e.clientX, y: e.clientY }; });
  viewer.addEventListener('pointerup', e => {
    if (!down || !vNav) return;
    const dx = e.clientX - down.x, dy = e.clientY - down.y; down = null;
    if (e.target.closest('.ps-v-x')) return closeViewer();
    const ab = e.target.closest('[data-ab]');
    if (ab) return openViewer(vNav.kind, vNav.group(), ab.dataset.ab === '1');
    if (Math.abs(dx) > 30 && Math.abs(dx) > Math.abs(dy)) return vNav.jump(dx < 0 ? 1 : -1);
    const r = viewer.getBoundingClientRect();
    (e.clientX - r.left < r.width / 3 ? vNav.prev : vNav.next)();
  });
  host.addEventListener('click', e => {
    if (e.target.closest('.ps-viewer')) return;
    const hl = e.target.closest('.ps-high li');
    if (e.target.closest('.ps-avatar-wrap')) openViewer('story');
    else if (hl) openViewer('high', [...hl.parentNode.children].indexOf(hl));
    else if (e.target.closest('.ps-reel') || (root.dataset.net === 'tiktok' && e.target.closest('.ps-tile'))) openViewer('reel');
  });
  host.addEventListener('keydown', e => {
    if (vNav && (e.key === 'ArrowRight' || e.key === 'ArrowLeft')) { e.preventDefault(); return (e.key === 'ArrowRight' ? vNav.next : vNav.prev)(); }
    if (e.key === 'Escape' && vNav) return closeViewer();
    if (e.key !== 'Enter' && e.key !== ' ') return;
    const ab = e.target.closest('[data-ab]');
    if (ab && vNav) { e.preventDefault(); openViewer(vNav.kind, vNav.group(), ab.dataset.ab === '1'); }
    else if (e.target.closest('.ps-v-x')) { e.preventDefault(); closeViewer(); }
    else if (e.target.closest('.ps-avatar-wrap')) { e.preventDefault(); openViewer('story'); }
  });
  panel.querySelectorAll('[data-play]').forEach(b => b.addEventListener('click', () => openViewer(b.dataset.play)));

  function setFix(key, on, quiet) {
    root.classList.toggle('fix-' + key, on);
    panel.querySelector(`[data-fix="${key}"]`).setAttribute('aria-pressed', String(on));
    if (!quiet) why.textContent = on ? t(STEPS.find(s => s[0] === key)[2]) : t('Wieder wie vorher.');
    update();
  }
  panel.querySelectorAll('[data-fix]').forEach(b => b.addEventListener('click', () => {
    timers.forEach(clearTimeout); timers = []; closeViewer();
    setFix(b.dataset.fix, b.getAttribute('aria-pressed') !== 'true');
  }));
  panel.querySelector('.ps-go').addEventListener('click', () => {
    timers.forEach(clearTimeout); timers = []; closeViewer();
    const todo = STEPS.filter(([k]) => !has(k));
    const gap = calm() ? 0 : 650;
    todo.forEach(([k], i) => timers.push(setTimeout(() => setFix(k, true), i * gap)));
    if (!todo.length) why.textContent = t('Alles verbessert. So wirkt ein Profil, das Anfragen bringt.');
  });
  panel.querySelector('.ps-reset').addEventListener('click', () => {
    timers.forEach(clearTimeout); timers = []; closeViewer();
    STEPS.forEach(([k]) => setFix(k, false, true));
    why.textContent = t('Ein fiktives Profil, so wie wir es oft vorfinden. Tippen Sie auf eine Änderung.');
  });
  panel.querySelectorAll('[data-net]').forEach(b => b.addEventListener('click', () => {
    if (root.dataset.net === b.dataset.net) return;
    root.dataset.net = b.dataset.net;
    panel.querySelectorAll('[data-net]').forEach(x => x.setAttribute('aria-pressed', String(x === b)));
    update();
  }));
  root.dataset.net = 'insta';
  if (host.dataset.profile === 'nachher') STEPS.forEach(([k]) => setFix(k, true, true));
  update();
  host.ps = { steps: STEPS, setFix, has, openViewer, closeViewer, fit };
};
document.querySelectorAll('[data-profile]').forEach(mount);
})();
