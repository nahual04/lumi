const COLORS = ['#FFD91A', '#B8F02A', '#FF5C93', '#38BDFB', '#6A35FF', '#FF8A3D', '#fff'];
/** Lluvia de confeti desde (x, y) en fracciones de pantalla. */
export function confetti(x = 0.5, y = 0.5, n = 90) {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const c = document.createElement('canvas'), g = c.getContext('2d'), r = Math.min(2, devicePixelRatio || 1);
  c.className = 'confetti'; c.popover = 'manual'; c.width = innerWidth * r; c.height = innerHeight * r;
  document.body.append(c); c.showPopover?.(); g.scale(r, r);
  const ps = Array.from({ length: n }, (_, i) => { const a = Math.random() * 6.28, v = 4 + Math.random() * 11; return { x: x * innerWidth, y: y * innerHeight, vx: Math.cos(a) * v, vy: Math.sin(a) * v - 6, r: Math.random() * 6, w: (Math.random() - 0.5) * 0.35, s: 6 + Math.random() * 7, c: COLORS[i % 7], k: i % 3 }; });
  const t0 = performance.now(); let last = t0;
  requestAnimationFrame(function f(t) {
    const dt = Math.min(3, Math.max(0, t - last) / 16.7); last = t; const life = (t - t0) / 2000;
    if (life >= 1) return c.remove();
    g.clearRect(0, 0, innerWidth, innerHeight); g.globalAlpha = Math.min(1, (1 - life) * 3);
    for (const p of ps) {
      p.vx *= 0.975 ** dt; p.vy = p.vy * 0.975 ** dt + 0.38 * dt; p.x += p.vx * dt; p.y += p.vy * dt; p.r += p.w * dt;
      g.save(); g.translate(p.x, p.y); g.rotate(p.r); g.fillStyle = p.c; g.beginPath();
      if (p.k === 0) g.rect(-p.s / 2, -p.s / 4, p.s, p.s / 2); else if (p.k === 1) g.arc(0, 0, p.s / 2.4, 0, 7);
      else for (let i = 0; i < 10; i++) { const q = i % 2 ? p.s / 3 : p.s / 1.3; g.lineTo(Math.cos(i * 0.628) * q, Math.sin(i * 0.628) * q); }
      g.fill(); g.restore();
    }
    requestAnimationFrame(f);
  });
}
