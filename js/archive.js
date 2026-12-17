import { ROLLS, END, CHANNEL, SOUND } from './works.js';

const $ = id => document.getElementById(id);
const esc = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const frames = n => n + ' ' + (n % 10 === 1 && n % 100 !== 11 ? 'кадр' : n % 10 >= 2 && n % 10 <= 4 && (n % 100 < 10 || n % 100 >= 20) ? 'кадра' : 'кадров');
const two = n => String(n).padStart(2, '0');
const src = (img, small) => `images/${img}${small ? '-s' : ''}.jpg`;
const still = matchMedia('(prefers-reduced-motion: reduce)').matches;

// ---------- The whole show as one sequence ----------
const SEQ = [];
ROLLS.forEach((roll, r) => {
  SEQ.push({ type: 'card', r });
  roll.frames.forEach((f, k) => SEQ.push({ type: 'frame', r, k, f }));
});
SEQ.push({ type: 'end' });
const total = ROLLS.reduce((s, r) => s + r.frames.length, 0);
const idOf = it => it.type === 'frame' ? 'f-' + it.f.img : it.type === 'card' ? 'roll-' + ROLLS[it.r].n.toLowerCase() : 'end';

// ---------- Dust in the light ----------
$('dust').innerHTML = Array.from({ length: 46 }, (_, i) =>
  `<i style="--x:${(i * 37) % 100}%;--y:${(i * 61) % 100}%;--s:${1 + (i % 3)}px;--d:${14 + (i * 7) % 18}s;--dl:-${(i * 3) % 20}s"></i>`).join('');

// ---------- Door ----------
const lines = ['тёмная комната', 'архив без света', 'всё проявляется медленно', 'тёмная комната'];
let li = 0;
const cycle = setInterval(() => {
  li = (li + 1) % lines.length;
  const el = $('door-line');
  el.classList.add('fade');
  setTimeout(() => { el.textContent = lines[li]; el.classList.remove('fade'); }, 600);
}, 3200);

let at = -1, busy = false;
function enter() {
  clearInterval(cycle);
  document.body.classList.remove('dark');
  document.body.classList.add('lit');
  $('door').classList.add('gone');
  setTimeout(() => {
    $('door').hidden = true;
    $('room').hidden = false;
    const fromHash = SEQ.findIndex(it => '#' + idOf(it) === location.hash);
    show(fromHash > -1 ? fromHash : 0, 1);
    setTimeout(() => $('hint').classList.add('gone'), 5200);
  }, still ? 0 : 1400);
}
$('enter').addEventListener('click', enter);

// ---------- Stage ----------
function render(it) {
  if (it.type === 'card') {
    const roll = ROLLS[it.r];
    return `<div class="card">
      <p class="card-label">плёнка</p>
      <h2 class="card-num">${roll.n}</h2>
      <p class="card-name">${esc(roll.name)}</p>
      <p class="card-note">${esc(roll.note)}</p>
      <p class="card-count">${frames(roll.frames.length)}</p></div>`;
  }
  if (it.type === 'end') {
    return `<div class="finale">
      <figure class="print"><span class="pin" aria-hidden="true"></span><img src="${src(END.img)}" alt="Последний кадр: END."></figure>
      <div class="finale-text">
        <h2>конец архива</h2>
        <p>${frames(total)} проявлено. свет можно включать.</p>
        <div class="finale-links">
          <a href="${CHANNEL}">канал psychosisclub</a>
          <a href="${SOUND}">soundcloud</a>
          <button type="button" data-go="sheet">опись</button>
          <button type="button" data-go="again">ещё раз</button>
        </div>
      </div></div>`;
  }
  const { f } = it;
  return `<figure class="print"><span class="pin" aria-hidden="true"></span>
    <img src="${src(f.img)}" alt="${esc(f.title)}, кадр из канала psychosisclub" draggable="false"></figure>`;
}

function show(i, dir = 1) {
  if (i < 0 || i >= SEQ.length || i === at) return;
  busy = true;
  const it = SEQ[i];
  const old = $('stage').querySelector('.scene');
  if (old) {
    old.classList.add(dir > 0 ? 'out-up' : 'out-down');
    setTimeout(() => old.remove(), still ? 0 : 700);
  }
  const el = document.createElement('div');
  el.className = `scene ${it.type} ${dir > 0 ? 'in-up' : 'in-down'}`;
  el.innerHTML = render(it);
  $('stage').appendChild(el);
  requestAnimationFrame(() => requestAnimationFrame(() => el.classList.remove('in-up', 'in-down')));

  // A print develops once its picture has arrived: negative first, then the image comes up
  const img = el.querySelector('img');
  if (img) {
    const dev = () => setTimeout(() => el.classList.add('dev'), still ? 0 : 350);
    img.complete ? dev() : img.addEventListener('load', dev, { once: true });
    img.addEventListener('error', () => el.classList.add('dev', 'lost'), { once: true });
  }

  at = i;
  hud(it);
  history.replaceState(null, '', '#' + idOf(it));
  // fetch the neighbours so the next print is ready in the tray
  [i + 1, i + 2, i - 1].forEach(j => { const n = SEQ[j]; if (n && n.type === 'frame') new Image().src = src(n.f.img); });
  setTimeout(() => { busy = false; }, still ? 150 : 900);
}

function hud(it) {
  const roll = ROLLS[it.r];
  if (it.type === 'frame') {
    $('where').textContent = `плёнка ${roll.n} · кадр ${two(it.k + 1)} / ${two(roll.frames.length)}`;
    $('caption').textContent = it.f.title;
    $('post').innerHTML = `<a href="${CHANNEL}/${it.f.post}">№${it.f.post}</a>`;
  } else if (it.type === 'card') {
    $('where').textContent = `плёнка ${roll.n}`;
    $('caption').textContent = '';
    $('post').textContent = '';
  } else {
    $('where').textContent = 'конец';
    $('caption').textContent = '';
    $('post').innerHTML = `<a href="${CHANNEL}/${END.post}">№${END.post}</a>`;
  }
  $('strip-fill').style.width = `${at / (SEQ.length - 1) * 100}%`;
  $('prev').hidden = at === 0;
  $('next').hidden = at === SEQ.length - 1;
}

const next = () => { if (!busy) show(at + 1, 1); };
const prev = () => { if (!busy) show(at - 1, -1); };
$('next').addEventListener('click', next);
$('prev').addEventListener('click', prev);

// Wheel, keys and swipe all move one frame at a time
let wheel = 0, wheelT = null;
addEventListener('wheel', e => {
  if ($('room').hidden || !$('sheet').hidden) return;
  wheel += e.deltaY;
  clearTimeout(wheelT); wheelT = setTimeout(() => { wheel = 0; }, 180);
  if (Math.abs(wheel) > 60) { wheel > 0 ? next() : prev(); wheel = 0; }
}, { passive: true });
addEventListener('keydown', e => {
  if (!$('door').hidden) { if (e.key === 'Enter' && document.activeElement !== $('enter')) enter(); return; }
  if (!$('sheet').hidden) { if (e.key === 'Escape') closeSheet(); return; }
  if (['ArrowDown', 'ArrowRight', 'PageDown', ' '].includes(e.key)) { e.preventDefault(); next(); }
  if (['ArrowUp', 'ArrowLeft', 'PageUp'].includes(e.key)) { e.preventDefault(); prev(); }
  if (e.key === 'Home') show(0, -1);
  if (e.key === 'End') show(SEQ.length - 1, 1);
});
let ty = null, tx = null;
$('room').addEventListener('touchstart', e => { ty = e.touches[0].clientY; tx = e.touches[0].clientX; }, { passive: true });
$('room').addEventListener('touchend', e => {
  if (ty === null) return;
  const dy = ty - e.changedTouches[0].clientY, dx = tx - e.changedTouches[0].clientX;
  if (Math.max(Math.abs(dy), Math.abs(dx)) > 40) (Math.abs(dy) > Math.abs(dx) ? dy : dx) > 0 ? next() : prev();
  ty = null;
});

// ---------- Contact sheet ----------
function drawSheet() {
  let n = 0;
  $('sheet-body').innerHTML = ROLLS.map((roll, r) => `
    <div class="sheet-roll"><h3><b>${roll.n}</b>${esc(roll.name)}</h3>
      <ol>${roll.frames.map((f, k) => {
        n++;
        const i = SEQ.findIndex(it => it.type === 'frame' && it.r === r && it.k === k);
        return `<li><button type="button" data-i="${i}" aria-label="Кадр ${n}: ${esc(f.title)}">
          <img src="${src(f.img, true)}" alt="" loading="lazy">
          <svg class="circle" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><path pathLength="100" d="M50 6C76 5 95 22 94 50S74 95 48 94 5 76 7 48 26 7 54 7"/></svg>
          <span>${two(n)}</span></button></li>`;
      }).join('')}</ol></div>`).join('');
}
function openSheet() { drawSheet(); $('sheet').hidden = false; $('sheet-close').focus(); }
function closeSheet() { $('sheet').hidden = true; $('sheet-btn').focus(); }
$('sheet-btn').addEventListener('click', openSheet);
$('sheet-close').addEventListener('click', closeSheet);
$('sheet-body').addEventListener('click', e => {
  const b = e.target.closest('[data-i]'); if (!b) return;
  const i = +b.dataset.i;
  $('sheet').hidden = true;
  show(i, i >= at ? 1 : -1);
});
$('stage').addEventListener('click', e => {
  const g = e.target.closest('[data-go]');
  if (g?.dataset.go === 'sheet') openSheet();
  if (g?.dataset.go === 'again') show(0, -1);
});
