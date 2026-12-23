'use strict';

const $ = selector => document.querySelector(selector);
const $$ = selector => Array.from(document.querySelectorAll(selector));
const motion = matchMedia('(prefers-reduced-motion: reduce)');
let lang = 'ru';
const label = (ru, en) => lang === 'ru' ? ru : en;
const shots = [
  ['car interface.png', 'Приборная панель', 'Instrument cluster', true],
  ['pr-pin-dots.png', 'Ввод PIN', 'PIN entry'],
  ['pr-pin-faceid.png', 'Вход с Face ID', 'Face ID sign-in'],
  ['pr-ai-assistant-main.png', 'KION · Smart TV', 'KION · Smart TV', true],
  ['mob-cinema.png', 'Онлайн-кинотеатр', 'Cinema app'],
  ['cookie.png', 'Кнопка покупки', 'Buy button'],
  ['pr-mail-cal-tablet.png', 'Календарь на телефоне и планшете', 'Calendar on mobile and tablet', true],
  ['sections.png', 'Круговое меню', 'Radial menu'],
  ['icons.png', 'Иконки', 'Icon set'],
  ['Drive.png', 'Ночной режим', 'Night mode', true],
  ['design-anons.jpg', 'Дизайн-анонс', 'Design poster'],
  ['App.png', 'Уведомление', 'Notification'],
  ['mob-pixel.png', 'Пиксельный интерфейс', 'Pixel UI', true],
  ['web-yamaha.png', 'Yamaha', 'Yamaha', true],
];

const viewer = $('dialog');
let selected = 0;
function showShot(index) {
  selected = (index + shots.length) % shots.length;
  const [file, ru, en] = shots[selected];
  const photo = $('figure img');
  photo.src = '../' + file;
  photo.alt = label(ru, en);
  $('figcaption').textContent = label(ru, en) + ' · ' + (selected + 1) + ' / ' + shots.length;
  if (!viewer.open) viewer.showModal();
}
const thumbnails = {
  "pr-ai-assistant-main.png": "tv.webp",
  "car interface.png": "dash.webp",
  "mob-cinema.png": "cinema.webp",
  "pr-pin-faceid.png": "face.webp"
};
function buildShots() {
  if ($('#shots').children.length) return;
  shots.forEach(([file, ru, en, wide], index) => {
    const button = document.createElement('button');
    if (wide) button.className = 'wide';
    const img = new Image();
    img.alt = label(ru, en);
    img.loading = 'lazy';
    img.src = thumbnails[file] || '../' + file;
    if (file === 'pr-mail-cal-tablet.png') button.classList.add('calendar-shot');
    button.append(img);
    button.onclick = () => showShot(index);
    $('#shots').append(button);
  });
}
$('.close').onclick = () => viewer.close();
$('.next').onclick = () => showShot(selected + 1);
$('.prev').onclick = () => showShot(selected - 1);
viewer.addEventListener('keydown', e => {
  if (e.key === 'ArrowLeft') showShot(selected - 1);
  if (e.key === 'ArrowRight') showShot(selected + 1);
});
viewer.onclick = e => { if (e.target === viewer) viewer.close() };
let start;
viewer.ontouchstart = e => {start = e.touches[0].clientX};
viewer.ontouchend = e => {
  const d = e.changedTouches[0].clientX - start;
  if (Math.abs(d) > 55) showShot(selected - Math.sign(d));
};

// Keep controls outside the case links. On slow networks the poster stays visible.
const players = $$('video').map(video => {
  const media = video.closest('.media');
  const control = document.createElement('button');
  control.type = 'button';
  control.className = 'toggle';
  video.closest('article').append(control);
  let stopped = motion.matches, visible = false, started = false, timer;
  const title = () => {
    control.classList.toggle('play', stopped);
    const action = stopped ? label('Воспроизвести', 'Play') : label('Пауза', 'Pause');
    control.setAttribute('aria-label', action + ' · ' + media.closest('a').querySelector('.caption span').textContent);
  };
  const sync = (manual = false) => {
    clearTimeout(timer);
    title();
    if (!visible || stopped || document.hidden) {
      video.pause();
      media.classList.add('paused');
      return;
    }
    const play = () => {
      media.classList.remove('paused');
      video.play().catch(err => {
        if (err.name !== 'AbortError') {stopped = true; title()}
      });
    };
    if (manual || started) play();
    else timer = setTimeout(play, media.classList.contains('pin') ? 1800 : 550);
  };
  video.addEventListener('playing', () => {
    started = true;
    media.classList.add('running');
  });
  const fallback = () => {
    media.classList.remove('running');
    control.hidden = true;
  };
  video.addEventListener('error', fallback);
  if (video.error) fallback();
  control.onclick = () => {stopped = !stopped; sync(true)};
  const observer = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting && entry.intersectionRatio >= .15;
    sync();
  }, {threshold:[0,.15]});
  observer.observe(media);
  document.addEventListener('visibilitychange', () => sync());
  motion.addEventListener('change', () => {stopped = motion.matches; sync()});
  return title;
});

function translate(next) {
  lang = next;
  document.documentElement.lang = lang;
  document.title = label('Владислав Тараканов — Продуктовый дизайнер', 'Vladislav Tarakanov — Product Designer');
  $$('[data-en]').forEach(node => {
    node.dataset.ru ??= node.textContent;
    node.textContent = label(node.dataset.ru, node.dataset.en);
  });
  $$('[data-label]').forEach(node => {
    node.dataset.original ??= node.getAttribute('aria-label');
    node.setAttribute('aria-label', label(node.dataset.original, node.dataset.label));
  });
  $$('.language button').forEach(button => button.setAttribute('aria-pressed', button.lang === lang));
  $('#cv').href = '../CV_Vladialav_Tarakanov_Product_Designer_' + label('RU','ENG') + '.pdf';
  $$('#shots img').forEach((img,i) => img.alt = label(shots[i][1], shots[i][2]));
  players.forEach(update => update());
}
$$('.language button').forEach(button => button.onclick = () => {
  translate(button.lang);
  try {sessionStorage.setItem('vt-preview-language',lang)} catch {}
});
try {if (sessionStorage.getItem('vt-preview-language') === 'en') translate('en')} catch {}

function route() {
  const id = ['#shots','#cases'].includes(location.hash) ? location.hash : '#work';
  if (viewer.open) viewer.close();
  if (id === '#shots') buildShots();
  $$('main section').forEach(section => section.hidden = '#' + section.id !== id);
  $$('nav a').forEach(a => {
    if (a.hash === id) a.setAttribute('aria-current','page');
    else a.removeAttribute('aria-current');
  });
}
$$('a[href^="#"]').forEach(a => a.onclick = e => {
  if (e.ctrlKey || e.metaKey || e.shiftKey || e.altKey) return;
  e.preventDefault();
  if (location.hash !== a.hash) history.pushState(null,'',a.hash);
  route();
  window.scrollTo(0,0);
});
window.addEventListener('popstate',route);
window.addEventListener('hashchange',route);
route();
