// Confetti over het hele scherm als beloning.

const COLORS = ['#ff4d6d', '#ff9f1c', '#ffe14d', '#7bd389', '#4dabf7', '#845ef7', '#f783ac'];

export function confetti(duration = 3200) {
  const c = document.createElement('canvas');
  c.className = 'confetti';
  const dpr = Math.min(2, window.devicePixelRatio || 1);
  c.width = innerWidth * dpr;
  c.height = innerHeight * dpr;
  document.body.append(c);
  const ctx = c.getContext('2d');
  ctx.scale(dpr, dpr);

  const pieces = Array.from({ length: 160 }, () => ({
    x: innerWidth / 2 + (Math.random() - 0.5) * 200,
    y: innerHeight * 0.55,
    vx: (Math.random() - 0.5) * 16,
    vy: -8 - Math.random() * 14,
    r: Math.random() * Math.PI,
    vr: (Math.random() - 0.5) * 0.4,
    w: 10 + Math.random() * 10,
    h: 6 + Math.random() * 8,
    color: COLORS[(Math.random() * COLORS.length) | 0],
    heart: Math.random() < 0.25,
  }));

  const start = performance.now();
  function frame(now) {
    const t = now - start;
    ctx.clearRect(0, 0, innerWidth, innerHeight);
    ctx.globalAlpha = t > duration - 600 ? Math.max(0, (duration - t) / 600) : 1;
    for (const p of pieces) {
      p.vy += 0.35; p.vx *= 0.99;
      p.x += p.vx; p.y += p.vy; p.r += p.vr;
      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate(p.r);
      ctx.fillStyle = p.color;
      if (p.heart) { ctx.font = '22px sans-serif'; ctx.fillText('💖', -11, 8); }
      else ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
      ctx.restore();
    }
    if (t < duration) requestAnimationFrame(frame);
    else c.remove();
  }
  requestAnimationFrame(frame);
}
