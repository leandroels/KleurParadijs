// Bouwstenen voor kleurplaten (SVG, 800 x 600).
// Vormen hebben een witte vulling: wat later komt ligt bovenop en verbergt de
// lijnen eronder.

export const svg = (body) =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 600" width="800" height="600">` +
  `<rect width="800" height="600" fill="#fff" stroke="none"/>` +
  `<g fill="#fff" stroke="#222" stroke-width="7" stroke-linejoin="round" stroke-linecap="round">${body}</g></svg>`;

/** Plaats een onderdeel (getekend op 800x600) verschoven, geschaald en evt. gespiegeld. */
// De lijndikte wordt omgerekend zodat lijnen na het schalen even dik blijven.
export const place = (body, x, y, s = 1, flip = false) =>
  flip
    ? `<g transform="translate(${x},${y}) scale(${-s},${s}) translate(-800,0)" stroke-width="${+(7 / s).toFixed(2)}">${body}</g>`
    : `<g transform="translate(${x},${y}) scale(${s})" stroke-width="${+(7 / s).toFixed(2)}">${body}</g>`;

const f = (n) => +n.toFixed(1);

export function star(cx, cy, r) {
  const pts = [];
  for (let i = 0; i < 10; i++) {
    const rad = i % 2 ? r * 0.45 : r;
    const a = -Math.PI / 2 + (i * Math.PI) / 5;
    pts.push(`${f(cx + rad * Math.cos(a))},${f(cy + rad * Math.sin(a))}`);
  }
  return `<polygon points="${pts.join(' ')}"/>`;
}

export function heart(cx, cy, s) {
  return `<path d="M${cx},${f(cy + s * 0.9)} C${f(cx - s * 1.4)},${cy} ${f(cx - s * 0.8)},${f(cy - s)} ${cx},${f(cy - s * 0.35)} ` +
    `C${f(cx + s * 0.8)},${f(cy - s)} ${f(cx + s * 1.4)},${cy} ${cx},${f(cy + s * 0.9)} Z"/>`;
}

export function cloud(cx, cy, s) {
  return `<path d="M${f(cx - 1.6 * s)},${f(cy + 0.6 * s)} a${f(0.6 * s)},${f(0.6 * s)} 0 0 1 ${f(0.3 * s)},${f(-1.1 * s)} ` +
    `a${f(0.8 * s)},${f(0.8 * s)} 0 0 1 ${f(1.4 * s)},${f(-0.4 * s)} a${f(0.7 * s)},${f(0.7 * s)} 0 0 1 ${f(1.2 * s)},${f(0.5 * s)} ` +
    `a${f(0.55 * s)},${f(0.55 * s)} 0 0 1 ${f(0.3 * s)},${f(1.0 * s)} Z"/>`;
}

export const eye = (cx, cy, rx, ry) =>
  `<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="#222"/>` +
  `<circle cx="${f(cx + rx * 0.35)}" cy="${f(cy - ry * 0.4)}" r="${f(Math.max(4, rx * 0.35))}" fill="#fff" stroke="none"/>`;

/** Gesloten, lachend oogje (slapen of blij) */
export const happyEye = (cx, cy, w) =>
  `<path d="M${cx - w},${cy} Q${cx},${cy - w * 1.1} ${cx + w},${cy}" fill="none"/>`;
export const sleepyEye = (cx, cy, w) =>
  `<path d="M${cx - w},${cy} Q${cx},${cy + w * 1.1} ${cx + w},${cy}" fill="none"/>`;

export const pawPrint = (x, y, s = 1) =>
  `<ellipse cx="${x}" cy="${y}" rx="${26 * s}" ry="${22 * s}"/>` +
  `<circle cx="${x - 25 * s}" cy="${y - 32 * s}" r="${10 * s}"/><circle cx="${x}" cy="${y - 42 * s}" r="${10 * s}"/>` +
  `<circle cx="${x + 25 * s}" cy="${y - 32 * s}" r="${10 * s}"/>`;

export function flower(cx, cy, r, stem = 0) {
  let out = '';
  if (stem) {
    out += `<path d="M${cx},${cy} L${cx},${cy + stem}" fill="none"/>`;
    out += `<path d="M${cx},${f(cy + stem * 0.6)} q${f(r * 1.2)},${f(-r * 0.2)} ${f(r * 1.4)},${f(-r)} q${f(-r * 1.1)},${f(-r * 0.1)} ${f(-r * 1.4)},${f(r)} Z"/>`;
  }
  for (let i = 0; i < 5; i++) {
    const a = -Math.PI / 2 + (i * 2 * Math.PI) / 5;
    out += `<circle cx="${f(cx + r * 0.95 * Math.cos(a))}" cy="${f(cy + r * 0.95 * Math.sin(a))}" r="${f(r * 0.62)}"/>`;
  }
  return out + `<circle cx="${cx}" cy="${cy}" r="${f(r * 0.5)}"/>`;
}

export function sun(cx, cy, r) {
  let rays = '';
  for (let i = 0; i < 10; i++) {
    const a = (i * Math.PI) / 5;
    rays += `M${f(cx + r * 1.25 * Math.cos(a))},${f(cy + r * 1.25 * Math.sin(a))} L${f(cx + r * 1.6 * Math.cos(a))},${f(cy + r * 1.6 * Math.sin(a))} `;
  }
  return `<path d="${rays}" fill="none"/><circle cx="${cx}" cy="${cy}" r="${r}"/>` +
    happyEye(cx - r * 0.35, cy - r * 0.1, r * 0.15) + happyEye(cx + r * 0.35, cy - r * 0.1, r * 0.15) +
    `<path d="M${f(cx - r * 0.35)},${f(cy + r * 0.3)} Q${cx},${f(cy + r * 0.6)} ${f(cx + r * 0.35)},${f(cy + r * 0.3)}" fill="none"/>`;
}

export const moon = (cx, cy, r) =>
  `<path d="M${cx},${cy - r} A${r},${r} 0 0 0 ${cx},${cy + r} A${f(r * 1.3)},${f(r * 1.3)} 0 0 1 ${cx},${cy - r} Z"/>`;

export function balloon(cx, cy, r, string = 120) {
  const b = cy + r * 1.2;
  return `<path d="M${cx},${b + 10} q-15,${f(string * 0.3)} 0,${f(string * 0.6)} t0,${f(string * 0.4)}" fill="none"/>` +
    `<path d="M${cx},${b} l-9,13 l18,0 Z"/>` +
    `<ellipse cx="${cx}" cy="${cy}" rx="${r}" ry="${f(r * 1.2)}"/>` +
    `<path d="M${f(cx - r * 0.5)},${f(cy - r * 0.5)} q${f(r * 0.15)},${f(-r * 0.35)} ${f(r * 0.45)},${f(-r * 0.4)}" fill="none" stroke-width="5"/>`;
}

export function butterfly(cx, cy, s) {
  return `<ellipse cx="${cx - s * 0.55}" cy="${cy - s * 0.35}" rx="${s * 0.55}" ry="${s * 0.45}"/>` +
    `<ellipse cx="${cx + s * 0.55}" cy="${cy - s * 0.35}" rx="${s * 0.55}" ry="${s * 0.45}"/>` +
    `<ellipse cx="${cx - s * 0.4}" cy="${cy + s * 0.35}" rx="${s * 0.4}" ry="${s * 0.32}"/>` +
    `<ellipse cx="${cx + s * 0.4}" cy="${cy + s * 0.35}" rx="${s * 0.4}" ry="${s * 0.32}"/>` +
    `<ellipse cx="${cx}" cy="${cy}" rx="${s * 0.13}" ry="${s * 0.6}"/>` +
    `<path d="M${cx - 4},${cy - s * 0.55} q-${s * 0.1},-${s * 0.35} -${s * 0.35},-${s * 0.45} M${cx + 4},${cy - s * 0.55} q${s * 0.1},-${s * 0.35} ${s * 0.35},-${s * 0.45}" fill="none"/>`;
}

export const hill = (y = 545, bump = 40) =>
  `<path d="M-10,${y} Q400,${y - bump} 810,${y} L810,610 L-10,610 Z"/>`;

export function rainbow(cx, cy, r) {
  let out = '';
  for (const k of [1, 0.79, 0.58, 0.37]) {
    out += `<path d="M${f(cx - r * k)},${cy} A${f(r * k)},${f(r * k)} 0 0 1 ${f(cx + r * k)},${cy} Z"/>`;
  }
  return out;
}

export function bone(cx, cy, s) {
  // vier rondjes met een witte balk ertussen en twee lijnen langs de balk
  const r = 0.3 * s, dy = 0.3 * s, h = 0.22 * s;
  const dx = Math.sqrt(r * r - (dy - h) ** 2);
  return `<circle cx="${cx - s}" cy="${cy - dy}" r="${r}"/><circle cx="${cx - s}" cy="${cy + dy}" r="${r}"/>` +
    `<circle cx="${cx + s}" cy="${cy - dy}" r="${r}"/><circle cx="${cx + s}" cy="${cy + dy}" r="${r}"/>` +
    `<rect x="${cx - s}" y="${cy - h}" width="${2 * s}" height="${2 * h}" stroke="none"/>` +
    `<path d="M${f(cx - s + dx)},${f(cy - h)} L${f(cx + s - dx)},${f(cy - h)} M${f(cx - s + dx)},${f(cy + h)} L${f(cx + s - dx)},${f(cy + h)}" fill="none"/>`;
}

/** Strikje: twee lussen en een knoopje */
export const bow = (cx, cy, s) =>
  `<path d="M${cx},${cy} L${cx - s},${cy - s * 0.65} L${cx - s},${cy + s * 0.65} Z"/>` +
  `<path d="M${cx},${cy} L${cx + s},${cy - s * 0.65} L${cx + s},${cy + s * 0.65} Z"/>` +
  `<circle cx="${cx}" cy="${cy}" r="${f(s * 0.28)}"/>`;

export const zzz = (x, y, s = 1) =>
  `<path d="M${x},${y} l${22 * s},0 l${-22 * s},${26 * s} l${22 * s},0 ` +
  `M${x + 34 * s},${y - 40 * s} l${16 * s},0 l${-16 * s},${19 * s} l${16 * s},0" fill="none"/>`;
