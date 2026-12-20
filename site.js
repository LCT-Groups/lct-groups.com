const form = document.getElementById('project-form');
const service = document.getElementById('project-service');
const message = document.getElementById('project-message');
const address = document.querySelector('.contact-email').getAttribute('href');

const notebook = document.querySelector('.notebook-art');
if (notebook) {
const lidButton = notebook.querySelector('.notebook-toggle');
const screen = notebook.querySelector('#company-story');
const readingHint = notebook.querySelector('.display-scroll-hint');
function updateReadingHint() {
  readingHint.hidden = screen.inert || screen.scrollHeight - screen.clientHeight - screen.scrollTop < 3;
}
screen.addEventListener('scroll', updateReadingHint, { passive: true });
if ('ResizeObserver' in window) new ResizeObserver(updateReadingHint).observe(screen);
function setNotebookOpen(open) {
  notebook.classList.toggle('is-open', open);
  screen.inert = !open;
  updateReadingHint();
  screen.setAttribute('aria-hidden', String(!open));
  lidButton.setAttribute('aria-expanded', String(open));
  lidButton.textContent = deviceLabel(open);
}

// Device choice: MacBook, iPad or iPhone. The same screen, a different body.
const devices = {
  macbook: { name: 'MacBook', open: 'öffnen', close: 'schließen' },
  ipad: { name: 'iPad', open: 'entsperren', close: 'sperren' },
  iphone: { name: 'iPhone', open: 'entsperren', close: 'sperren' }
};
const deviceSwitch = notebook.querySelector('.device-switch');
let device = 'macbook';
try { if (devices[sessionStorage.getItem('lct.device')]) device = sessionStorage.getItem('lct.device'); } catch {}
function deviceLabel(open) {
  const d = devices[device];
  return open ? `${d.name} ${d.close}` : `Designstudio · ${d.name} ${d.open}`;
}
function setDevice(next) {
  device = next;
  notebook.dataset.device = next;
  try { sessionStorage.setItem('lct.device', next); } catch {}
  for (const b of deviceSwitch?.querySelectorAll('button') || []) b.setAttribute('aria-pressed', String(b.dataset.device === next));
  lidButton.textContent = deviceLabel(notebook.classList.contains('is-open'));
  updateReadingHint();
}
if (deviceSwitch) {
  deviceSwitch.hidden = false;
  deviceSwitch.addEventListener('click', event => {
    const b = event.target.closest('button[data-device]');
    if (!b || b.getAttribute('aria-pressed') === 'true') return;
    const next = b.dataset.device;
    for (const x of deviceSwitch.querySelectorAll('button')) x.setAttribute('aria-pressed', String(x === b));
    setDevice(next); // the body morphs in CSS (luxe.css, Morph)
  });
}
notebook.dataset.device = device;

setNotebookOpen(false);
setDevice(device);
lidButton.hidden = false;
lidButton.addEventListener('click', () => setNotebookOpen(!notebook.classList.contains('is-open')));
notebook.querySelector('.lock-screen')?.addEventListener('click', () => setNotebookOpen(true));

// iPad and iPhone lock themselves once the visitor scrolls on past the device.
if ('IntersectionObserver' in window) {
  new IntersectionObserver(([entry]) => {
    if (device === 'macbook' || !notebook.classList.contains('is-open')) return;
    if (entry.intersectionRatio < 0.6 && entry.boundingClientRect.top < 0) setNotebookOpen(false);
  }, { threshold: [0, 0.2, 0.4, 0.6, 0.8, 1] }).observe(notebook.querySelector('.display-bezel'));
}

}

form.hidden = false;

document.querySelectorAll('[data-service]').forEach((link) => {
  link.addEventListener('click', event => {
    if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    service.value = link.dataset.service;
    if (link.hash === '#project-form') {
      event.preventDefault();
      history.pushState(null, '', link.href);
      form.scrollIntoView({ block: 'start' });
      message.focus({ preventScroll: true });
    }
  });
});

message.addEventListener('input', () => {
  message.setCustomValidity('');
});

form.addEventListener('submit', (event) => {
  event.preventDefault();

  const project = message.value.trim();
  if (!project) {
    message.setCustomValidity((window.lctT || (t => t))('Beschreiben Sie bitte kurz Ihr Vorhaben.'));
    message.reportValidity();
    return;
  }

  const text = project.replace(/\r?\n/g, '\r\n');
  const label = service.selectedOptions[0]?.textContent.trim() || service.value;
  const open = service.value === 'Noch offen';
  const english = window.lctLang?.() === 'en';
  const subject = encodeURIComponent(english ? `Project enquiry – ${label}` : `Projektanfrage – ${label}`);
  const body = encodeURIComponent(english
    ? `Hello LCT,\r\n\r\nI am interested in ${open ? 'working with you' : label}.\r\n\r\n${text}\r\n\r\nBest regards\r\n`
    : `Hallo LCT,\r\n\r\nich interessiere mich für ${open ? 'eine Zusammenarbeit' : label}.\r\n\r\n${text}\r\n\r\nViele Grüße\r\n`);
  window.location.href = `${address}?subject=${subject}&body=${body}`;
});

const mapToggle = document.getElementById('map-toggle');
const mapPanel = document.getElementById('map-panel');
mapToggle.hidden = false;
mapToggle.addEventListener('click', () => {
  const opening = mapPanel.hidden;
  if (opening) {
    const frame = document.createElement('iframe');
    frame.title = 'Interaktive Karte des LCT-Standorts in Traunstein';
    frame.referrerPolicy = 'strict-origin-when-cross-origin';
    frame.src = mapPanel.dataset.src;
    mapPanel.append(frame);
  } else {
    mapPanel.replaceChildren();
  }
  mapPanel.hidden = !opening;
  mapToggle.setAttribute('aria-expanded', String(opening));
  mapToggle.textContent = opening ? '2D-Karte schließen' : '2D-Karte laden';
});

const tabList = document.querySelector('.service-tabs');
const tabs = Array.from(tabList?.querySelectorAll('[role="tab"]') || []);

function selectTab(active) {
  for (const tab of tabs) {
    const selected = tab === active;
    tab.setAttribute('aria-selected', String(selected));
    tab.tabIndex = selected ? 0 : -1;
    document.getElementById(tab.getAttribute('aria-controls')).hidden = !selected;
  }
}

tabs.forEach((tab, index) => {
  tab.addEventListener('click', () => selectTab(tab));
  tab.addEventListener('keydown', (event) => {
    const destinations = {
      ArrowLeft: (index + tabs.length - 1) % tabs.length,
      ArrowRight: (index + 1) % tabs.length,
      Home: 0,
      End: tabs.length - 1
    };
    const destination = destinations[event.key];
    if (!Number.isInteger(destination)) return;
    event.preventDefault();
    const next = tabs[destination];
    selectTab(next);
    next.focus();
  });
});
if (tabList) tabList.hidden = false;

// Scrolling and manual playback use the same normalized frame of the sequence.
const filmTrack = document.querySelector('.film-track');
const film = filmTrack.querySelector('.film');
const filmConsole = film.querySelector('.film-console');
const play = film.querySelector('.film-play');
const playLabel = play.querySelector('.play-label');
const motionAllowed = window.matchMedia('(prefers-reduced-motion: no-preference)');
function motionEnabled() {
  const setting = document.documentElement.dataset.motion;
  return setting === 'on' || (setting !== 'off' && motionAllowed.matches);
}
let lastMotion;
window.addEventListener('lct-design-change', () => {
  if (lastMotion !== motionEnabled()) configureFilm();
});
let playbackFrame = 0;
let scrollFrame = 0;
let currentFrame = 1;
let pausedManually = false;

function drawFilm(value) {
  currentFrame = Math.min(1, Math.max(0, value));
  film.style.setProperty('--frame', currentFrame.toFixed(4));
}

function finishPlayback() {
  cancelAnimationFrame(playbackFrame);
  playbackFrame = 0;
  play.classList.remove('is-playing');
  playLabel.textContent = 'Sequenz abspielen';
}

function followScroll() {
  scrollFrame = 0;
  if (!motionEnabled()) return;
  const top = filmTrack.getBoundingClientRect().top;
  const height = document.documentElement.clientHeight;
  const travel = Math.min(height * .64, film.offsetHeight + 60);
  drawFilm((height * .78 - top) / travel);
}

function queueScrollFrame() {
  if (playbackFrame || pausedManually) finishPlayback();
  pausedManually = false;
  if (!scrollFrame) scrollFrame = requestAnimationFrame(followScroll);
}

function configureFilm() {
  lastMotion = motionEnabled();
  finishPlayback();
  cancelAnimationFrame(scrollFrame);
  scrollFrame = 0;
  pausedManually = false;
  filmConsole.hidden = !motionEnabled();
  if (motionEnabled()) {
    window.addEventListener('scroll', queueScrollFrame, { passive: true });
    window.addEventListener('resize', queueScrollFrame);
    followScroll();
  } else {
    window.removeEventListener('scroll', queueScrollFrame);
    window.removeEventListener('resize', queueScrollFrame);
    drawFilm(1);
  }
}

play.addEventListener('click', () => {
  if (playbackFrame) {
    finishPlayback();
    pausedManually = true;
    playLabel.textContent = 'Sequenz fortsetzen';
    return;
  }
  cancelAnimationFrame(scrollFrame);
  scrollFrame = 0;
  const start = pausedManually ? currentFrame : 0;
  pausedManually = false;
  const startTime = performance.now();
  play.classList.add('is-playing');
  playLabel.textContent = 'Sequenz pausieren';
  function advance(time) {
    drawFilm(start + (time - startTime) / 2300);
    if (currentFrame < 1) playbackFrame = requestAnimationFrame(advance);
    else finishPlayback();
  }
  playbackFrame = requestAnimationFrame(advance);
});
motionAllowed.addEventListener('change', configureFilm);
configureFilm();

if ('IntersectionObserver' in window) {
  // Observe the individual pieces so long sections also animate as visitors scroll on phones.
  const targets = [
    '.section .eyebrow', '.section h2', '.section-head > p', '.service-tabs', '.service-card',
    '.process-grid li', '.project-copy > p:not(.eyebrow)', '.contact-links a',
    '.project-form', '.project-form > label', '.select-wrap', '#project-message', '.form-actions',
    '.location', '.location-info h3', '.location-info address', '.map-actions', '#map-notice', '.footer-inner'
  ];
  const observer = new IntersectionObserver(entries => {
    for (const entry of entries) {
      entry.target.classList.toggle('in-view', entry.isIntersecting);
    }
  });
  document.querySelectorAll(targets.join(', ')).forEach(element => observer.observe(element));
}

// Reference film: device switch, landscape while playing, click to enlarge, plays only while visible.
const reel = document.querySelector('.reel');
if (reel) {
  const stage = reel.querySelector('.reel-stage');
  const video = reel.querySelector('.reel-video');
  const sound = reel.querySelector('.reel-sound');
  const bar = reel.querySelector('.reel-bar');
  const t = text => (window.lctT ? window.lctT(text) : text);
  const reduce = matchMedia('(prefers-reduced-motion: reduce)');
  const play = () => video.play().catch(() => {});

  reel.querySelector('.reel-switch').addEventListener('click', event => {
    const b = event.target.closest('button[data-reel]');
    if (!b || b.getAttribute('aria-pressed') === 'true') return;
    for (const x of reel.querySelectorAll('button[data-reel]')) x.setAttribute('aria-pressed', String(x === b));
    morphReel(b.dataset.reel);
  });

  // The MacBook turns into the iPad or iPhone and back: the keyboard folds away (or out), the
  // display glides from its old size, place and corners to the new ones. Measured untransformed,
  // so it also works while iPad or iPhone lie in landscape.
  const lid = stage.querySelector('.reel-lid'), screenEl = stage.querySelector('.reel-screen');
  const deck = stage.querySelector('.reel-deck'), keys = deck.querySelector('i');
  let morphs = [], morphRun = 0;
  const motionOn = () => {
    const m = document.documentElement.dataset.motion;
    return m === 'on' || (m !== 'off' && !reduce.matches);
  };
  const box = () => ({ x: lid.offsetLeft + lid.offsetWidth / 2, y: lid.offsetTop + lid.offsetHeight / 2, w: lid.offsetWidth, h: lid.offsetHeight,
    r: getComputedStyle(lid).borderRadius, sr: getComputedStyle(screenEl).borderRadius });
  const setDevice = to => { reel.dataset.device = stage.dataset.device = to; };
  async function morphReel(to) {
    const run = ++morphRun;
    morphs.forEach(a => a.cancel()); morphs = [];
    const from = stage.dataset.device;
    if (!motionOn() || !lid.animate) { setDevice(to); return; }
    const ease = 'cubic-bezier(.65,0,.25,1)';
    if (from === 'macbook') {
      // keyboard folds up against the display and fades
      const fold = [deck.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 300, easing: 'ease-in', fill: 'forwards' }),
        keys.animate([{ transform: 'rotateX(78deg)' }, { transform: 'rotateX(90deg)' }], { duration: 300, easing: 'ease-in', fill: 'forwards' })];
      morphs.push(...fold);
      try { await fold[0].finished; } catch { return; }
      if (run !== morphRun) return;
    }
    const a = box();
    setDevice(to);
    const b = box();
    // where the display sits at the end while it still has its old size
    lid.style.boxSizing = 'border-box'; lid.style.width = a.w + 'px'; lid.style.height = a.h + 'px';
    const s = box();
    lid.style.boxSizing = lid.style.width = lid.style.height = '';
    morphs.forEach(x => x.cancel()); morphs = [];
    morphs.push(
      lid.animate([
        { boxSizing: 'border-box', width: a.w + 'px', height: a.h + 'px', translate: `${a.x - s.x}px ${a.y - s.y}px`, borderRadius: a.r },
        { boxSizing: 'border-box', width: b.w + 'px', height: b.h + 'px', translate: '0 0', borderRadius: b.r }
      ], { duration: 900, easing: ease }),
      screenEl.animate([{ borderRadius: a.sr }, { borderRadius: b.sr }], { duration: 900, easing: ease })
    );
    if (to === 'macbook') {
      // keyboard unfolds out of the display once it has nearly reached its size
      morphs.push(deck.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 450, delay: 600, easing: 'ease-out', fill: 'backwards' }),
        keys.animate([{ transform: 'rotateX(90deg)' }, { transform: 'rotateX(78deg)' }], { duration: 550, delay: 600, easing: 'cubic-bezier(.2,.8,.2,1)', fill: 'backwards' }));
    }
  }

  // iPad and iPhone turn to landscape while the film runs
  video.addEventListener('play', () => stage.classList.add('is-playing'));
  video.addEventListener('pause', () => stage.classList.remove('is-playing'));

  function soundLabel() { sound.textContent = t(video.muted ? 'Ton an' : 'Ton aus'); }
  sound.addEventListener('click', () => {
    video.muted = !video.muted;
    sound.setAttribute('aria-pressed', String(!video.muted));
    soundLabel();
    if (video.paused) play();
  });
  addEventListener('lct-lang-change', soundLabel);

  let inView = false, overlay = null;
  function sync() {
    if (overlay) return;
    if (inView && (!reduce.matches || !video.muted)) play(); else video.pause();
  }
  if ('IntersectionObserver' in window) {
    new IntersectionObserver(([entry]) => { inView = entry.isIntersecting; sync(); }, { threshold: .35 }).observe(stage);
  }

  // Enlarge: the stage moves into a full-window layer and back again
  function open() {
    overlay = document.createElement('div');
    overlay.className = 'reel-overlay';
    overlay.setAttribute('role', 'dialog');
    overlay.setAttribute('aria-modal', 'true');
    overlay.setAttribute('aria-label', t('Referenzfilm'));
    const close = document.createElement('button');
    close.type = 'button'; close.className = 'reel-close'; close.textContent = t('Schließen');
    overlay.append(stage, close);
    document.body.append(overlay);
    document.documentElement.style.overflow = 'hidden';
    stage.title = '';
    play();
    close.focus({ preventScroll: true });
    close.addEventListener('click', shut);
    overlay.addEventListener('click', e => { if (e.target === overlay) shut(); });
  }
  function shut() {
    if (!overlay) return;
    reel.insertBefore(stage, bar);
    overlay.remove(); overlay = null;
    document.documentElement.style.overflow = '';
    stage.title = t('Zum Vergrößern klicken');
    sync();
  }
  stage.addEventListener('click', () => { overlay ? shut() : open(); });
  addEventListener('keydown', e => { if (e.key === 'Escape') shut(); });
}

// Designstudio tabs inside the device: the look controls and a short way to the profile check page.
(() => {
  const tabs = [...document.querySelectorAll('.studio-tabs [role=tab]')];
  if (!tabs.length) return;
  const show = tab => tabs.forEach(t => {
    const on = t === tab;
    t.setAttribute('aria-selected', String(on));
    t.tabIndex = on ? 0 : -1;
    document.getElementById(t.getAttribute('aria-controls')).hidden = !on;
  });
  tabs.forEach((t, i) => {
    t.addEventListener('click', () => show(t));
    t.addEventListener('keydown', e => {
      if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
      const n = tabs[(i + (e.key === 'ArrowRight' ? 1 : tabs.length - 1)) % tabs.length];
      show(n); n.focus();
    });
  });
})();
