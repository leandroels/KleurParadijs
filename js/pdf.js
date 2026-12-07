// PDF's openen met pdf.js (meegeleverd in vendor/pdfjs, werkt dus ook offline).
// pdf.js wordt pas geladen als er echt een PDF gekozen wordt.

let lib;
async function pdfjs() {
  if (!lib) {
    lib = await import('../vendor/pdfjs/pdf.min.mjs');
    lib.GlobalWorkerOptions.workerSrc = new URL('../vendor/pdfjs/pdf.worker.min.mjs', import.meta.url).href;
  }
  return lib;
}

export const isPdf = (file) =>
  file.type === 'application/pdf' || /\.pdf$/i.test(file.name || '');

/** Open een PDF-bestand. Geeft het document terug (met .numPages). */
export async function openPdf(file) {
  const { getDocument } = await pdfjs();
  const data = new Uint8Array(await file.arrayBuffer());
  return getDocument({ data }).promise;
}

/** Teken één pagina (1-based) naar een canvas, langste zijde ongeveer `size` pixels. */
export async function renderPdfPage(doc, pageNo, size = 2200) {
  const page = await doc.getPage(pageNo);
  const base = page.getViewport({ scale: 1 });
  const scale = size / Math.max(base.width, base.height);
  const viewport = page.getViewport({ scale });
  const canvas = document.createElement('canvas');
  canvas.width = Math.round(viewport.width);
  canvas.height = Math.round(viewport.height);
  const ctx = canvas.getContext('2d');
  ctx.fillStyle = '#fff';
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  await page.render({ canvasContext: ctx, canvas, viewport }).promise;
  return canvas;
}
