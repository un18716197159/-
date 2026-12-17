import { ROLLS, END, CHANNEL, SOUND } from './works.js';

const $ = id => document.getElementById(id);
const esc = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const pad = (n, l = 2) => String(n).padStart(l, '0');
const src = (img, small) => `images/${img}${small ? '-s' : ''}.jpg`;
const still = matchMedia('(prefers-reduced-motion: reduce)').matches;

// ---------- Every work in order, then END, then the closing screen ----------
const WORKS = [];
ROLLS.forEach((roll, r) => roll.frames.forEach((f, k) => WORKS.push({ ...f, r, k })));
WORKS.push({ ...END, r: -1 });
const SEQ = [...WORKS.map(w => ({ type: 'work', w })), { type: 'outro' }];
const N = WORKS.length;
const idOf = it => it.type === 'work' ? 'w-' + it.w.img : 'outro';

// ---------- Intro: the count follows real loading ----------
const first = WORKS.slice(0, 8).map(w => src(w.img));
let loaded = 0, shown = 0, ready = false;
const tick = () => {
  const target = Math.round(loaded / first.length * 100);
  if (shown < target) shown += Math.max(1, Math.round((target - shown) / 6));
  $('count').textContent = pad(Math.min(shown, 100), 3);
  if (shown >= 100) { ready = true; $('enter').hidden = false; requestAnimationFrame(() => $('enter').classList.add('on')); return; }
  setTimeout(tick, still ? 0 : 28);
};
first.forEach(u => { const i = new Image(); i.onload = i.onerror = () => { loaded++; }; i.src = u; });
tick();

let at = -1, busy = false;
function enter() {
  if (!ready) return;
  $('intro').classList.add('out');
  setTimeout(() => {
    $('intro').hidden = true;
    $('view').hidden = false;
    const fromHash = SEQ.findIndex(it => '#' + idOf(it) === location.hash);
    show(fromHash > -1 ? fromHash : 0, 1);
    wake();
  }, still ? 0 : 900);
}
$('enter').addEventListener('click', enter);

// ---------- Showing one thing at a time ----------
function render(it) {
  if (it.type === 'outro') {
    return `<div class="outro">
      <p class="outro-mark">psychosisclub</p>
      <p class="outro-line">${N} works. thank you for staying in the dark.</p>
      <nav class="outro-links">
        <a href="${CHANNEL}">telegram</a><a href="${SOUND}">soundcloud</a>
        <button type="button" data-go="index">index</button><button type="button" data-go="again">again</button>
      </nav></div>`;
  }
  return `<figure class="work"><img src="${src(it.w.img)}" alt="${esc(it.w.title)}" draggable="false"></figure>`;
}

function show(i, dir = 1) {
  if (i < 0 || i >= SEQ.length || i === at) return;
  busy = true;
  const it = SEQ[i];
  const old = $('stage').querySelector('.scene');
  if (old) { old.classList.add('leave'); setTimeout(() => old.remove(), still ? 0 : 700); }
  const el = document.createElement('div');
  el.className = `scene ${it.type}`;
  el.style.setProperty('--dir', dir);
  el.innerHTML = render(it);
  $('stage').appendChild(el);
  const img = el.querySelector('img');
  const open = () => requestAnimationFrame(() => requestAnimationFrame(() => el.classList.add('open')));
  if (img) { img.complete ? open() : img.addEventListener('load', open, { once: true }); img.addEventListener('error', open, { once: true }); }
  else open();

  at = i;
  caption(it);
  history.replaceState(null, '', '#' + idOf(it));
  [i + 1, i + 2, i - 1].forEach(j => { const n = SEQ[j]; if (n?.type === 'work') new Image().src = src(n.w.img); });
  setTimeout(() => { busy = false; }, still ? 100 : 850);
}

function caption(it) {
  const set = (id, html) => { const el = $(id); el.classList.remove('in'); setTimeout(() => { el.innerHTML = html; el.classList.add('in'); }, still ? 0 : 260); };
  if (it.type === 'work') {
    const w = it.w, roll = ROLLS[w.r];
    set('where', roll ? `<b>${roll.n}</b>${esc(roll.name)}` : '<b>—</b>end');
    set('title', `<a href="${CHANNEL}/${w.post}">${esc(w.title)}</a><i>${pad(WORKS.indexOf(w) + 1)} / ${pad(N)}</i>`);
  } else { set('where', ''); set('title', ''); }
  $('line').style.transform = `scaleX(${(at + 1) / SEQ.length})`;
  $('prev').hidden = at === 0;
  $('next').hidden = at === SEQ.length - 1;
}

const next = () => { if (!busy) show(at + 1, 1); };
const prev = () => { if (!busy) show(at - 1, -1); };
$('next').addEventListener('click', next);
$('prev').addEventListener('click', prev);
$('home').addEventListener('click', e => { e.preventDefault(); show(0, -1); });

// ---------- Input ----------
let wheel = 0, wheelT;
addEventListener('wheel', e => {
  if ($('view').hidden || !$('index').hidden) return;
  wheel += e.deltaY + e.deltaX;
  clearTimeout(wheelT); wheelT = setTimeout(() => { wheel = 0; }, 160);
  if (Math.abs(wheel) > 50) { wheel > 0 ? next() : prev(); wheel = 0; }
}, { passive: true });
addEventListener('keydown', e => {
  if (!$('intro').hidden) { if (e.key === 'Enter' && document.activeElement !== $('enter')) enter(); return; }
  if (!$('index').hidden) { if (e.key === 'Escape') closeIndex(); return; }
  wake();
  if (['ArrowRight', 'ArrowDown', 'PageDown', ' '].includes(e.key)) { e.preventDefault(); next(); }
  else if (['ArrowLeft', 'ArrowUp', 'PageUp'].includes(e.key)) { e.preventDefault(); prev(); }
  else if (e.key === 'Home') show(0, -1);
  else if (e.key === 'End') show(SEQ.length - 1, 1);
  else if (e.key.toLowerCase() === 'i') openIndex();
});
let sx = null, sy = null;
$('view').addEventListener('touchstart', e => { sx = e.touches[0].clientX; sy = e.touches[0].clientY; wake(); }, { passive: true });
$('view').addEventListener('touchend', e => {
  if (sx === null) return;
  const dx = sx - e.changedTouches[0].clientX, dy = sy - e.changedTouches[0].clientY;
  if (Math.max(Math.abs(dx), Math.abs(dy)) > 40) (Math.abs(dx) > Math.abs(dy) ? dx : dy) > 0 ? next() : prev();
  sx = null;
});

// ---------- Quiet mode: the interface leaves when you stop moving ----------
let idle;
function wake() {
  document.body.classList.remove('quiet');
  clearTimeout(idle);
  idle = setTimeout(() => { if (!$('view').hidden && $('index').hidden) document.body.classList.add('quiet'); }, 4000);
}
addEventListener('pointermove', wake, { passive: true });

// ---------- Index ----------
function drawIndex() {
  $('grid').innerHTML = WORKS.map((w, i) => `<li><button type="button" data-i="${i}" data-name="${esc(w.title)}" aria-label="${pad(i + 1)}. ${esc(w.title)}">
    <img src="${src(w.img, true)}" alt="" loading="lazy"><span>${pad(i + 1)}</span></button></li>`).join('');
}
function openIndex() { drawIndex(); $('index').hidden = false; requestAnimationFrame(() => $('index').classList.add('on')); $('index-close').focus(); }
function closeIndex() { $('index').classList.remove('on'); setTimeout(() => { $('index').hidden = true; }, still ? 0 : 500); $('index-btn').focus(); wake(); }
$('index-btn').addEventListener('click', openIndex);
$('index-close').addEventListener('click', closeIndex);
const name = t => { $('index-name').textContent = t || ''; $('index-name').classList.toggle('on', !!t); };
$('grid').addEventListener('pointerover', e => name(e.target.closest('[data-name]')?.dataset.name));
$('grid').addEventListener('pointerleave', () => name(''));
$('grid').addEventListener('focusin', e => name(e.target.closest('[data-name]')?.dataset.name));
$('grid').addEventListener('click', e => {
  const b = e.target.closest('[data-i]'); if (!b) return;
  const i = +b.dataset.i;
  closeIndex(); show(i, i >= at ? 1 : -1);
});
$('stage').addEventListener('click', e => {
  const g = e.target.closest('[data-go]')?.dataset.go;
  if (g === 'index') openIndex();
  if (g === 'again') show(0, -1);
});
