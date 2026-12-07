// Zet een foto of afbeelding om naar een nette kleurplaat:
// zwarte, dikke lijnen op wit, met kleine gaatjes in de lijnen dichtgemaakt
// zodat tik-om-te-kleuren niet "doorlekt".

/**
 * @param {ImageBitmap|HTMLImageElement} img  bronafbeelding
 * @param {number} W, H   doelformaat
 * @param {{thickness:number, sensitivity:number, rotate:number}} opt
 * @returns {HTMLCanvasElement} zwart-wit lijnwerk
 */
export function toLineArt(srcImg, W, H, { thickness = 2, sensitivity = 18, rotate = 0 } = {}) {
  // 1. Alleen de afbeelding zelf (passend geschaald, eventueel gedraaid).
  //    Pas aan het eind komt die op een wit vlak, anders wordt de rand van een
  //    foto als lijn gezien.
  const iw = srcImg.width, ih = srcImg.height;
  const turned = rotate % 180 !== 0;
  const bw = turned ? ih : iw, bh = turned ? iw : ih;
  const scale = Math.min((W * 0.94) / bw, (H * 0.94) / bh);
  const outW = W, outH = H;
  W = Math.max(1, Math.round(bw * scale));
  H = Math.max(1, Math.round(bh * scale));
  const c = document.createElement('canvas');
  c.width = W; c.height = H;
  const ctx = c.getContext('2d', { willReadFrequently: true });
  ctx.fillStyle = '#fff';
  ctx.fillRect(0, 0, W, H);
  ctx.save();
  ctx.translate(W / 2, H / 2);
  ctx.rotate((rotate * Math.PI) / 180);
  ctx.drawImage(srcImg, (-iw * scale) / 2, (-ih * scale) / 2, iw * scale, ih * scale);
  ctx.restore();

  // 2. Grijswaarden
  const im = ctx.getImageData(0, 0, W, H);
  const d = im.data;
  const n = W * H;
  const gray = new Uint8Array(n);
  for (let i = 0, p = 0; p < n; i += 4, p++) {
    gray[p] = (0.299 * d[i] + 0.587 * d[i + 1] + 0.114 * d[i + 2]) | 0;
  }

  // 3. Lokale drempel (werkt ook bij foto's met schaduw): integraalbeeld
  const R = 24;
  const integ = new Float64Array((W + 1) * (H + 1));
  for (let y = 0; y < H; y++) {
    let rowSum = 0;
    for (let x = 0; x < W; x++) {
      rowSum += gray[y * W + x];
      integ[(y + 1) * (W + 1) + x + 1] = integ[y * (W + 1) + x + 1] + rowSum;
    }
  }
  let line = new Uint8Array(n);
  for (let y = 0; y < H; y++) {
    const y0 = Math.max(0, y - R), y1 = Math.min(H, y + R + 1);
    for (let x = 0; x < W; x++) {
      const x0 = Math.max(0, x - R), x1 = Math.min(W, x + R + 1);
      const sum = integ[y1 * (W + 1) + x1] - integ[y0 * (W + 1) + x1] - integ[y1 * (W + 1) + x0] + integ[y0 * (W + 1) + x0];
      const mean = sum / ((x1 - x0) * (y1 - y0));
      const g = gray[y * W + x];
      if (g < 90 || (g < mean - sensitivity && g < 200)) line[y * W + x] = 1;
    }
  }

  // 4. Stofjes en ruis weghalen (kleine losse stukjes)
  line = removeSpecks(line, W, H, 60);

  // 5. Lijnen dikker maken: dicht kleine gaatjes
  for (let t = 0; t < thickness; t++) line = dilate(line, W, H);

  // 6. Terug naar zwart op wit
  for (let i = 0, p = 0; p < n; i += 4, p++) {
    const v = line[p] ? 34 : 255;
    d[i] = d[i + 1] = d[i + 2] = v;
    d[i + 3] = 255;
  }
  ctx.putImageData(im, 0, 0);

  // 7. Midden op een wit vlak van het juiste formaat
  const out = document.createElement('canvas');
  out.width = outW; out.height = outH;
  const octx = out.getContext('2d');
  octx.fillStyle = '#fff';
  octx.fillRect(0, 0, outW, outH);
  octx.drawImage(c, Math.round((outW - W) / 2), Math.round((outH - H) / 2));
  return out;
}

function dilate(src, W, H) {
  const out = new Uint8Array(src);
  for (let y = 0; y < H; y++) {
    for (let x = 0; x < W; x++) {
      const p = y * W + x;
      if (src[p]) continue;
      if ((x > 0 && src[p - 1]) || (x < W - 1 && src[p + 1]) ||
          (y > 0 && src[p - W]) || (y < H - 1 && src[p + W])) out[p] = 1;
    }
  }
  return out;
}

function removeSpecks(src, W, H, minSize) {
  const seen = new Uint8Array(src.length);
  const stack = [];
  const comp = [];
  for (let s = 0; s < src.length; s++) {
    if (!src[s] || seen[s]) continue;
    comp.length = 0;
    stack.push(s);
    seen[s] = 1;
    while (stack.length) {
      const p = stack.pop();
      comp.push(p);
      const x = p % W;
      const nb = [x > 0 ? p - 1 : -1, x < W - 1 ? p + 1 : -1, p - W, p + W];
      for (const q of nb) {
        if (q < 0 || q >= src.length || seen[q] || !src[q]) continue;
        seen[q] = 1;
        stack.push(q);
      }
    }
    if (comp.length < minSize) for (const p of comp) src[p] = 0;
  }
  return src;
}
