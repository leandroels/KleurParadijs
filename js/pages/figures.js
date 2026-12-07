// Eigen figuren, getekend op een 800x600 vlak. Met place() kun je ze verschuiven,
// verkleinen en spiegelen in een tafereel.
import { eye, happyEye, sleepyEye, star, heart } from './helpers.js';

// ---------- Eenhoorn (kijkt naar rechts) ----------
export const unicornBody = () => `
  <path d="M258,330 C170,300 130,380 170,420 C120,440 150,520 215,490 C200,450 215,405 265,385 Z"/>
  <rect x="300" y="400" width="38" height="135" rx="16"/>
  <rect x="300" y="505" width="38" height="30" rx="10"/>
  <rect x="440" y="400" width="38" height="135" rx="16"/>
  <rect x="440" y="505" width="38" height="30" rx="10"/>
  <path d="M445,320 L472,215 L555,228 L505,345 Z"/>
  <path d="M490,150 C440,140 420,185 445,205 C410,220 415,265 445,270 C415,290 425,335 460,330 L480,215 Z"/>
  <ellipse cx="380" cy="360" rx="145" ry="85"/>
  <rect x="262" y="400" width="38" height="140" rx="16"/>
  <rect x="262" y="510" width="38" height="30" rx="10"/>
  <rect x="470" y="400" width="38" height="140" rx="16"/>
  <rect x="470" y="510" width="38" height="30" rx="10"/>`;

export const unicornHead = () => `
  <path d="M505,160 L510,100 L545,150 Z"/>
  <path d="M555,150 L590,55 L598,155 Z"/>
  <path d="M565.5,121.5 L596.4,135 M574.3,97.8 L594.4,110 M582.3,75.9 L592.4,85" fill="none"/>
  <ellipse cx="545" cy="200" rx="80" ry="62"/>
  <ellipse cx="610" cy="225" rx="45" ry="35"/>
  <ellipse cx="628" cy="218" rx="6" ry="8" fill="#222"/>
  ${eye(548, 195, 13, 17)}
  <path d="M538,180 L530,169 M548,177 L546,165 M558,180 L564,170" fill="none"/>
  <path d="M598,246 Q613,257 630,246" fill="none"/>`;

export const unicorn = () => unicornBody() + unicornHead();

// ---------- Prinses ----------
export const princess = (withWand = true) => `
  <path d="M318,180 C300,90 500,90 482,180 L510,330 C470,350 330,350 290,330 Z"/>
  <rect x="385" y="225" width="30" height="40"/>
  <path d="M345,265 C320,300 300,340 290,380 L318,390 C328,350 345,315 365,285 Z"/>
  <path d="M455,265 C480,300 500,340 510,380 L482,390 C472,350 455,315 435,285 Z"/>
  <ellipse cx="360" cy="565" rx="30" ry="16"/>
  <ellipse cx="440" cy="565" rx="30" ry="16"/>
  <path d="M350,255 L450,255 L465,345 L335,345 Z"/>
  <path d="M335,335 L245,545 Q400,580 555,545 L465,335 Z"/>
  <path d="M267,495 Q400,527 533,495" fill="none"/>
  ${heart(355, 430, 16)}
  ${heart(445, 430, 16)}
  ${heart(400, 470, 16)}
  <path d="M330,330 L470,330 L472,352 L328,352 Z"/>
  <path d="M400,341 L375,325 L375,357 Z"/>
  <path d="M400,341 L425,325 L425,357 Z"/>
  <circle cx="400" cy="341" r="8"/>
  <circle cx="345" cy="268" r="25"/>
  <circle cx="455" cy="268" r="25"/>
  ${withWand ? '<path d="M500,390 L560,305" fill="none" stroke-width="10"/>' : ''}
  <circle cx="302" cy="392" r="20"/>
  <circle cx="498" cy="392" r="20"/>
  ${withWand ? star(565, 290, 32) : ''}
  <circle cx="400" cy="170" r="68"/>
  <path d="M333,170 C330,95 470,95 467,170 C445,140 425,135 400,125 C375,135 355,140 333,170 Z"/>
  <path d="M352,118 L358,58 L382,92 L400,48 L418,92 L442,58 L448,118 Z"/>
  <circle cx="400" cy="102" r="8"/>
  <circle cx="371" cy="106" r="6"/>
  <circle cx="429" cy="106" r="6"/>
  ${eye(375, 180, 9, 12)}
  ${eye(425, 180, 9, 12)}
  <path d="M382,205 Q400,222 418,205" fill="none"/>
  <circle cx="358" cy="202" r="10"/>
  <circle cx="442" cy="202" r="10"/>`;

// ---------- Puppy (zittend, vooraanzicht) ----------
export const puppyBody = () => `
  <path d="M520,420 C590,400 620,330 600,290 C590,272 568,280 575,300 C585,340 560,380 505,390 Z"/>
  <ellipse cx="400" cy="440" rx="145" ry="115"/>
  <ellipse cx="470" cy="430" rx="45" ry="35"/>
  <ellipse cx="340" cy="550" rx="50" ry="28"/>
  <ellipse cx="460" cy="550" rx="50" ry="28"/>
  <path d="M300,320 Q400,360 500,320 L505,345 Q400,390 295,345 Z"/>
  <circle cx="400" cy="385" r="16"/>`;

export const puppyHead = ({ happy = false } = {}) => `
  <ellipse cx="400" cy="225" rx="125" ry="110"/>
  <ellipse cx="448" cy="205" rx="38" ry="42"/>
  <path d="M300,140 C245,135 215,230 240,300 C255,340 300,330 302,290 C305,240 320,180 300,140 Z"/>
  <path d="M500,140 C555,135 585,230 560,300 C545,340 500,330 498,290 C495,240 480,180 500,140 Z"/>
  <ellipse cx="400" cy="270" rx="60" ry="45"/>
  <path d="M388,295 Q400,332 412,295 Z"/>
  <path d="M400,262 L400,285 M400,285 Q385,300 368,290 M400,285 Q415,300 432,290" fill="none"/>
  <ellipse cx="400" cy="250" rx="24" ry="16" fill="#222"/>
  ${happy ? happyEye(352, 210, 18) + happyEye(448, 210, 18) : eye(352, 205, 18, 24) + eye(448, 205, 18, 24)}`;

export const puppy = (opts) => puppyBody() + puppyHead(opts);

// ---------- Poesje (zittend, vooraanzicht) ----------
export const kittenBody = () => `
  <path d="M500,500 C620,520 680,420 640,350 C625,325 595,335 605,360 C630,410 590,470 510,460 Z"/>
  <ellipse cx="400" cy="430" rx="140" ry="120"/>
  <ellipse cx="400" cy="455" rx="75" ry="80"/>
  <ellipse cx="345" cy="548" rx="48" ry="28"/>
  <ellipse cx="455" cy="548" rx="48" ry="28"/>`;

export const kittenHead = ({ sleep = false } = {}) => `
  <path d="M290,175 L285,60 L375,120 Z"/>
  <path d="M300,160 L298,88 L352,125 Z"/>
  <path d="M510,175 L515,60 L425,120 Z"/>
  <path d="M500,160 L502,88 L448,125 Z"/>
  <ellipse cx="400" cy="215" rx="135" ry="110"/>
  <circle cx="325" cy="255" r="15"/>
  <circle cx="475" cy="255" r="15"/>
  ${sleep ? sleepyEye(350, 205, 22) + sleepyEye(450, 205, 22) : eye(350, 205, 20, 27) + eye(450, 205, 20, 27)}
  <path d="M386,245 L414,245 L400,260 Z"/>
  <path d="M400,260 Q398,280 378,280 M400,260 Q402,280 422,280" fill="none"/>
  <path d="M300,265 L228,255 M302,280 L230,290 M500,265 L572,255 M498,280 L570,290" fill="none"/>`;

export const kitten = (opts) => kittenBody() + kittenHead(opts);

// ---------- Kasteel ----------
function battlements(x0, x1, top, h, n) {
  const w = (x1 - x0) / (2 * n - 1);
  let d = `M${x0},600 L${x0},${top}`;
  for (let i = 0; i < 2 * n - 1; i++) {
    const x = x0 + w * (i + 1);
    d += i % 2 === 0 ? ` L${x.toFixed(1)},${top} L${x.toFixed(1)},${top + h}` : ` L${x.toFixed(1)},${top + h} L${x.toFixed(1)},${top}`;
  }
  return `<path d="${d} L${x1},600 Z"/>`;
}

export const castle = () => `
  <path d="M400,40 L400,8" fill="none"/>
  <path d="M400,8 L440,20 L400,32 Z"/>
  <rect x="340" y="150" width="120" height="160"/>
  <path d="M325,150 L400,40 L475,150 Z"/>
  <path d="M375,240 L375,205 A25,25 0 0 1 425,205 L425,240 Z"/>
  ${battlements(250, 550, 260, 30, 5)}
  <path d="M190,80 L190,40 M610,80 L610,40" fill="none"/>
  <path d="M190,40 L230,52 L190,64 Z"/>
  <path d="M610,40 L650,52 L610,64 Z"/>
  <rect x="120" y="200" width="140" height="400"/>
  <rect x="540" y="200" width="140" height="400"/>
  <path d="M105,200 L190,80 L275,200 Z"/>
  <path d="M525,200 L610,80 L695,200 Z"/>
  <path d="M165,330 L165,285 A25,25 0 0 1 215,285 L215,330 Z"/>
  <path d="M585,330 L585,285 A25,25 0 0 1 635,285 L635,330 Z"/>
  <path d="M345,600 L345,480 A55,55 0 0 1 455,480 L455,600 Z"/>
  <path d="M400,425 L400,600" fill="none"/>
  ${heart(400, 360, 32)}`;

// ---------- Hondenhok ----------
export const doghouse = () => `
  <rect x="190" y="250" width="420" height="320"/>
  <path d="M150,270 L400,90 L650,270 Z"/>
  <path d="M400,90 L400,70" fill="none"/>
  <circle cx="400" cy="58" r="14"/>
  <path d="M300,570 L300,400 A100,100 0 0 1 500,400 L500,570 Z"/>
  <rect x="330" y="205" width="140" height="40" rx="12"/>`;

// ---------- Mand (voor een slapend poesje) ----------
export const basket = () => `
  <path d="M130,380 L180,560 Q400,600 620,560 L670,380 Z"/>
  <path d="M150,450 Q400,480 650,450 M165,505 Q400,540 635,505" fill="none"/>
  <ellipse cx="400" cy="380" rx="275" ry="55"/>`;

// ---------- Visjes-kom ----------
export const fishbowl = (cx, cy, r) => `
  <path d="M${cx - r * 0.55},${cy - r * 0.83} A${r},${r} 0 1 0 ${cx + r * 0.55},${cy - r * 0.83} Z"/>
  <path d="M${cx - r * 0.9},${cy - r * 0.45} Q${cx},${cy - r * 0.3} ${cx + r * 0.9},${cy - r * 0.45}" fill="none"/>
  <path d="M${cx + r * 0.15},${cy + r * 0.2} l${r * 0.35},-${r * 0.22} l0,${r * 0.44} Z"/>
  <ellipse cx="${cx - r * 0.1}" cy="${cy + r * 0.2}" rx="${r * 0.32}" ry="${r * 0.2}"/>
  <circle cx="${cx - r * 0.25}" cy="${cy + r * 0.15}" r="5" fill="#222"/>`;

// ---------- Taart ----------
export const cake = (cx, base) => `
  <path d="M${cx - 50},${base - 230} L${cx - 50},${base - 260} M${cx},${base - 230} L${cx},${base - 260} M${cx + 50},${base - 230} L${cx + 50},${base - 260}" fill="none"/>
  <path d="M${cx - 50},${base - 265} q-12,-18 0,-35 q12,17 0,35 Z"/>
  <path d="M${cx},${base - 265} q-12,-18 0,-35 q12,17 0,35 Z"/>
  <path d="M${cx + 50},${base - 265} q-12,-18 0,-35 q12,17 0,35 Z"/>
  <rect x="${cx - 160}" y="${base - 120}" width="320" height="120" rx="14"/>
  <rect x="${cx - 115}" y="${base - 230}" width="230" height="110" rx="14"/>
  <path d="M${cx - 115},${base - 195} q28,25 57,0 q29,25 58,0 q28,25 57,0 q29,25 58,0" fill="none"/>
  <path d="M${cx - 160},${base - 80} q32,28 64,0 q32,28 64,0 q32,28 64,0 q32,28 64,0 q32,28 64,0" fill="none"/>
  <rect x="${cx - 190}" y="${base - 8}" width="380" height="22" rx="10"/>`;

// ---------- Voerbak ----------
export const foodBowl = (cx, base) => `
  <path d="M${cx - 110},${base - 70} L${cx - 85},${base} L${cx + 85},${base} L${cx + 110},${base - 70} Z"/>
  <ellipse cx="${cx}" cy="${base - 70}" rx="110" ry="22"/>
  <path d="M${cx - 55},${base - 75} q55,-25 110,0" fill="none"/>`;
