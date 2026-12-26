// Personajes del perfil: cuerpo entero, con una pose y una animación distinta en cada nivel.
import { star, crown } from './art.js';
const K = '#24104F', V = '#6A35FF', L = '#B8F02A', Y = '#FFD91A', P = '#FF5C93', S = '#38BDFB', O = '#FF8A3D', M = '#1FD6A0', W = '#FFFFFF';

// ---------- Cabezas (en un lienzo de 100 x 100, con la cara centrada en 50, 51) ----------
const oval = (f, rx = 27, ry = 24) => `<ellipse cx="50" cy="51" rx="${rx}" ry="${ry}" fill="${f}"/>`;
const both = (d) => `${d}<g transform="matrix(-1 0 0 1 100 0)">${d}</g>`; // lo mismo de los dos lados
const nose = (f = K, y = 57) => `<path d="M46 ${y - 2}h8l-4 5z" fill="${f}" stroke-width="2"/>`;
const kid = (name, bg, skin, hair, style, shirt, pants) => {
  const back = { largo: `<path d="M24 82C20 40 26 18 50 18s30 22 26 64z" fill="${hair}"/>`, coletas: both(`<circle cx="17" cy="50" r="11" fill="${hair}"/>`), chongo: `<circle cx="50" cy="15" r="11" fill="${hair}"/>`, chino: both(`<circle cx="28" cy="36" r="12" fill="${hair}"/><circle cx="38" cy="24" r="12" fill="${hair}"/>`) }[style] || '';
  const top = style === 'gorra' ? `<path d="M25 42c0-16 10-24 25-24s25 8 25 24z" fill="${P}"/><path d="M50 42h38c0-6-6-9-14-9" fill="${P}"/>` : style === 'chino' ? `<path d="M28 42c4-12 12-16 22-16s18 4 22 16c-10-6-34-6-44 0z" fill="${hair}"/>` : `<path d="M26 48c-2-20 8-28 24-28s26 8 24 28c-6-4-8-8-10-13-8 5-22 6-30 2-2 5-4 8-8 11z" fill="${hair}"/>`;
  return { name, bg, limb: skin, body: shirt, leg: pants, foot: W, head: `${back}<path d="M27 48c0-14 8-22 23-22s23 8 23 22-8 28-23 28-23-14-23-28z" fill="${skin}"/>${top}` };
};
const pet = (name, bg, fur, o) => ({ name, bg, limb: fur, body: fur, leg: fur, foot: fur, ...o });
const tail = (d, f, w = 13) => `<path d="${d}" stroke-width="${w + 9}"/><path d="${d}" stroke="${f}" stroke-width="${w}"/>`;

// El orden es el número guardado en el perfil: los nuevos van siempre al final.
const HERO = [
  kid('Leo', Y, '#F9C8A0', '#5B3420', 'corto', S, V), kid('Mar', P, '#B97A50', K, 'chino', Y, S), kid('Sol', S, '#FFDDBF', O, 'largo', P, V), kid('Noa', L, '#8A5433', K, 'chongo', O, V),
  kid('Teo', '#C9B4FF', '#F9C8A0', K, 'gorra', L, S), kid('Lía', M, '#FFDDBF', '#F5C542', 'coletas', V, P), kid('Ana', O, '#B97A50', '#5B3420', 'largo', M, V), kid('Max', '#FFB3CC', '#8A5433', K, 'corto', Y, M),
  pet('Zorro', S, O, { foot: K, belly: W, back: `${tail('M116 166C150 176 172 160 168 132', O, 20)}<path d="M158 142c-2-12 4-20 12-26 8 8 12 18 8 27-6 5-14 5-20-1z" fill="${W}"/>`, head: `${both(`<path d="M25 44L20 12 45 28z" fill="${O}"/><path d="M28 32l-2-10 9 6z" fill="${K}"/>`)}<path d="M22 46c2-14 12-20 28-20s26 6 28 20c0 14-14 30-28 30S22 60 22 46z" fill="${O}"/><path d="M23 52c12-2 21 2 27 9 6-7 15-11 27-9-4 12-15 24-27 24S27 64 23 52z" fill="${W}"/>${nose()}` }),
  pet('Gato', Y, '#8E7BFF', { belly: '#DCD4FF', back: tail('M118 168C158 178 172 150 156 128', '#8E7BFF', 9), head: `${both(`<path d="M25 46L23 13 45 29z" fill="#8E7BFF"/><path d="M29 33l-1-11 9 7z" fill="${P}"/>`)}${oval('#8E7BFF', 28)}<path d="M50 28v9M42 29l2 7M58 29l-2 7"/>${both('<path d="M27 57l-13-3M27 62l-13 2" stroke-width="2.4"/>')}${nose(P)}` }),
  pet('Perrito', M, '#F6D3A0', { belly: W, back: tail('M118 166C140 164 152 152 156 138', '#A8623A', 9), head: `${oval('#F6D3A0', 26, 25)}<path d="M54 27c13 0 21 10 21 22-8 8-20 4-22-6-1-6-1-11 1-16z" fill="#A8623A"/>${both('<path d="M30 30c-14-4-20 12-17 30 2 9 12 8 14-2 1-9 1-16 3-28z" fill="#A8623A"/>')}<ellipse cx="50" cy="63" rx="13" ry="10" fill="${W}"/><path d="M45 55h10c0 4-2 5-5 5s-5-1-5-5z" fill="${K}"/>`, my: 66, tiny: 1, eyeW: 1 }),
  pet('Panda', L, K, { body: W, belly: W, head: `${both(`<circle cx="26" cy="28" r="11" fill="${K}"/>`)}${oval(W, 28)}${both(`<ellipse cx="39" cy="51" rx="8" ry="10" fill="${K}" transform="rotate(24 39 51)"/>`)}${nose(K, 59)}`, eyeW: 1, eye: W, my: 64 }),
  pet('Conejo', '#C9B4FF', W, { belly: '#FFD3E2', back: `<circle cx="136" cy="164" r="13" fill="${W}"/>`, head: `${both(`<path d="M34 34C24 14 24-6 34-7s13 18 11 38z" fill="${W}"/><path d="M36 22c-4-9-4-18-1-21 4 3 5 12 4 21z" fill="${P}" stroke="none"/>`)}${oval(W, 26, 24)}${nose(P)}` }),
  pet('León', V, Y, { belly: '#FFF0A8', back: `${tail('M118 168C150 176 166 158 162 138', Y, 7)}<circle cx="162" cy="132" r="11" fill="${O}"/>`, head: `<g fill="${O}">${Array.from({ length: 11 }, (_, i) => `<circle cx="${(50 + 27 * Math.sin(i * 0.571)).toFixed(1)}" cy="${(50 - 26 * Math.cos(i * 0.571)).toFixed(1)}" r="11"/>`).join('')}</g>${both(`<circle cx="31" cy="32" r="7" fill="${Y}"/>`)}${oval(Y, 25, 23)}<ellipse cx="50" cy="62" rx="11" ry="8" fill="#FFF0A8" stroke="none"/>${nose(K)}` }),
  pet('Rana', P, '#6FD63A', { belly: '#E4FBB5', head: `${both('<circle cx="33" cy="31" r="12" fill="#6FD63A"/>')}<ellipse cx="50" cy="53" rx="31" ry="22" fill="#6FD63A"/><path d="M23 40q27-9 54 0" stroke="#6FD63A" stroke-width="7"/>${both(`<circle cx="33" cy="31" r="7.500" fill="${W}" stroke-width="2.400"/>`)}<path d="M47 50v.1M53 50v.1"/>`, eyes: [33, 31], my: 58, wide: 1 }),
  pet('Pingüino', O, '#2B4FC7', { belly: W, foot: O, head: `${oval('#2B4FC7', 27, 25)}<path d="M50 40c5-9 22-7 22 9 0 14-10 25-22 25S28 63 28 49c0-16 17-18 22-9z" fill="${W}"/><path d="M42 57q8-6 16 0l-8 8z" fill="${O}"/><path d="M50 26q-2-8 5-11" />`, my: 66, tiny: 1 }),
  pet('Koala', '#FFB3CC', '#A9B4CC', { belly: W, head: `${both(`<circle cx="20" cy="36" r="15" fill="#A9B4CC"/><circle cx="21" cy="37" r="8" fill="${P}" stroke="none"/>`)}${oval('#A9B4CC', 28, 25)}<ellipse cx="50" cy="56" rx="6.500" ry="9" fill="${K}"/>`, my: 67, tiny: 1 }),
  pet('Dino', Y, M, { belly: '#D4F9E8', back: `<path d="M112 172C150 184 176 170 184 140c-14 10-26 8-34-4-12-6-30 0-38 10z" fill="${M}"/><path d="M150 138l4-14 8 14M166 146l10-10 0 14" fill="${O}"/>`, head: `<path d="M32 32l-4-14 14 7 4-15 11 13 11-11 2 16 12-2-6 14z" fill="${O}"/>${oval(M, 28)}<ellipse cx="50" cy="63" rx="20" ry="12" fill="#8BEFCB" stroke="none"/><path d="M45 57v.1M55 57v.1" stroke-width="4"/>`, my: 64, wide: 1 }),
  pet('Unicornio', S, W, { foot: P, belly: '#EFE6FF', back: `${tail('M118 164C152 160 150 190 170 184', P, 12)}`, head: `<path d="M26 74C10 60 14 26 40 20l18 4c-20 10-26 28-22 50z" fill="${P}"/><path d="M43 26L50-6l8 32z" fill="${Y}"/><path d="M46 14l8 4M48 5l5 3"/>${both(`<path d="M31 36l-4-17 14 9z" fill="${W}"/>`)}${oval(W, 25, 24)}<path d="M38 30c4-8 20-9 25-2-4 9-14 13-22 9z" fill="${V}"/><ellipse cx="50" cy="65" rx="14" ry="9" fill="#FFD3E2" stroke="none"/><path d="M45 61v.1M55 61v.1" stroke-width="3.600"/>`, my: 66 }),
  pet('Robot', '#C9B4FF', '#B9C8E8', { belly: S, foot: V, body: '#E6EDFB', head: `<path d="M50 28V12"/><circle cx="50" cy="10" r="6" fill="${P}"/>${both(`<rect x="15" y="42" width="10" height="18" rx="4" fill="${O}"/>`)}<rect x="22" y="27" width="56" height="48" rx="14" fill="#E6EDFB"/><rect x="29" y="35" width="42" height="33" rx="9" fill="${K}"/>`, eye: L, my: 59 }),
];
export const HEROES = [8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 0, 1, 2, 3, 4, 5, 6, 7]; // cómo se muestran: animales primero
export const heroName = (i) => (HERO[i] || HERO[0]).name;

// ---------- Caras ----------
function face(c, mood) {
  const [ex, ey] = c.eyes || [41, 52], my = c.my || 62, e = c.eye || K, x2 = 100 - ex, r = c.eyeW ? 2.8 : 3.4;
  const arc = (x, d) => `<path d="M${x - 5} ${ey + d}q5 ${-d * 3} 10 0" stroke="${e}"/>`;
  const open = [ex, x2].map((x) => `${c.eyeW && e === K ? `<circle cx="${x}" cy="${ey}" r="5" fill="${W}" stroke="none"/>` : ''}<circle cx="${x}" cy="${ey}" r="${r + 0.6}" fill="${e}" stroke="none"/><circle cx="${x + 1.3}" cy="${ey - 1.4}" r="1.200" fill="${e === K ? W : K}" stroke="none"/>`);
  const eyes = { feliz: open.join(''), guino: open[0] + arc(x2, 2), risa: arc(ex, 2) + arc(x2, 2), zen: arc(ex, -1.6) + arc(x2, -1.6), gafas: '' }[mood];
  const w = c.wide ? 11 : c.tiny ? 4.5 : 7, dark = c.eye === L;
  const mouth = mood === 'zen' || mood === 'gafas' ? `<path d="M${50 - w} ${my}q${w} ${c.tiny ? 4 : 6} ${w * 2} 0" stroke="${dark ? L : K}"/>` : `<path d="M${50 - w} ${my}h${w * 2}c0 ${c.tiny ? 6 : 10}-${w * 2} ${c.tiny ? 6 : 10}-${w * 2} 0z" fill="${dark ? L : P}" stroke-width="2.600"/>`;
  const glasses = mood === 'gafas' ? `<path d="M${ex - 9} ${ey - 5}h${x2 - ex + 18}" stroke-width="4"/><path d="M${ex - 9} ${ey - 5}h17v5c0 9-17 9-17 0zM${x2 - 8} ${ey - 5}h17v5c0 9-17 9-17 0z" fill="${V}"/><path d="M${ex - 4} ${ey - 1}l3 3M${x2 - 3} ${ey - 1}l3 3" stroke="${W}" stroke-width="2.400"/>` : '';
  return `<g class="h-eyes" style="transform-origin:50px ${ey}px">${eyes}</g>${mouth}${glasses}${dark ? '' : both(`<circle cx="32" cy="61" r="3.600" fill="${P}" stroke="none" opacity=".55"/>`)}`;
}

// ---------- Poses: una por nivel ----------
const cape = (f) => `<path class="h-cape" d="M78 120C56 146 38 172 30 204c18-8 30 2 44-4 12 6 40 6 52 0 14 6 26-4 44 4-8-32-26-58-48-84z" fill="${f}"/>`;
const downL = ['M78 130Q62 142 60 158', 60, 160], downR = ['M122 130Q138 142 140 158', 140, 160], legL = ['M88 166V198', 83, 203], legR = ['M112 166V198', 117, 203];
const sparks = (l) => l.map(([x, y, r, f], i) => `<g class="h-spark" style="transform-origin:${x}px ${y}px;animation-delay:${-i * 0.45}s">${star(x, y, r, f)}</g>`).join('');
const POSES = [
  { id: 'saluda', name: 'saludar', mood: 'feliz', aL: downL, aR: ['M122 131Q150 132 162 104', 163, 100], lL: legL, lR: legR },
  { id: 'firme', name: 'posar con orgullo', mood: 'guino', aL: ['M78 130Q42 140 74 160', 74, 160], aR: ['M122 130Q158 140 126 160', 126, 160], lL: ['M88 166L78 198', 73, 203], lR: ['M112 166L122 198', 127, 203], back: sparks([[34, 70, 10, Y], [166, 76, 8, W]]) },
  { id: 'farol', name: 'alumbrar con su farol', mood: 'feliz', aL: downL, aR: ['M122 131Q146 136 162 112', 163, 110], lL: legL, lR: legR,
    hold: `<circle class="h-glow" cx="164" cy="140" r="27" fill="${Y}" stroke="none" style="transform-origin:164px 140px"/><path d="M155 124q9-14 18 0"/><rect x="152" y="124" width="24" height="32" rx="7" fill="${Y}"/><path d="M149 124h30M149 156h30" stroke-width="6"/><path d="M164 132c6 6 6 14 0 15-6-1-6-9 0-15z" fill="${O}" stroke-width="3"/>` },
  { id: 'salta', name: 'saltar con una estrella', mood: 'risa', aL: ['M78 131Q50 130 36 106', 35, 103], aR: ['M122 131Q150 130 164 106', 165, 103], lL: ['M88 166Q66 172 68 190', 63, 194], lR: ['M112 166Q134 172 132 190', 137, 194], hold: star(168, 78, 24, Y), back: sparks([[22, 70, 9, P], [30, 172, 8, S], [172, 168, 8, L]]) },
  { id: 'vuela', name: 'volar con capa', mood: 'risa', aL: ['M78 130Q48 140 74 158', 74, 158], aR: ['M122 130Q152 122 166 92', 167, 89], lL: ['M88 166Q82 184 68 194', 63, 198], lR: ['M112 166Q110 188 98 202', 93, 206], back: `<path class="h-wind" d="M22 96h22M10 122h26M20 150h20" stroke="${W}"/>${cape(P)}` },
  { id: 'medita', name: 'flotar en la luna', mood: 'zen', aL: ['M78 131Q56 144 58 168', 58, 171], aR: ['M122 131Q144 144 142 168', 142, 171], lL: ['M88 168Q56 176 72 190Q88 194 104 190', 108, 190], lR: ['M112 168Q144 176 128 190Q112 194 96 190', 92, 190], back: `<path class="h-moon" d="M150 6A92 92 0 1 0 190 142 78 78 0 0 1 150 6z" fill="${Y}"/>${sparks([[170, 66, 10, W], [182, 104, 7, S]])}` },
  { id: 'baila', name: 'bailar bajo el sol', mood: 'gafas', aL: ['M78 131Q50 128 38 102', 37, 98], aR: ['M122 131Q150 134 160 158', 161, 161], lL: legL, lR: ['M112 166Q136 172 146 190', 152, 192], back: `<g class="h-sun"><path d="${Array.from({ length: 12 }, (_, i) => { const a = i * Math.PI / 6, p = (r, b) => `${(100 + r * Math.sin(b)).toFixed(1)} ${(92 - r * Math.cos(b)).toFixed(1)}`; return `M${p(76, a - 0.12)}L${p(98, a)}L${p(76, a + 0.12)}z`; }).join('')}" fill="${O}"/></g>` },
  { id: 'galaxia', name: 'brillar en la galaxia', mood: 'risa', crown: 1, aL: ['M78 131Q54 138 34 118', 32, 116], aR: ['M122 131Q146 138 166 118', 168, 116], lL: ['M88 166Q80 184 84 198', 80, 203], lR: ['M112 166Q120 184 116 198', 120, 203], back: `${cape(V)}<g class="h-orbit"><circle cx="100" cy="2" r="11" fill="${S}"/><path d="M84 6q16 8 32-8"/><circle cx="196" cy="110" r="9" fill="${P}"/><circle cx="6" cy="130" r="8" fill="${L}"/></g>${sparks([[24, 60, 9, Y], [178, 58, 9, Y]])}` },
];
/** Pose de un nivel. Después del 8 se repiten, con corona: así cada nivel nuevo siempre cambia. */
export const poseOf = (level) => { const n = Math.max(1, level | 0) - 1, p = POSES[n % POSES.length]; return n < POSES.length ? p : { ...p, crown: 1 }; };

const limb = ([d], f, w) => `<path d="${d}" stroke-width="${w + 9}"/><path d="${d}" stroke="${f}" stroke-width="${w}"/>`;
/** El personaje i en la pose de su nivel. bust: solo cabeza y hombros. still: sin moverse. */
export function hero(i, level = 1, { bust = false, still = false } = {}) {
  const c = HERO[i] || HERO[0], p = poseOf(level);
  const arm = (a, side) => `<g class="h-arm h-${side}">${side === 'ar' && p.hold ? `<g class="h-hold">${p.hold}</g>` : ''}${limb(a, c.limb, 13)}<circle cx="${a[1]}" cy="${a[2]}" r="9" fill="${c.limb}"/></g>`;
  const leg = (a, side) => `<g class="h-leg h-${side}">${limb(a, c.leg, 16)}<ellipse cx="${a[1]}" cy="${a[2]}" rx="14" ry="9" fill="${c.foot}"/></g>`;
  return `<svg class="buddy ${still ? '' : `live h-${p.id}`} ${bust ? 'bust' : ''}" viewBox="0 0 ${bust ? '144 144' : '208 246'}" aria-hidden="true"><g transform="translate(${bust ? '-28 14' : '4 20'})">${bust ? `<rect x="28" y="-14" width="144" height="144" fill="${c.bg}"/>` : '<ellipse class="h-shadow" cx="100" cy="213" rx="46" ry="7" fill="#24104f" opacity=".22"/>'}
  <g stroke="${K}" stroke-width="4.600" stroke-linejoin="round" stroke-linecap="round" fill="none"><g class="h-all">${bust ? '' : p.back || ''}${c.back ? `<g class="h-tail">${c.back}</g>` : ''}${leg(p.lL, 'll')}${leg(p.lR, 'lr')}
  <path d="M100 108c22 0 30 14 30 36 0 20-10 30-30 30s-30-10-30-30c0-22 8-36 30-36z" fill="${c.body}"/>${c.belly ? `<ellipse cx="100" cy="146" rx="17" ry="20" fill="${c.belly}" stroke="none"/>` : `<g transform="translate(100 146)">${star(0, 0, 11, W)}</g>`}
  ${bust ? '' : arm(p.aL, 'al') + arm(p.aR, 'ar')}<g class="h-head"><g transform="translate(20 -7.600) scale(1.600)" stroke-width="2.900">${c.head}${face(c, p.mood)}${p.crown ? `<g transform="translate(17 8) scale(.66)">${crown(6)}</g>` : ''}</g></g></g></g></g></svg>`;
}
