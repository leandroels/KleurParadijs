import { PAGES, CATEGORIES, BLANK } from './pages/index.js';
import { buildLineArt, labelRegions, labelAt, regionMask, paintRegion } from './fill.js';
import {
  loadDrawing, saveDrawing, deleteDrawing, clearDrawings, listCustom, saveCustom, deleteCustom,
} from './storage.js';
import { sounds } from './sound.js';
import { confetti } from './confetti.js';
import { toLineArt } from './importer.js';
import { isPdf, openPdf, renderPdfPage } from './pdf.js';

// Interne resolutie van het tekenvlak (4:3). Het scherm schaalt dit mooi mee.
const W = 1600, H = 1200;
const BRUSH = 38, ERASER = 70;
const MAX_UNDO = 10;
const MIN_REGION = 2500;   // kleinere vlakjes tellen niet mee voor "klaar"
const DONE_RATIO = 0.7;    // dit deel van de vlakken gekleurd = feest!

const COLORS = [
  '#ff4d6d', '#ff9f1c', '#ffe14d', '#7bd389', '#2ec4b6', '#4dabf7',
  '#845ef7', '#f783ac', '#a0522d', '#ffd8b1', '#868e96', '#222222',
  'rainbow',
];

// ---------- Elementen ----------
const $ = (s) => document.querySelector(s);
const home = $('#home'), paint = $('#paint'), grid = $('#page-grid'), catBar = $('#cat-bar');
const stage = $('#stage');
const colorCanvas = $('#color-layer'), lineCanvas = $('#line-layer');
const cctx = colorCanvas.getContext('2d', { willReadFrequently: true });
const lctx = lineCanvas.getContext('2d');
for (const c of [colorCanvas, lineCanvas]) { c.width = W; c.height = H; }

// ---------- Toestand ----------
const state = {
  page: null,
  wall: null,
  regions: null,     // { labels, sizes, samples }
  counted: [],       // vlaknummers die meetellen voor "klaar"
  celebrated: false,
  mode: 'fill',
  color: COLORS[0],
  undo: [],
  dirty: false,
  cat: localStorage.getItem('kp-cat') || CATEGORIES[0].id,
  custom: [],        // eigen kleurplaten { id, cat:'eigen', src }
};

// Regenboog: kleur hangt af van de plek
const RAINBOW = Array.from({ length: 360 }, (_, h) => hslToRgb(h, 90, 62));
const rainbowAt = (x, y) => RAINBOW[Math.floor((x + y) / 5) % 360];

function hslToRgb(h, s, l) {
  s /= 100; l /= 100;
  const k = (n) => (n + h / 30) % 12;
  const a = s * Math.min(l, 1 - l);
  const f = (n) => l - a * Math.max(-1, Math.min(k(n) - 3, Math.min(9 - k(n), 1)));
  return [Math.round(f(0) * 255), Math.round(f(8) * 255), Math.round(f(4) * 255)];
}
const hexToRgb = (hex) => [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16));

// ---------- Startscherm ----------
const svgUrl = (svg) => 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg);
const pageSrc = (page) => page.src || svgUrl(page.svg);

async function loadCustomPages() {
  for (const p of state.custom) URL.revokeObjectURL(p.src);
  try {
    const list = await listCustom();
    state.custom = list.map((c) => ({ id: c.id, cat: 'eigen', src: URL.createObjectURL(c.blob) }));
  } catch { state.custom = []; }
}

function categories() {
  return state.custom.length ? [...CATEGORIES, { id: 'eigen', icon: '🖼️' }] : CATEGORIES;
}

function renderHome() {
  const cats = categories();
  if (!cats.some((c) => c.id === state.cat)) state.cat = cats[0].id;

  catBar.innerHTML = '';
  for (const c of cats) {
    const b = document.createElement('button');
    b.className = 'cat' + (c.id === state.cat ? ' active' : '');
    b.textContent = c.icon;
    b.setAttribute('aria-label', c.id);
    b.addEventListener('click', () => {
      state.cat = c.id;
      localStorage.setItem('kp-cat', c.id);
      sounds.tap();
      renderHome();
    });
    catBar.append(b);
  }

  grid.innerHTML = '';
  const pages = [...PAGES, ...state.custom].filter((p) => p.cat === state.cat);
  for (const page of [...pages, BLANK]) {
    const card = document.createElement('button');
    card.className = 'page-card';
    card.setAttribute('aria-label', page.id);
    const img = document.createElement('img');
    img.alt = '';
    img.src = pageSrc(page);
    card.append(img);
    card.addEventListener('click', () => openPage(page));
    grid.append(card);
    loadDrawing(page.id).then((saved) => { if (saved?.thumb) img.src = saved.thumb; }).catch(() => {});
  }
}

function show(screen) {
  for (const s of [home, paint]) s.classList.toggle('active', s === screen);
}

// ---------- Kleurplaat openen ----------
function loadImage(src) {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => resolve(img);
    img.onerror = reject;
    img.src = src;
  });
}

async function openPage(page) {
  sounds.open();
  state.page = page;
  state.undo = [];
  state.dirty = false;
  show(paint);

  // Lijnwerk op wit tekenen en omzetten naar lijnlaag, masker en vlakken
  const off = document.createElement('canvas');
  off.width = W; off.height = H;
  const octx = off.getContext('2d', { willReadFrequently: true });
  octx.fillStyle = '#fff';
  octx.fillRect(0, 0, W, H);
  octx.drawImage(await loadImage(pageSrc(page)), 0, 0, W, H);
  const { lines, wall } = buildLineArt(octx, W, H);
  state.wall = wall;
  state.regions = labelRegions(wall, W, H);
  lctx.putImageData(lines, 0, 0);

  // Welke vlakken tellen mee? Grote genoeg, en niet het grootste (meestal de achtergrond)
  const { sizes } = state.regions;
  let biggest = 1;
  for (let L = 1; L < sizes.length; L++) if (sizes[L] > sizes[biggest]) biggest = L;
  state.counted = [];
  for (let L = 1; L < sizes.length; L++) if (L !== biggest && sizes[L] >= MIN_REGION) state.counted.push(L);

  // Eerder kleurwerk terugzetten, anders een wit blad
  cctx.fillStyle = '#fff';
  cctx.fillRect(0, 0, W, H);
  try {
    const saved = await loadDrawing(page.id);
    if (saved?.color) {
      const url = URL.createObjectURL(saved.color);
      cctx.drawImage(await loadImage(url), 0, 0, W, H);
      URL.revokeObjectURL(url);
    }
  } catch { /* niets bewaard: wit blad */ }

  // Al (bijna) af bij openen? Dan niet nog eens feest vieren.
  state.celebrated = doneRatio() >= DONE_RATIO;
}

// ---------- Klaar? ----------
function doneRatio() {
  if (!state.counted.length) return 0;
  const d = cctx.getImageData(0, 0, W, H).data;
  let colored = 0;
  for (const L of state.counted) {
    const i = state.regions.samples[L] * 4;
    if (d[i] < 245 || d[i + 1] < 245 || d[i + 2] < 245) colored++;
  }
  return colored / state.counted.length;
}

function checkDone() {
  if (state.celebrated || state.page === BLANK) return;
  if (doneRatio() >= DONE_RATIO) {
    state.celebrated = true;
    setTimeout(() => { confetti(); sounds.fanfare(); }, 250);
  }
}

// ---------- Opslaan ----------
let saveTimer;
function markDirty() {
  state.dirty = true;
  clearTimeout(saveTimer);
  saveTimer = setTimeout(save, 800);
}

async function save() {
  clearTimeout(saveTimer);
  if (!state.page || !state.dirty) return;
  state.dirty = false;
  const id = state.page.id;
  const color = await new Promise((r) => colorCanvas.toBlob(r, 'image/png'));
  const t = document.createElement('canvas');
  t.width = 400; t.height = 300;
  const tctx = t.getContext('2d');
  tctx.drawImage(colorCanvas, 0, 0, 400, 300);
  tctx.drawImage(lineCanvas, 0, 0, 400, 300);
  await saveDrawing(id, { color, thumb: t.toDataURL('image/jpeg', 0.85), updated: Date.now() });
}

// ---------- Ongedaan maken ----------
function pushUndo() {
  state.undo.push(cctx.getImageData(0, 0, W, H));
  if (state.undo.length > MAX_UNDO) state.undo.shift();
}

function undo() {
  const last = state.undo.pop();
  if (!last) return;
  cctx.putImageData(last, 0, 0);
  sounds.undo();
  markDirty();
}

// ---------- Tekenen en vullen ----------
function toCanvas(e) {
  const r = colorCanvas.getBoundingClientRect();
  return [((e.clientX - r.left) / r.width) * W, ((e.clientY - r.top) / r.height) * H];
}

function sparkle(e) {
  const r = stage.getBoundingClientRect();
  const el = document.createElement('div');
  el.className = 'pop';
  el.textContent = ['✨', '⭐', '💖', '🌟'][Math.floor(Math.random() * 4)];
  el.style.left = `${e.clientX - r.left}px`;
  el.style.top = `${e.clientY - r.top}px`;
  stage.append(el);
  setTimeout(() => el.remove(), 750);
}

function fillAt(e) {
  const [x, y] = toCanvas(e);
  const L = labelAt(state.regions.labels, W, H, x, y);
  if (!L) return;
  pushUndo();
  const region = regionMask(state.regions.labels, state.wall, W, H, L);
  const rgb = state.color === 'rainbow' ? null : hexToRgb(state.color);
  paintRegion(cctx, region, W, H, rgb ? () => rgb : rainbowAt);
  sounds.fill();
  sparkle(e);
  markDirty();
  checkDone();
}

let stroke = null; // { id, x, y }

function strokeStyle(x, y) {
  if (state.mode === 'eraser') return '#fff';
  if (state.color === 'rainbow') {
    const [r, g, b] = rainbowAt(x, y);
    return `rgb(${r},${g},${b})`;
  }
  return state.color;
}

function drawSegment(x0, y0, x1, y1) {
  cctx.lineCap = 'round';
  cctx.lineJoin = 'round';
  cctx.lineWidth = state.mode === 'eraser' ? ERASER : BRUSH;
  cctx.strokeStyle = strokeStyle(x1, y1);
  cctx.beginPath();
  cctx.moveTo(x0, y0);
  cctx.lineTo(x1, y1);
  cctx.stroke();
}

colorCanvas.addEventListener('pointerdown', (e) => {
  if (!e.isPrimary || stroke) return; // tweede vinger of handpalm negeren
  e.preventDefault();
  if (state.mode === 'fill') { fillAt(e); return; }
  colorCanvas.setPointerCapture(e.pointerId);
  pushUndo();
  const [x, y] = toCanvas(e);
  stroke = { id: e.pointerId, x, y };
  drawSegment(x, y, x + 0.1, y + 0.1); // een stip bij alleen tikken
});

colorCanvas.addEventListener('pointermove', (e) => {
  if (!stroke || e.pointerId !== stroke.id) return;
  const events = e.getCoalescedEvents ? e.getCoalescedEvents() : [];
  for (const ev of events.length ? events : [e]) {
    const [x, y] = toCanvas(ev);
    drawSegment(stroke.x, stroke.y, x, y);
    stroke.x = x; stroke.y = y;
  }
});

function endStroke(e) {
  if (!stroke || e.pointerId !== stroke.id) return;
  stroke = null;
  markDirty();
  if (state.mode === 'brush') checkDone();
}
colorCanvas.addEventListener('pointerup', endStroke);
colorCanvas.addEventListener('pointercancel', endStroke);

// ---------- Knoppen ----------
const palette = $('#palette');
let lastPaintMode = 'fill';

function setMode(mode) {
  state.mode = mode;
  if (mode !== 'eraser') lastPaintMode = mode;
  document.querySelectorAll('.tool.mode').forEach((t) => t.classList.toggle('active', t.dataset.mode === mode));
}

for (const c of COLORS) {
  const b = document.createElement('button');
  b.className = 'swatch' + (c === 'rainbow' ? ' rainbow' : '');
  if (c === '#ffd8b1') b.classList.add('light');
  if (c !== 'rainbow') b.style.background = c;
  b.setAttribute('aria-label', c);
  if (c === state.color) b.classList.add('active');
  b.addEventListener('click', () => {
    state.color = c;
    palette.querySelectorAll('.swatch').forEach((s) => s.classList.toggle('active', s === b));
    if (state.mode === 'eraser') setMode(lastPaintMode); // kleur kiezen = stoppen met gummen
    sounds.tap();
  });
  palette.append(b);
}

document.querySelectorAll('.tool.mode').forEach((t) =>
  t.addEventListener('click', () => { setMode(t.dataset.mode); sounds.tap(); }));

$('#btn-undo').addEventListener('click', undo);

// Wissen kan altijd ongedaan gemaakt worden, dus geen enge vraag nodig
$('#btn-clear').addEventListener('click', () => {
  pushUndo();
  cctx.fillStyle = '#fff';
  cctx.fillRect(0, 0, W, H);
  state.celebrated = false;
  sounds.clear();
  markDirty();
});

$('#btn-home').addEventListener('click', async () => {
  sounds.tap();
  show(home); // meteen terug, opslaan gebeurt op de achtergrond
  await save();
  state.page = null;
  renderHome();
});

// ---------- Ouderslot: 3 seconden vasthouden ----------
const parentBtn = $('#parent-btn'), parentEl = $('#parent');
let holdTimer;
parentBtn.addEventListener('pointerdown', (e) => {
  e.preventDefault();
  parentBtn.classList.add('holding');
  holdTimer = setTimeout(() => {
    parentBtn.classList.remove('holding');
    openParent();
  }, 3000);
});
for (const ev of ['pointerup', 'pointerleave', 'pointercancel']) {
  parentBtn.addEventListener(ev, () => { clearTimeout(holdTimer); parentBtn.classList.remove('holding'); });
}

function openParent() {
  parentEl.hidden = false;
  resetImport();
  renderCustomList();
}

$('#parent-close').addEventListener('click', () => {
  parentEl.hidden = true;
  renderHome();
});

function renderCustomList() {
  const list = $('#custom-list');
  list.innerHTML = '';
  if (!state.custom.length) {
    list.innerHTML = '<p class="empty">Nog geen eigen kleurplaten.</p>';
    return;
  }
  for (const p of state.custom) {
    const item = document.createElement('div');
    item.className = 'custom-item';
    item.innerHTML = `<img alt="" src="${p.src}"><button aria-label="Verwijderen">🗑️</button>`;
    item.querySelector('button').addEventListener('click', async () => {
      if (!confirm('Deze kleurplaat en het kleurwerk erop verwijderen?')) return;
      await deleteCustom(p.id);
      await deleteDrawing(p.id).catch(() => {});
      await loadCustomPages();
      renderCustomList();
    });
    list.append(item);
  }
}

$('#wipe-drawings').addEventListener('click', async () => {
  if (!confirm('Alle ingekleurde tekeningen wissen? De kleurplaten zelf blijven bestaan. Dit kan niet ongedaan worden.')) return;
  await clearDrawings();
  alert('Alle tekeningen zijn gewist.');
});

// ---------- Importeren ----------
const imp = { bitmap: null, rotate: 0, result: null, pdf: null, pdfPage: 1 };
const impPreview = $('#import-preview');
impPreview.width = W; impPreview.height = H;
const impEditor = $('#import-editor');

function resetImport() {
  imp.bitmap = null;
  imp.result = null;
  imp.rotate = 0;
  imp.pdf = null;
  impEditor.hidden = true;
  $('#pdf-nav').hidden = true;
  $('#import-file').value = '';
}

let previewTimer;
function updatePreview() {
  clearTimeout(previewTimer);
  previewTimer = setTimeout(() => {
    if (!imp.bitmap) return;
    imp.result = toLineArt(imp.bitmap, W, H, {
      thickness: +$('#imp-thick').value,
      sensitivity: +$('#imp-sens').value,
      rotate: imp.rotate,
    });
    impPreview.getContext('2d').drawImage(imp.result, 0, 0);
  }, 120);
}

async function showPdfPage(n) {
  imp.pdfPage = n;
  $('#pdf-page').textContent = `Pagina ${n} / ${imp.pdf.numPages}`;
  $('#pdf-prev').disabled = n <= 1;
  $('#pdf-next').disabled = n >= imp.pdf.numPages;
  imp.bitmap = await renderPdfPage(imp.pdf, n);
  updatePreview();
}

$('#import-file').addEventListener('change', async (e) => {
  const file = e.target.files[0];
  if (!file) return;
  imp.pdf = null;
  $('#pdf-nav').hidden = true;
  try {
    if (isPdf(file)) {
      imp.pdf = await openPdf(file);
      $('#pdf-nav').hidden = imp.pdf.numPages < 2;
      imp.rotate = 0;
      impEditor.hidden = false;
      await showPdfPage(1);
      return;
    }
    imp.bitmap = await createImageBitmap(file);
  } catch (err) {
    console.warn(err);
    alert('Dit bestand kan niet geopend worden. Probeer een JPG, PNG of PDF.');
    return;
  }
  imp.rotate = 0;
  impEditor.hidden = false;
  updatePreview();
});
$('#pdf-prev').addEventListener('click', () => imp.pdf && imp.pdfPage > 1 && showPdfPage(imp.pdfPage - 1));
$('#pdf-next').addEventListener('click', () => imp.pdf && imp.pdfPage < imp.pdf.numPages && showPdfPage(imp.pdfPage + 1));
$('#imp-thick').addEventListener('input', updatePreview);
$('#imp-sens').addEventListener('input', updatePreview);
$('#imp-rotate').addEventListener('click', () => { imp.rotate = (imp.rotate + 90) % 360; updatePreview(); });
$('#imp-cancel').addEventListener('click', resetImport);
$('#imp-save').addEventListener('click', async () => {
  clearTimeout(previewTimer);
  if (!imp.bitmap) return;
  const art = toLineArt(imp.bitmap, W, H, {
    thickness: +$('#imp-thick').value, sensitivity: +$('#imp-sens').value, rotate: imp.rotate,
  });
  const blob = await new Promise((r) => art.toBlob(r, 'image/png'));
  await saveCustom(`eigen-${Date.now()}`, { blob, created: Date.now() });
  await loadCustomPages();
  state.cat = 'eigen';
  localStorage.setItem('kp-cat', 'eigen');
  resetImport();
  renderCustomList();
});

// ---------- Algemeen ----------
document.addEventListener('visibilitychange', () => { if (document.hidden) save(); });
document.addEventListener('contextmenu', (e) => e.preventDefault());

// Offline werken (alleen via https of localhost; via het thuisnetwerk niet)
if ('serviceWorker' in navigator && window.isSecureContext) {
  navigator.serviceWorker.register('sw.js').catch((err) => console.warn('Service worker:', err));
}

loadCustomPages().then(renderHome);
