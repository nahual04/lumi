// Editor de recorte: arrastrar, pellizcar, girar. Devuelve un JPEG cuadrado.
import { icon } from './art.js';
const OUT = 512;
export async function crop(file) {
  let img;
  try { img = await createImageBitmap(file, { imageOrientation: 'from-image' }); }
  catch {
    img = new Image(); const u = URL.createObjectURL(file); img.src = u;
    try { await img.decode(); } catch { throw new Error('No pude abrir esa imagen. Prueba con otra foto.'); } finally { setTimeout(() => URL.revokeObjectURL(u), 0); }
  }
  return new Promise((resolve) => {
    const d = document.createElement('dialog'); d.className = 'full crop';
    d.innerHTML = `<div class="full-in"><div class="bar"><button class="round" data-c="cancel" aria-label="Cancelar">${icon('x')}</button><h2>Recorta tu imagen</h2><button class="round" data-c="rotate" aria-label="Girar">${icon('rotate')}</button></div>
      <canvas width="${OUT}" height="${OUT}" tabindex="0" aria-label="Arrastra para mover la imagen. También puedes usar las flechas."></canvas>
      <p class="hint">Arrastra para mover. Pellizca o usa la barra para acercar.</p>
      <label class="zoom"><span class="sr">Acercar</span><input type="range" min="1" max="4" step="0.01" value="1"></label>
      <button class="btn lime" data-c="ok">Usar esta imagen</button></div>`;
    document.body.append(d); d.showModal();
    const cv = d.querySelector('canvas'), g = cv.getContext('2d'), range = d.querySelector('input');
    let z = 1, x = 0, y = 0, rot = 0; const pts = new Map();
    const draw = () => {
      const w = rot % 2 ? img.height : img.width, h = rot % 2 ? img.width : img.height, s = (OUT / Math.min(w, h)) * z;
      const mx = Math.max(0, (w * s - OUT) / 2), my = Math.max(0, (h * s - OUT) / 2);
      x = Math.max(-mx, Math.min(mx, x)); y = Math.max(-my, Math.min(my, y));
      g.fillStyle = '#fff'; g.fillRect(0, 0, OUT, OUT); g.save(); g.translate(OUT / 2 + x, OUT / 2 + y); g.rotate(rot * Math.PI / 2); g.scale(s, s); g.drawImage(img, -img.width / 2, -img.height / 2); g.restore();
    };
    const zoom = (v) => { const n = Math.max(1, Math.min(4, v)); x *= n / z; y *= n / z; z = n; range.value = z; draw(); };
    const spread = () => { const [a, b] = [...pts.values()]; return Math.hypot(a.x - b.x, a.y - b.y); };
    cv.onpointerdown = (e) => { cv.setPointerCapture(e.pointerId); pts.set(e.pointerId, { x: e.clientX, y: e.clientY }); };
    cv.onpointermove = (e) => {
      const p = pts.get(e.pointerId); if (!p) return;
      const k = OUT / cv.clientWidth / pts.size, before = pts.size === 2 ? spread() : 0;
      x += (e.clientX - p.x) * k; y += (e.clientY - p.y) * k; p.x = e.clientX; p.y = e.clientY;
      if (before > 0) zoom(z * spread() / before); else draw();
    };
    cv.onpointerup = cv.onpointercancel = (e) => pts.delete(e.pointerId);
    cv.addEventListener('wheel', (e) => { e.preventDefault(); zoom(z * (1 - e.deltaY * 0.002)); }, { passive: false });
    cv.onkeydown = (e) => { const m = { ArrowLeft: [-16, 0], ArrowRight: [16, 0], ArrowUp: [0, -16], ArrowDown: [0, 16] }[e.key]; if (m) { e.preventDefault(); x += m[0]; y += m[1]; draw(); } };
    range.oninput = () => zoom(+range.value);
    const end = (v) => { d.remove(); resolve(v); };
    d.addEventListener('close', () => end(null)); // Esc o botón atrás
    d.onclick = (e) => {
      const c = e.target.closest('[data-c]')?.dataset.c;
      if (c === 'cancel') end(null);
      if (c === 'rotate') { rot = (rot + 1) % 4; [x, y] = [-y, x]; draw(); }
      if (c === 'ok') { draw(); end(cv.toDataURL('image/jpeg', 0.85)); }
    };
    draw();
  });
}
