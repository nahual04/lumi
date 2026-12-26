// Sonidos sintetizados: sin archivos, funcionan sin internet.
let ctx, out, on = true;
export const setSound = (v) => { on = v; };
const ac = () => {
  if (!ctx) { ctx = new (window.AudioContext || window.webkitAudioContext)(); out = ctx.createGain(); out.gain.value = 0.35; out.connect(ctx.destination); }
  if (ctx.state === 'suspended') ctx.resume();
  return ctx;
};
function note(f, t = 0, d = 0.15, { type = 'triangle', v = 0.5, to } = {}) {
  const c = ac(), at = c.currentTime + t, o = c.createOscillator(), g = c.createGain();
  o.type = type; o.frequency.setValueAtTime(f, at); if (to) o.frequency.exponentialRampToValueAtTime(to, at + d);
  g.gain.setValueAtTime(0.0001, at); g.gain.exponentialRampToValueAtTime(v, at + 0.012); g.gain.exponentialRampToValueAtTime(0.0001, at + d);
  o.connect(g).connect(out); o.start(at); o.stop(at + d + 0.02);
}
const seq = (fs, step, d, o) => fs.forEach((f, i) => note(f, i * step, d, o));
const S = {
  tap: () => note(520, 0, 0.07, { to: 760, v: 0.3 }),
  off: () => note(520, 0, 0.1, { to: 300, v: 0.3 }),
  lumi: () => { note(420, 0, 0.12, { type: 'sine', to: 900 }); note(700, 0.12, 0.14, { type: 'sine', to: 1250 }); },
  start: () => seq([392, 523, 659], 0.09, 0.2),
  done: () => { seq([523, 659, 784, 1047], 0.075, 0.26); note(2093, 0.32, 0.35, { type: 'sine', v: 0.2 }); },
  shake: () => { for (let i = 0; i < 9; i++) note(i % 2 ? 170 : 130, i * 0.085, 0.07, { type: 'square', v: 0.16 }); },
  open: () => { note(200, 0, 0.35, { to: 1200, v: 0.35 }); seq([659, 784, 988, 1319, 1568], 0.08, 0.4, { type: 'sine' }); },
  fanfare: () => { seq([523, 523, 523, 698], 0.13, 0.2, { type: 'square', v: 0.16 }); seq([880, 784, 880, 1047], 0.15, 0.34); [523, 659, 784].forEach((f) => note(f, 0.62, 0.8, { v: 0.25 })); },
  time: () => { for (let i = 0; i < 3; i++) seq([784, 988], 0.12, 0.2, { type: 'sine' }), note(1175, 0.35 * i, 0.3, { type: 'sine' }); },
  no: () => seq([330, 247], 0.1, 0.16),
};
export const play = (n) => { if (!on) return; try { S[n]?.(); } catch { /* sin audio */ } };
export function speak(text) {
  if (!('speechSynthesis' in window)) return;
  speechSynthesis.cancel();
  const u = new SpeechSynthesisUtterance(text); u.lang = 'es-MX'; u.pitch = 1.4; u.rate = 0.95;
  const v = speechSynthesis.getVoices().find((x) => x.lang.startsWith('es')); if (v) u.voice = v;
  speechSynthesis.speak(u);
}
