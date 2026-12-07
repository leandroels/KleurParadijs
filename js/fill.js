// Lijnwerk voorbereiden en vlakken vullen.
//
// Een kleurplaat wordt op wit getekend. Daaruit maken we:
//  - een lijnlaag: zwart, met doorzichtigheid op basis van hoe donker de pixel is
//  - een "muur"-masker: welke pixels lijnen zijn (daar stopt het vullen)
//  - een vlakkenkaart: elk gesloten vlak krijgt een eigen nummer
// Vullen kijkt alleen naar de vlakkenkaart, niet naar de kleuren eronder. Zo
// kleurt een tik altijd het hele vlak, ook als er al met de kwast in getekend is.

const WALL_LUMA = 150;   // donkerder dan dit = lijn
const BLEED = 3;          // pixels dat de kleur onder de lijn doorloopt (geen witte randjes)

/** Zet een op wit getekende afbeelding om naar lijnlaag + muurmasker. */
export function buildLineArt(srcCtx, w, h) {
  const img = srcCtx.getImageData(0, 0, w, h);
  const d = img.data;
  const wall = new Uint8Array(w * h);
  for (let i = 0, p = 0; p < wall.length; i += 4, p++) {
    const a = d[i + 3] / 255; // doorzichtige pixels tellen als wit
    const luma = (0.299 * d[i] + 0.587 * d[i + 1] + 0.114 * d[i + 2]) * a + 255 * (1 - a);
    if (luma < WALL_LUMA) wall[p] = 1;
    const alpha = luma > 235 ? 0 : Math.min(255, Math.round((255 - luma) * 1.25));
    d[i] = d[i + 1] = d[i + 2] = 34;
    d[i + 3] = alpha;
  }
  return { lines: img, wall };
}

/**
 * Geef elk gesloten vlak een nummer (1, 2, 3...). Muur = 0.
 * Geeft ook per vlak de grootte en één voorbeeldpixel terug.
 */
export function labelRegions(wall, w, h) {
  const labels = new Int32Array(w * h);
  const sizes = [0];
  const samples = [0];
  let next = 1;
  const stack = [];
  for (let start = 0; start < labels.length; start++) {
    if (wall[start] || labels[start]) continue;
    const L = next++;
    let size = 0;
    stack.push(start % w, (start / w) | 0);
    while (stack.length) {
      const sy = stack.pop();
      let sx = stack.pop();
      const row = sy * w;
      while (sx > 0 && !wall[row + sx - 1] && !labels[row + sx - 1]) sx--;
      let upOpen = false, downOpen = false;
      for (let cx = sx; cx < w; cx++) {
        const p = row + cx;
        if (wall[p] || labels[p]) break;
        labels[p] = L;
        size++;
        if (sy > 0) {
          const up = p - w;
          const free = !wall[up] && !labels[up];
          if (free && !upOpen) { stack.push(cx, sy - 1); upOpen = true; } else if (!free) upOpen = false;
        }
        if (sy < h - 1) {
          const dn = p + w;
          const free = !wall[dn] && !labels[dn];
          if (free && !downOpen) { stack.push(cx, sy + 1); downOpen = true; } else if (!free) downOpen = false;
        }
      }
    }
    sizes.push(size);
    samples.push(start);
  }
  return { labels, sizes, samples };
}

/** Vlaknummer op (x, y); tikt men op een lijn, dan het dichtstbijzijnde vlak. */
export function labelAt(labels, w, h, x, y, radius = 14) {
  x |= 0; y |= 0;
  if (labels[y * w + x]) return labels[y * w + x];
  for (let r = 1; r <= radius; r++) {
    for (let dy = -r; dy <= r; dy++) {
      for (let dx = -r; dx <= r; dx++) {
        if (Math.abs(dx) !== r && Math.abs(dy) !== r) continue;
        const nx = x + dx, ny = y + dy;
        if (nx < 0 || ny < 0 || nx >= w || ny >= h) continue;
        const L = labels[ny * w + nx];
        if (L) return L;
      }
    }
  }
  return 0;
}

/** Masker van één vlak, een paar pixels uitgebreid onder de omliggende lijnen. */
export function regionMask(labels, wall, w, h, L) {
  const region = new Uint8Array(w * h);
  for (let p = 0; p < labels.length; p++) if (labels[p] === L) region[p] = 1;
  for (let pass = 0; pass < BLEED; pass++) {
    const grow = [];
    for (let y = 0; y < h; y++) {
      const r = y * w;
      for (let x = 0; x < w; x++) {
        const p = r + x;
        if (region[p] || !wall[p]) continue;
        if ((x > 0 && region[p - 1]) || (x < w - 1 && region[p + 1]) ||
            (y > 0 && region[p - w]) || (y < h - 1 && region[p + w])) grow.push(p);
      }
    }
    for (const p of grow) region[p] = 1;
  }
  return region;
}

/** Kleur een vlak in op de kleurlaag. `colorAt(x, y)` geeft [r, g, b]. */
export function paintRegion(ctx, region, w, h, colorAt) {
  const img = ctx.getImageData(0, 0, w, h);
  const d = img.data;
  for (let y = 0; y < h; y++) {
    const r = y * w;
    for (let x = 0; x < w; x++) {
      if (!region[r + x]) continue;
      const [cr, cg, cb] = colorAt(x, y);
      const i = (r + x) * 4;
      d[i] = cr; d[i + 1] = cg; d[i + 2] = cb; d[i + 3] = 255;
    }
  }
  ctx.putImageData(img, 0, 0);
}
