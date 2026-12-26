// Sonidos sintetizados: sin archivos, funcionan sin internet.
let ctx, out, on = true;
export const setSound = (v) => { on = v; };
function build() {
  ctx = new (window.AudioContext || window.webkitAudioContext)();
  out = ctx.createGain(); out.gain.value = 0.35; out.connect(ctx.destination);
  return ctx;
}
/** Tira el motor de audio; el siguiente toque crea uno nuevo. */
function drop() { const c = ctx; ctx = null; c?.close().catch(() => {}); }

/**
 * El teléfono corta el audio al bloquear la pantalla, cambiar de app, recibir una llamada o usar la cámara.
 * En iPhone queda "interrupted", o dice "running" sin sonar. Solo un toque puede reactivarlo:
 * en cada toque se despierta y, si un segundo después no avanza, se reemplaza.
 */
let checking = false;
function wake() {
  if (!on) return;
  try {
    const c = ctx || build();
    if (c.state !== 'running') c.resume().catch(() => {});
    if (checking) return;
    checking = true; const from = c.currentTime;
    setTimeout(() => { checking = false; if (ctx === c && !document.hidden && (c.state !== 'running' || c.currentTime === from)) drop(); }, 1000);
  } catch { /* sin audio */ }
}
for (const e of ['pointerup', 'touchend', 'click', 'keydown']) addEventListener(e, wake, { capture: true, passive: true });
document.addEventListener('visibilitychange', drop);

function note(f, t = 0, d = 0.15, { type = 'triangle', v = 0.5, to } = {}) {
  const c = ctx, at = c.currentTime + t, o = c.createOscillator(), g = c.createGain();
  o.type = type; o.frequency.setValueAtTime(f, at); if (to) o.frequency.exponentialRampToValueAtTime(to, at + d);
  g.gain.setValueAtTime(0.0001, at); g.gain.exponentialRampToValueAtTime(v, at + 0.012); g.gain.exponentialRampToValueAtTime(0.0001, at + d);
  o.connect(g).connect(out); o.start(at); o.stop(at + d + 0.02);
}
function hiss(t = 0, d = 0.4, { f = 1200, to = f, v = 0.3 } = {}) { // aire, olas, motores
  const c = ctx, at = c.currentTime + t, n = c.createBuffer(1, Math.ceil(c.sampleRate * d), c.sampleRate), x = n.getChannelData(0);
  for (let i = 0; i < x.length; i++) x[i] = Math.random() * 2 - 1;
  const b = c.createBufferSource(), q = c.createBiquadFilter(), g = c.createGain();
  b.buffer = n; q.type = 'bandpass'; q.Q.value = 1.2; q.frequency.setValueAtTime(f, at); q.frequency.exponentialRampToValueAtTime(to, at + d);
  g.gain.setValueAtTime(0.0001, at); g.gain.exponentialRampToValueAtTime(v, at + d * 0.3); g.gain.exponentialRampToValueAtTime(0.0001, at + d);
  b.connect(q).connect(g).connect(out); b.start(at);
}
const seq = (fs, step, d, o) => fs.forEach((f, i) => note(f, i * step, d, o));
const S = {
  tap: () => note(520, 0, 0.07, { to: 760, v: 0.3 }),
  off: () => note(520, 0, 0.1, { to: 300, v: 0.3 }),
  lumi: () => { note(420, 0, 0.12, { type: 'sine', to: 900 }); note(700, 0.12, 0.14, { type: 'sine', to: 1250 }); },
  start: () => seq([392, 523, 659], 0.09, 0.2),
  done: () => { seq([523, 659, 784, 1047], 0.075, 0.26); note(2093, 0.32, 0.35, { type: 'sine', v: 0.2 }); },
  shake: () => { for (let i = 0; i < 9; i++) note(i % 2 ? 170 : 130, i * 0.085, 0.07, { type: 'square', v: 0.16 }); },
  // Cofres del día: aparecen, y cada mundo se abre con su propio sonido.
  chests: () => { seq([523, 659, 784, 1047, 1319], 0.07, 0.3, { type: 'sine', v: 0.35 }); note(131, 0, 0.3, { v: 0.4 }); },
  open0: () => { note(200, 0, 0.35, { to: 900, v: 0.35 }); seq([587, 740, 880, 1175], 0.1, 0.35); note(1760, 0.45, 0.12, { type: 'sine', to: 2300, v: 0.25 }); note(1760, 0.62, 0.12, { type: 'sine', to: 2300, v: 0.25 }); },
  open1: () => { hiss(0, 0.9, { f: 400, to: 2200, v: 0.45 }); seq([392, 523, 659, 784, 1047], 0.11, 0.5, { type: 'sine' }); [900, 1200, 1500].forEach((f, i) => note(f, 0.6 + i * 0.09, 0.08, { type: 'sine', to: f * 1.6, v: 0.25 })); },
  open2: () => { note(110, 0, 0.8, { type: 'sawtooth', to: 880, v: 0.14 }); seq([659, 784, 988, 1319, 1568, 1976, 2637], 0.075, 0.5, { type: 'sine' }); [523, 659, 784].forEach((f) => note(f, 0.6, 1, { v: 0.2 })); },
  fanfare: () => { seq([523, 523, 523, 698], 0.13, 0.2, { type: 'square', v: 0.16 }); seq([880, 784, 880, 1047], 0.15, 0.34); [523, 659, 784].forEach((f) => note(f, 0.62, 0.8, { v: 0.25 })); },
  time: () => { for (let i = 0; i < 3; i++) seq([784, 988], 0.12, 0.2, { type: 'sine' }), note(1175, 0.35 * i, 0.3, { type: 'sine' }); },
  // Logros: una melodía por insignia.
  chispa: () => seq([1047, 1319, 1568, 2093], 0.06, 0.35, { type: 'sine' }),
  fuego: () => { hiss(0, 0.5, { f: 500, to: 1800, v: 0.35 }); seq([392, 523, 659, 784], 0.1, 0.28); },
  sol: () => { seq([523, 659, 784], 0.12, 0.35); [523, 659, 784, 1047].forEach((f) => note(f, 0.4, 0.7, { v: 0.22 })); },
  check: () => seq([659, 659, 988], 0.11, 0.24),
  reloj: () => { [0, 0.16, 0.32, 0.48].forEach((t, i) => note(i % 2 ? 900 : 1300, t, 0.05, { type: 'square', v: 0.16 })); note(1568, 0.64, 0.5, { type: 'sine' }); },
  rayo: () => { note(1800, 0, 0.22, { type: 'sawtooth', to: 200, v: 0.18 }); seq([784, 1175, 1568], 0.08, 0.3); },
  cofre: () => { note(160, 0, 0.25, { to: 420, v: 0.4 }); [1568, 1976, 1760, 2349, 2093].forEach((f, i) => note(f, 0.2 + i * 0.07, 0.16, { type: 'sine', v: 0.3 })); },
  locked: () => seq([294, 262], 0.12, 0.14, { type: 'sine', v: 0.35 }),
  // Repisa: cada premio tiene su voz.
  hongo: () => [0, 0.18, 0.34].forEach((t, i) => note(220 + i * 60, t, 0.16, { to: 700 + i * 120 })),
  cactus: () => seq([392, 494, 392], 0.13, 0.12, { type: 'square', v: 0.14 }),
  caracol: () => note(300, 0, 0.8, { type: 'sine', to: 620 }),
  bellota: () => [0, 0.1, 0.17, 0.22].forEach((t, i) => note(900 - i * 90, t, 0.05, { type: 'square', v: 0.2 })),
  flor: () => seq([659, 784, 880, 1047], 0.12, 0.35, { type: 'sine' }),
  huevo: () => { [0, 0.12, 0.2].forEach((t) => hiss(t, 0.05, { f: 2600, v: 0.5 })); note(1200, 0.4, 0.12, { type: 'sine', to: 1900 }); note(1300, 0.56, 0.12, { type: 'sine', to: 2100 }); },
  cometa: () => { hiss(0, 0.8, { f: 700, to: 2400, v: 0.4 }); note(600, 0.1, 0.6, { type: 'sine', to: 1200, v: 0.2 }); },
  patito: () => [0, 0.2].forEach((t) => note(620, t, 0.13, { type: 'sawtooth', to: 380, v: 0.2 })),
  pez: () => [500, 700, 950, 1250].forEach((f, i) => note(f, i * 0.09, 0.08, { type: 'sine', to: f * 1.5 })),
  concha: () => { hiss(0, 1, { f: 500, to: 900, v: 0.35 }); seq([523, 784, 1047], 0.18, 0.5, { type: 'sine', v: 0.35 }); },
  barco: () => [0, 0.42].forEach((t) => { note(175, t, 0.36, { type: 'sawtooth', v: 0.14 }); note(220, t, 0.36, { type: 'sawtooth', v: 0.12 }); }),
  pulpo: () => seq([392, 523, 440, 587, 494, 659, 523, 784], 0.07, 0.1),
  ballena: () => { note(180, 0, 0.7, { type: 'sine', to: 420 }); note(420, 0.65, 0.7, { type: 'sine', to: 150 }); },
  ancla: () => { [0, 0.09, 0.18].forEach((t) => note(1400, t, 0.05, { type: 'square', v: 0.12 })); note(110, 0.3, 0.6, { v: 0.6 }); },
  cangrejo: () => [0, 0.09, 0.27, 0.36, 0.45].forEach((t) => note(1100, t, 0.04, { type: 'square', to: 700, v: 0.2 })),
  perla: () => { note(1568, 0, 0.9, { type: 'sine', v: 0.35 }); note(2349, 0.12, 0.8, { type: 'sine', v: 0.2 }); },
  cohete: () => { hiss(0, 1, { f: 200, to: 2600, v: 0.55 }); note(90, 0, 0.9, { type: 'sawtooth', to: 700, v: 0.16 }); },
  planeta: () => { note(330, 0, 0.9, { type: 'sine', to: 495 }); note(660, 0.2, 0.8, { type: 'sine', to: 495, v: 0.25 }); },
  ovni: () => [0, 0.16, 0.32, 0.48].forEach((t) => note(500, t, 0.16, { type: 'sine', to: 1000 })),
  robot: () => [660, 990, 550, 1320].forEach((f, i) => note(f, i * 0.12, 0.08, { type: 'square', v: 0.16 })),
  corona: () => { seq([523, 523, 784], 0.13, 0.2, { type: 'square', v: 0.14 }); note(1047, 0.4, 0.5); },
  gema: () => seq([2093, 1760, 2349, 2637, 3136], 0.06, 0.3, { type: 'sine', v: 0.25 }),
  trofeo: () => { seq([392, 523, 659, 784], 0.1, 0.18, { type: 'square', v: 0.14 }); [523, 659, 1047].forEach((f) => note(f, 0.42, 0.6, { v: 0.22 })); },
  dragon: () => { note(140, 0, 0.4, { type: 'sawtooth', to: 320, v: 0.22 }); hiss(0.3, 0.6, { f: 900, to: 300, v: 0.5 }); },
  no: () => seq([330, 247], 0.1, 0.16),
};
export const SOUNDS = Object.keys(S);
export function play(n) {
  if (!on || !S[n]) return;
  try {
    const c = ctx || build(), asked = Date.now();
    if (c.state === 'running') return S[n]();
    // Si tarda en despertar, el sonido ya no viene al caso.
    c.resume().then(() => { if (ctx === c && Date.now() - asked < 700) S[n](); }).catch(() => {});
  } catch { /* sin audio */ }
}
export function speak(text) {
  if (!('speechSynthesis' in window)) return;
  speechSynthesis.cancel();
  const u = new SpeechSynthesisUtterance(text); u.lang = 'es-MX'; u.pitch = 1.4; u.rate = 0.95;
  const v = speechSynthesis.getVoices().find((x) => x.lang.startsWith('es')); if (v) u.voice = v;
  speechSynthesis.speak(u);
}
