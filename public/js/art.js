// Todas las ilustraciones de LUMI, en SVG propio. Trazo tinta + colores planos.
const K = '#24104F', V = '#6A35FF', L = '#B8F02A', Y = '#FFD91A', P = '#FF5C93', S = '#38BDFB', O = '#FF8A3D', M = '#1FD6A0', W = '#FFFFFF', C = '#FFE9C9', B = '#A8623A';
const pic = (body, cls = '') => `<svg class="pic ${cls}" viewBox="0 0 100 100" aria-hidden="true"><g stroke="${K}" stroke-width="3.4" stroke-linejoin="round" stroke-linecap="round" fill="none">${body}</g></svg>`;
const eyes = (x, y, g = 12, r = 2.6) => `<g fill="${K}" stroke="none"><circle cx="${x - g / 2}" cy="${y}" r="${r}"/><circle cx="${x + g / 2}" cy="${y}" r="${r}"/></g><path d="M${x - 4} ${y + 5}q4 4 8 0"/>`;
const shine = (d) => `<path d="${d}" stroke="#fff" stroke-width="4" opacity=".75"/>`;

const ACT = {
  despertar: ['Despertar', 'yellow', `<path d="M14 72h72" /><path d="M24 72a26 26 0 0 1 52 0z" fill="${Y}"/><path d="M50 34V20M24 45l-9-9M76 45l9-9M12 60H6M94 60h-6"/>${eyes(50, 58, 16)}<path d="M26 84h48"/>`],
  cama: ['Tender la cama', 'violet', `<path d="M12 28v56M88 52v32M12 74h76"/><rect x="12" y="50" width="76" height="24" rx="6" fill="${S}"/><rect x="17" y="38" width="28" height="16" rx="7" fill="${W}"/><path d="M42 50c0 10 6 12 12 12h34v-6a6 6 0 0 0-6-6z" fill="${P}"/><path d="M70 22l3 7 7 1-5 5 1 7-6-4-6 4 1-7-5-5 7-1z" fill="${Y}"/>`],
  dientes: ['Lavar dientes', 'sky', `<path d="M30 26c-14 0-18 14-14 28 3 11 5 30 12 30s5-20 13-20 6 20 13 20 9-19 12-30c4-14 0-28-14-28-6 0-7 3-11 3s-5-3-11-3z" fill="${W}"/>${eyes(41, 46, 16)}<path d="M66 90l18-58" stroke-width="11"/><path d="M66 90l18-58" stroke="${P}" stroke-width="5"/><path d="M79 16l12 4-5 17-12-4z" fill="${W}"/><circle cx="66" cy="20" r="5" fill="${S}"/><circle cx="56" cy="12" r="3" fill="${S}"/>`],
  desayuno: ['Desayunar', 'orange', `<path d="M10 50h80c0 22-15 34-40 34S10 72 10 50z" fill="${P}"/><path d="M16 50c2-10 12-14 34-14s32 4 34 14z" fill="${W}"/><circle cx="34" cy="43" r="6" fill="${O}"/><circle cx="50" cy="41" r="6" fill="${Y}"/><circle cx="65" cy="44" r="5" fill="${L}"/><path d="M72 38l14-22"/><circle cx="88" cy="13" r="6" fill="${S}"/>${eyes(50, 63, 18)}`],
  vestirse: ['Vestirme', 'mint', `<path d="M36 18L12 32l8 20 10-5v37h40V47l10 5 8-20-24-14c-3 8-8 11-14 11s-11-3-14-11z" fill="${Y}"/><path d="M30 62h40M30 72h40" stroke="${P}" stroke-width="6"/><path d="M30 47v37h40V47"/><path d="M50 38l3 6 6 1-4 4 1 6-6-3-6 3 1-6-4-4 6-1z" fill="${W}"/>`],
  escuela: ['Ir a la escuela', 'yellow', `<path d="M38 22c0-14 24-14 24 0"/><path d="M22 44c0-16 10-22 28-22s28 6 28 22v34a8 8 0 0 1-8 8H30a8 8 0 0 1-8-8z" fill="${V}"/><path d="M22 56c-8 0-10 4-10 10v12h10M78 56c8 0 10 4 10 10v12H78" fill="${P}"/><rect x="32" y="56" width="36" height="22" rx="5" fill="${L}"/><path d="M32 65h36M50 62v7"/><circle cx="42" cy="40" r="3" fill="${W}" stroke="none"/><circle cx="58" cy="40" r="3" fill="${W}" stroke="none"/><path d="M45 45q5 5 10 0" stroke="${W}"/>`],
  tarea: ['Hacer tarea', 'pink', `<rect x="16" y="16" width="54" height="70" rx="7" fill="${W}"/><path d="M16 23a7 7 0 0 1 7-7h7v70h-7a7 7 0 0 1-7-7z" fill="${S}"/><path d="M40 34h20M40 46h20M40 58h12"/><path d="M52 78l4-14 28-34 10 8-28 34z" fill="${Y}"/><path d="M78 37l10 8M56 64l10 8"/>`],
  leer: ['Leer', 'lime', `<path d="M50 34c-8-8-24-10-38-8v50c14-2 30 0 38 8 8-8 24-10 38-8V26c-14-2-30 0-38 8z" fill="${W}"/><path d="M50 34v50"/><path d="M22 40c6 0 12 1 18 4M22 52c6 0 12 1 18 4M78 40c-6 0-12 1-18 4"/><path d="M69 54l3 6 6 1-4 4 1 7-6-3-6 3 1-7-4-4 6-1z" fill="${P}"/><path d="M50 22l3-8M36 18l-3-7M66 18l4-7"/>`],
  comer: ['Comer', 'mint', `<circle cx="50" cy="54" r="32" fill="${W}"/><circle cx="50" cy="54" r="23" fill="${S}"/><path d="M34 54c-2-10 8-16 16-13 8-5 18 2 15 10 5 8-3 17-11 14-9 5-19-1-20-11z" fill="${W}"/><circle cx="49" cy="53" r="7" fill="${Y}"/><path d="M8 24v14a6 6 0 0 0 12 0V24M14 24v60M92 84V22c-8 4-10 18-8 32h8"/>`],
  bano: ['Bañarme', 'sky', `<path d="M10 52h80v8c0 14-8 22-20 22H30C18 82 10 74 10 60z" fill="${W}"/><path d="M26 82l-4 8M74 82l4 8"/><path d="M80 52V24a8 8 0 0 0-16 0"/><circle cx="28" cy="46" r="9" fill="${S}"/><circle cx="44" cy="42" r="11" fill="${S}"/><circle cx="58" cy="47" r="7" fill="${S}"/><circle cx="34" cy="24" r="5" fill="${W}"/><circle cx="50" cy="18" r="3.5" fill="${W}"/>${eyes(50, 64, 20)}`],
  jugar: ['Jugar', 'lime', `<circle cx="50" cy="50" r="35" fill="${W}"/><path d="M50 15c-12 10-14 24-10 35-12 0-20 6-25 12a35 35 0 0 1 35-47z" fill="${P}"/><path d="M85 48c-14-6-28-4-45 2 4 14 12 24 26 31a35 35 0 0 0 19-33z" fill="${S}"/><path d="M15 62c5-6 13-12 25-12"/><circle cx="40" cy="50" r="6" fill="${Y}"/>`],
  ordenar: ['Ordenar juguetes', 'orange', `<path d="M28 46l4-22 18 4-2 18z" fill="${S}"/><circle cx="64" cy="34" r="14" fill="${Y}"/><path d="M54 24l20 20"/><path d="M12 46h76l-6 38H18z" fill="${V}"/><path d="M12 46h76v10H14z" fill="${P}"/><circle cx="42" cy="68" r="2.8" fill="${W}" stroke="none"/><circle cx="58" cy="68" r="2.8" fill="${W}" stroke="none"/><path d="M45 73q5 5 10 0" stroke="${W}"/>`],
  mascota: ['Cuidar mascota', 'orange', `<path d="M24 34C10 26 6 46 14 60c6 4 10 0 12-4M76 34c14-8 18 12 10 26-6 4-10 0-12-4" fill="${B}"/><path d="M50 20c20 0 28 14 28 32S68 84 50 84 22 70 22 52s8-32 28-32z" fill="${C}"/><path d="M56 22c14 2 22 14 21 30-10 4-20-2-21-12z" fill="${B}"/><circle cx="38" cy="48" r="3.4" fill="${K}"/><circle cx="64" cy="46" r="3" fill="${W}"/><path d="M44 58h12l-6 7z" fill="${K}"/><path d="M50 65c0 6-10 6-10 1M50 65c0 6 10 6 10 1"/><path d="M46 71v6a4 4 0 0 0 8 0v-6" fill="${P}"/>`],
  musica: ['Practicar música', 'violet', `<path d="M60 36L84 12l6 6-24 24" fill="${Y}"/><path d="M58 34c-8-6-18 0-20 6-2 5-6 5-12 7-12 4-16 20-6 31s28 8 33-4c2-6 3-9 8-11 7-3 12-12 6-19z" fill="${P}"/><circle cx="40" cy="62" r="8" fill="${K}"/><path d="M27 66l8 8M38 64l42-44" /><path d="M16 14v16M16 14l14-4v16"/><circle cx="12" cy="31" r="4" fill="${K}"/><circle cx="26" cy="27" r="4" fill="${K}"/>`],
  agua: ['Tomar agua', 'sky', `<path d="M24 24h52l-7 60H31z" fill="${W}"/><path d="M27 46c8-6 14 4 23 0s16-4 23 0l-4 38H31z" fill="${S}"/><path d="M58 46l8-34h14" stroke-width="9"/><path d="M58 46l8-34h14" stroke="${P}" stroke-width="3.6"/>${eyes(48, 62, 16)}<path d="M24 24h52"/>`],
  deporte: ['Hacer deporte', 'lime', `<path d="M10 62c0-10 2-22 8-26 6 8 14 8 20 2l18 18c6 5 16 4 26 8 8 3 10 8 9 14H16c-5 0-6-6-6-16z" fill="${P}"/><path d="M10 68c20 4 30 4 81 4v6a6 6 0 0 1-6 6H18c-5 0-8-6-8-16z" fill="${W}"/><path d="M42 44l-7 7M49 50l-7 7M56 56l-6 6"/><path d="M64 26h20M72 38h16M56 14h16"/>`],
  dibujar: ['Dibujar', 'pink', `<path d="M50 18C26 18 10 32 10 52s18 32 32 32c8 0 9-6 6-11-4-7 2-12 10-12h16c10 0 16-6 16-15 0-17-18-28-40-28z" fill="${C}"/><circle cx="28" cy="50" r="6" fill="${P}"/><circle cx="38" cy="34" r="6" fill="${Y}"/><circle cx="57" cy="32" r="6" fill="${S}"/><circle cx="74" cy="43" r="6" fill="${L}"/><path d="M62 88l24-32" stroke-width="9"/><path d="M62 88l24-32" stroke="${O}" stroke-width="3.6"/>`],
  dormir: ['Dormir', 'violet', `<path d="M62 14a37 37 0 1 0 24 52A31 31 0 0 1 62 14z" fill="${Y}"/><path d="M28 52q5 5 10 0M46 58q5 5 10 0M36 66q4 4 9 1"/><path d="M70 20h12L70 34h12M86 42h8l-8 9h8" stroke-width="3"/>`],
};
export const ACT_IDS = Object.keys(ACT);
export const actName = (id) => ACT[id][0];
export const actColor = (id) => ACT[id][1];
export const actPic = (id) => pic(ACT[id]?.[2] || ACT.despertar[2]);

const PRIZE = {
  hongo: `<path d="M38 52h24l4 30a6 6 0 0 1-6 6H40a6 6 0 0 1-6-6z" fill="${C}"/><path d="M10 52C10 28 28 14 50 14s40 14 40 38c0 5-80 5-80 0z" fill="${P}"/><circle cx="34" cy="34" r="7" fill="${W}"/><circle cx="60" cy="28" r="6" fill="${W}"/><circle cx="74" cy="44" r="5" fill="${W}"/>${eyes(50, 66, 14)}`,
  cactus: `<path d="M36 62V32a14 14 0 0 1 28 0v30z" fill="${M}"/><path d="M36 50h-8a8 8 0 0 1-8-8v-6M64 46h8a8 8 0 0 0 8-8v-6" stroke-width="10"/><path d="M36 50h-8a8 8 0 0 1-8-8v-6M64 46h8a8 8 0 0 0 8-8v-6" stroke="${M}" stroke-width="4"/><circle cx="50" cy="16" r="6" fill="${P}"/><path d="M28 62h44l-5 26H33z" fill="${O}"/>${eyes(50, 38, 12)}`,
  caracol: `<path d="M12 82c10 4 60 4 70 0 8-4 8-20 6-30" stroke-width="14"/><path d="M12 82c10 4 60 4 70 0 8-4 8-20 6-30" stroke="${L}" stroke-width="8"/><circle cx="44" cy="52" r="28" fill="${V}"/><path d="M44 52a6 6 0 0 1 10 4c0 8-8 12-16 9-10-4-12-18-4-25 10-8 26-3 29 9" stroke="${Y}" stroke-width="5"/><path d="M84 46l-4-14M92 46l3-13"/><circle cx="79" cy="29" r="4" fill="${W}"/><circle cx="95" cy="30" r="4" fill="${W}"/>`,
  bellota: `<path d="M24 46h52c0 24-14 34-26 42-12-8-26-18-26-42z" fill="${O}"/><path d="M16 46c0-16 14-24 34-24s34 8 34 24c0 5-68 5-68 0z" fill="${B}"/><path d="M50 22c0-6 2-10 7-13"/>${eyes(50, 60, 16)}`,
  flor: `<path d="M50 58v32M50 80c-10 0-16-4-18-12 10-1 16 4 18 12z" fill="${M}"/><g fill="${P}"><circle cx="50" cy="20" r="13"/><circle cx="69" cy="33" r="13"/><circle cx="62" cy="55" r="13"/><circle cx="38" cy="55" r="13"/><circle cx="31" cy="33" r="13"/></g><circle cx="50" cy="39" r="15" fill="${Y}"/>${eyes(50, 37, 11, 2.2)}`,
  huevo: `<path d="M50 12c18 0 30 26 30 46S68 88 50 88 20 78 20 58s12-46 30-46z" fill="${W}"/><path d="M22 48l10 8 9-8 9 8 9-8 9 8 10-8c3 12 2 22-1 28H23c-3-6-4-16-1-28z" fill="${S}"/><circle cx="42" cy="28" r="4" fill="${P}"/><circle cx="58" cy="36" r="4" fill="${Y}"/>`,
  cometa: `<path d="M56 8l30 30-24 28L26 40z" fill="${Y}"/><path d="M56 8l6 58L26 40z" fill="${P}"/><path d="M26 40l60-2M62 66c-4 12-16 4-20 12s-14 4-20 12"/><path d="M42 78l-8-6v12zM42 78l8 4-8 6z" fill="${S}"/>`,
  patito: `<path d="M20 58c0 18 14 28 32 28s34-10 34-30c-10 4-16 4-22-2z" fill="${Y}"/><circle cx="42" cy="36" r="22" fill="${Y}"/><path d="M22 38c-10-2-14 2-14 6 6 4 12 4 18 2z" fill="${O}"/><circle cx="36" cy="32" r="3.2" fill="${K}"/><path d="M50 66c6 8 18 6 22-4"/>`,
  pez: `<path d="M66 50l24-20v40z" fill="${O}"/><path d="M8 50c8-18 22-26 36-26s24 12 30 26c-6 14-16 26-30 26S16 68 8 50z" fill="${Y}"/><path d="M46 25c-6 16-6 34 0 50M60 34c-4 10-4 22 0 32" stroke="${P}" stroke-width="6"/><circle cx="28" cy="46" r="4" fill="${K}"/><path d="M18 58q6 3 10-1"/><circle cx="12" cy="24" r="4" fill="${S}"/><circle cx="22" cy="12" r="3" fill="${S}"/>`,
  concha: `<path d="M50 84L14 48c0-20 14-32 36-32s36 12 36 32z" fill="${P}"/><path d="M50 84L32 24M50 84V16M50 84l18-60M50 84L18 36M50 84l32-48"/><path d="M36 84h28l-6-10H42z" fill="${Y}"/>`,
  barco: `<path d="M50 10v52" /><path d="M54 14c18 10 26 26 28 42H54z" fill="${P}"/><path d="M46 24c-12 8-20 20-22 32h22z" fill="${Y}"/><path d="M10 62h80c-4 14-12 22-24 22H34C22 84 14 76 10 62z" fill="${V}"/><path d="M6 90c8-5 14 4 22 0s14 4 22 0 14 4 22 0 14 4 22 0" stroke="${S}" stroke-width="5"/>`,
  pulpo: `<path d="M24 60c-4 10-14 8-14 18M36 66c0 10-8 12-8 20M64 66c0 10 8 12 8 20M76 60c4 10 14 8 14 18M50 68v20" stroke-width="12"/><path d="M24 60c-4 10-14 8-14 18M36 66c0 10-8 12-8 20M64 66c0 10 8 12 8 20M76 60c4 10 14 8 14 18M50 68v20" stroke="${V}" stroke-width="6"/><path d="M20 44c0-20 12-32 30-32s30 12 30 32-10 28-30 28-30-8-30-28z" fill="${V}"/><circle cx="40" cy="44" r="7" fill="${W}"/><circle cx="60" cy="44" r="7" fill="${W}"/><circle cx="41" cy="45" r="2.6" fill="${K}"/><circle cx="59" cy="45" r="2.6" fill="${K}"/><path d="M45 57q5 5 10 0"/>`,
  ballena: `<path d="M10 54c0-18 16-26 34-26 20 0 26 14 32 22 4-2 4-10 0-16 8 0 12 2 14 6 2-6 6-6 8-6 0 18-6 26-14 32-4 12-18 18-36 18-24 0-38-12-38-30z" fill="${S}"/><path d="M12 62c14 6 40 6 56 0-4 14-14 22-28 22-16 0-26-10-28-22z" fill="${W}"/><circle cx="28" cy="50" r="3.2" fill="${K}"/><path d="M44 28V16M44 16c-2-6-8-7-12-4M44 16c2-6 8-7 12-4"/>`,
  ancla: `<path d="M50 28v58M34 40h32M14 56c0 18 16 30 36 30s36-12 36-30" stroke-width="13"/><path d="M50 28v58M34 40h32M14 56c0 18 16 30 36 30s36-12 36-30" stroke="${Y}" stroke-width="6.5"/><circle cx="50" cy="19" r="9" fill="${P}"/>`,
  cangrejo: `<path d="M22 66l-12 6M24 74l-8 10M78 66l12 6M76 74l8 10M24 52L16 40M76 52l8-12"/><path d="M16 42C4 36 4 18 16 14c-2 8 2 10 8 8 4 8 0 18-8 20zM84 42c12-6 12-24 0-28 2 8-2 10-8 8-4 8 0 18 8 20z" fill="${P}"/><path d="M18 62c0-14 14-20 32-20s32 6 32 20-14 22-32 22-32-8-32-22z" fill="${P}"/><path d="M42 44V32M58 44V32"/><circle cx="42" cy="28" r="5" fill="${W}"/><circle cx="58" cy="28" r="5" fill="${W}"/><path d="M42 66q8 7 16 0"/>`,
  perla: `<path d="M12 60c4-24 18-36 38-36s34 12 38 36z" fill="${V}"/><path d="M50 24v30M34 28l6 26M66 28l-6 26"/><circle cx="50" cy="58" r="13" fill="${W}"/>${shine('M44 54q2-4 6-4')}<path d="M10 62c10 6 24 8 40 8s30-2 40-8c0 14-16 24-40 24S10 76 10 62z" fill="${P}"/>`,
  cohete: `<path d="M34 56L18 70l2 14 16-10M66 56l16 14-2 14-16-10" fill="${P}"/><path d="M40 78c0 8 6 10 10 18 4-8 10-10 10-18z" fill="${Y}"/><path d="M50 6c14 10 20 26 18 44l-4 28H36l-4-28C30 32 36 16 50 6z" fill="${W}"/><path d="M50 6c7 5 12 12 15 20H35c3-8 8-15 15-20z" fill="${V}"/><circle cx="50" cy="44" r="9" fill="${S}"/>`,
  planeta: `<circle cx="50" cy="50" r="28" fill="${O}"/><path d="M26 38c14 6 32 4 44-6M24 58c18 6 40 4 52-6" stroke="${Y}" stroke-width="6"/><circle cx="50" cy="50" r="28"/><path d="M28 34C10 40 2 54 8 62c8 10 34 6 56-6s34-28 28-36c-4-6-12-6-22-3" stroke-width="10"/><path d="M28 34C10 40 2 54 8 62c8 10 34 6 56-6s34-28 28-36c-4-6-12-6-22-3" stroke="${P}" stroke-width="4"/>`,
  ovni: `<path d="M36 64l-12 28h52L64 64z" fill="${L}" opacity=".8"/><path d="M28 42c0-16 8-28 22-28s22 12 22 28z" fill="${S}"/>${eyes(50, 30, 12)}<path d="M6 54c0-10 18-16 44-16s44 6 44 16-18 16-44 16S6 64 6 54z" fill="${V}"/><circle cx="24" cy="55" r="4" fill="${Y}"/><circle cx="50" cy="59" r="4" fill="${Y}"/><circle cx="76" cy="55" r="4" fill="${Y}"/>`,
  robot: `<path d="M50 20v-8M18 46h-8v14h8M82 46h8v14h-8"/><circle cx="50" cy="9" r="5" fill="${P}"/><rect x="18" y="20" width="64" height="48" rx="14" fill="${S}"/><rect x="27" y="30" width="46" height="24" rx="10" fill="${K}"/><circle cx="40" cy="42" r="5" fill="${L}" stroke="none"/><circle cx="60" cy="42" r="5" fill="${L}" stroke="none"/><path d="M42 61h16"/><path d="M34 68h32v20H34z" fill="${Y}"/><circle cx="50" cy="78" r="4" fill="${P}"/>`,
  corona: `<path d="M12 28l18 18 20-32 20 32 18-18-8 50H20z" fill="${Y}"/><path d="M18 66h64l-2 16H20z" fill="${O}"/><circle cx="50" cy="13" r="5" fill="${P}"/><circle cx="12" cy="27" r="5" fill="${S}"/><circle cx="88" cy="27" r="5" fill="${S}"/><circle cx="50" cy="52" r="6" fill="${P}"/>`,
  gema: `<path d="M26 18h48l18 22-42 48L8 40z" fill="${S}"/><path d="M8 40h26l16 48z" fill="${P}"/><path d="M92 40H66L50 88z" fill="${L}"/><path d="M26 18l8 22 16-22 16 22 8-22" fill="${Y}"/><path d="M8 40h84M34 40l16 48 16-48"/>`,
  trofeo: `<path d="M26 22H10c0 18 6 26 20 28M74 22h16c0 18-6 26-20 28"/><path d="M24 14h52c0 28-8 46-26 46S24 42 24 14z" fill="${Y}"/><path d="M50 60v14"/><path d="M32 74h36v14H32z" fill="${V}"/><path d="M50 22l4 8 9 1-7 6 2 9-8-4-8 4 2-9-7-6 9-1z" fill="${W}"/>`,
  dragon: `<path d="M22 44C6 38 6 20 14 14c4 8 12 10 20 14M78 44c16-6 16-24 8-30-4 8-12 10-20 14" fill="${P}"/><path d="M36 20l-6-12 14 8M64 20l6-12-14 8" fill="${Y}"/><path d="M50 14c18 0 28 12 28 30 0 10-4 14-4 22 0 12-10 20-24 20s-24-8-24-20c0-8-4-12-4-22 0-18 10-30 28-30z" fill="${M}"/><path d="M34 62c0-8 8-10 16-10s16 2 16 10-6 14-16 14-16-6-16-14z" fill="${L}"/><circle cx="39" cy="38" r="4" fill="${K}"/><circle cx="61" cy="38" r="4" fill="${K}"/><path d="M44 60v1M56 60v1M43 67q7 5 14 0"/>`,
};
export const prizePic = (id) => pic(PRIZE[id] || PRIZE.gema);

const BADGE = {
  chispa: `<path d="M50 12l8 28 30 10-30 10-8 28-8-28-30-10 30-10z" fill="#fff"/>`,
  fuego: `<path d="M52 8c4 16 26 24 26 48a28 28 0 0 1-56 0c0-12 6-18 10-26 4 6 6 8 10 10 0-14 2-24 10-32z" fill="#fff"/><path d="M50 52c2 8 12 12 12 22a12 12 0 0 1-24 0c0-8 8-12 12-22z" fill="${O}"/>`,
  sol: `<circle cx="50" cy="50" r="20" fill="#fff"/><path d="M50 8v12M50 80v12M8 50h12M80 50h12M20 20l9 9M71 71l9 9M80 20l-9 9M29 71l-9 9"/>${eyes(50, 47, 14)}`,
  check: `<circle cx="50" cy="50" r="34" fill="#fff"/><path d="M34 51l12 12 22-25" stroke-width="8"/>`,
  reloj: `<circle cx="50" cy="54" r="32" fill="#fff"/><path d="M50 34v20l13 8M42 10h16M50 10v12" stroke-width="5"/>`,
  rayo: `<path d="M58 8L20 56h26l-6 36 40-50H54z" fill="#fff"/>`,
  cofre: `<path d="M14 46c0-18 8-26 20-26h32c12 0 20 8 20 26z" fill="#fff"/><path d="M14 46h72v36H14z" fill="#fff"/><rect x="42" y="40" width="16" height="18" rx="4" fill="${Y}"/>`,
};
export const badgePic = (id) => pic(BADGE[id]);

const CH = [[L, '#7CB518', O], [S, '#1478D4', W], ['#9B6BFF', '#4A1FC7', Y]];
export function chest(tier) {
  const [a, b, c] = CH[tier];
  return `<svg class="chest" viewBox="0 0 140 130" aria-hidden="true"><g stroke="${K}" stroke-width="4" stroke-linejoin="round" stroke-linecap="round">
  <ellipse cx="70" cy="122" rx="56" ry="6" fill="${K}" opacity=".25" stroke="none"/>
  <path class="chest-in" d="M16 60h108v14H16z" fill="${K}"/><g class="chest-glow" stroke="none"><path d="M24 62L4 0h132l-20 62z" fill="${Y}" opacity=".9"/><path d="M46 62L36 0h68L94 62z" fill="#fff" opacity=".7"/></g>
  <path d="M14 62h112v46a10 10 0 0 1-10 10H24a10 10 0 0 1-10-10z" fill="${b}"/><path d="M32 62v56M108 62v56" stroke="${c}" stroke-width="9"/><path d="M27 62v56M37 62v56M103 62v56M113 62v56" stroke-width="3"/>
  <g fill="#fff" stroke="none"><circle cx="56" cy="92" r="5"/><circle cx="84" cy="92" r="5"/></g><g fill="${K}" stroke="none"><circle cx="57" cy="93" r="2.6"/><circle cx="83" cy="93" r="2.6"/></g><path d="M62 103q8 6 16 0" fill="none"/>
  <g class="chest-lid"><path d="M10 62c0-32 12-44 34-44h52c22 0 34 12 34 44z" fill="${a}"/><path d="M32 60c0-24 3-36 9-41M108 60c0-24-3-36-9-41" fill="none" stroke="${c}" stroke-width="9"/><path d="M27 60c0-22 3-36 9-41M37 60c0-24 3-34 9-41M113 60c0-22-3-36-9-41M103 60c0-24-3-34-9-41" fill="none" stroke-width="3"/><path d="M52 30h22" stroke="#fff" stroke-width="5" opacity=".7"/><rect x="58" y="48" width="24" height="26" rx="7" fill="${Y}"/><circle cx="70" cy="58" r="3.4" fill="${K}"/><path d="M70 60v6"/></g></g></svg>`;
}

/** Lumi, la luciérnaga. Ánimos: feliz | fiesta | sueño | piensa | calma */
export function lumi(mood = 'feliz', cls = '') {
  const face = {
    feliz: `<g class="l-eyes"><ellipse cx="80" cy="100" rx="8" ry="10" fill="${K}"/><ellipse cx="120" cy="100" rx="8" ry="10" fill="${K}"/><circle cx="83" cy="96" r="3" fill="#fff"/><circle cx="123" cy="96" r="3" fill="#fff"/></g><path d="M86 118q14 16 28 0z" fill="${P}" stroke="${K}" stroke-width="4"/>`,
    fiesta: `<path d="M70 102q10-14 20 0M110 102q10-14 20 0" fill="none" stroke="${K}" stroke-width="6"/><path d="M80 114h40c0 16-8 24-20 24s-20-8-20-24z" fill="${K}"/><path d="M88 131q12-9 24 0c-3 5-7 7-12 7s-9-2-12-7z" fill="${P}"/>`,
    'sueño': `<path d="M70 100q10 9 20 0M110 100q10 9 20 0" fill="none" stroke="${K}" stroke-width="6"/><ellipse cx="100" cy="122" rx="6" ry="7" fill="${K}"/>`,
    piensa: `<g class="l-eyes"><ellipse cx="82" cy="98" rx="8" ry="10" fill="${K}"/><ellipse cx="122" cy="98" rx="8" ry="10" fill="${K}"/><circle cx="86" cy="93" r="3.4" fill="#fff"/><circle cx="126" cy="93" r="3.4" fill="#fff"/></g><path d="M94 122q8 3 15-2" fill="none" stroke="${K}" stroke-width="5"/><path d="M112 78q10-7 18-1" fill="none" stroke="${K}" stroke-width="5"/>`,
    calma: `<path d="M70 100q10 8 20 0M110 100q10 8 20 0" fill="none" stroke="${K}" stroke-width="6"/><path d="M90 119q10 8 20 0" fill="none" stroke="${K}" stroke-width="5"/>`,
  }[mood];
  const up = mood === 'fiesta';
  return `<svg class="lumi lumi-${mood === 'sueño' ? 'sueno' : mood} ${cls}" viewBox="0 0 200 210" aria-hidden="true"><g stroke-linejoin="round" stroke-linecap="round">
  <g class="l-body">
  <g stroke="${K}" stroke-width="5"><g class="l-wing l-wl"><path d="M56 96C20 60 2 78 8 98c5 18 28 24 48 16z" fill="#BFEBFF"/></g><g class="l-wing l-wr"><path d="M144 96c36-36 54-18 48 2-5 18-28 24-48 16z" fill="#BFEBFF"/></g>
  <path d="M80 168v18M120 168v18" stroke-width="9"/><path d="M62 196c0-9 8-12 22-12 6 0 7 12 2 12zM138 196c0-9-8-12-22-12-6 0-7 12-2 12z" fill="${P}"/>
  <path d="M82 54C80 36 70 28 58 28M118 54c2-18 12-26 24-26" fill="none"/></g>
  <circle class="l-glow" cx="54" cy="26" r="19" fill="#FFF7B0" opacity=".4"/><circle class="l-glow" cx="146" cy="26" r="19" fill="#FFF7B0" opacity=".4"/>
  <circle cx="54" cy="26" r="10" fill="${L}" stroke="${K}" stroke-width="5"/><circle cx="146" cy="26" r="10" fill="${L}" stroke="${K}" stroke-width="5"/>
  <path d="M100 48c36 0 54 26 54 62s-20 64-54 64-54-28-54-64 18-62 54-62z" fill="${Y}" stroke="${K}" stroke-width="5"/>
  <path d="M55 138c14 8 76 8 90 0-7 22-23 33.500-45 33.500S62 160 55 138z" fill="${L}"/><path d="M53 137c16 9 78 9 94 0" fill="none" stroke="${K}" stroke-width="4"/>
  <path d="M66 82c4-10 10-15 18-18" fill="none" stroke="#fff" stroke-width="7" opacity=".9"/>
  <ellipse cx="66" cy="117" rx="8" ry="5.500" fill="${O}" opacity=".7"/><ellipse cx="134" cy="117" rx="8" ry="5.500" fill="${O}" opacity=".7"/>
  ${face}
  <g class="l-arm" fill="#fff" stroke="${K}" stroke-width="5">${up ? `<path d="M50 118C36 108 32 94 30 82M150 118c14-10 18-24 20-36" fill="none" stroke-width="8"/><circle cx="29" cy="74" r="10"/><circle cx="171" cy="74" r="10"/>` : `<path d="M50 130c-10 4-14 12-14 18M150 130c12 2 18-6 20-16" fill="none" stroke-width="8"/><circle cx="35" cy="153" r="9"/><g class="l-hand"><circle cx="172" cy="108" r="10"/></g>`}</g>
  </g></g></svg>`;
}

const AV = [
  [Y, '#F9C8A0', '#5B3420', 'corto'], [P, '#B97A50', '#24104F', 'chino'], [S, '#FFDDBF', '#FF8A3D', 'largo'], [L, '#8A5433', '#24104F', 'chongo'],
  ['#C9B4FF', '#F9C8A0', '#24104F', 'gorra'], [M, '#FFDDBF', '#F5C542', 'coletas'], [O, '#B97A50', '#5B3420', 'largo'], ['#FFB3CC', '#8A5433', '#24104F', 'corto'],
];
export const AVATARS = AV.length;
export function avatar(i) {
  const [bg, sk, h, st] = AV[i] || AV[0];
  const back = { largo: `<path d="M24 82C20 40 26 18 50 18s30 22 26 64z" fill="${h}"/>`, coletas: `<circle cx="17" cy="50" r="11" fill="${h}"/><circle cx="83" cy="50" r="11" fill="${h}"/>`, chongo: `<circle cx="50" cy="15" r="11" fill="${h}"/>`, chino: `<g fill="${h}"><circle cx="28" cy="36" r="12"/><circle cx="72" cy="36" r="12"/><circle cx="38" cy="24" r="12"/><circle cx="62" cy="24" r="12"/></g>` }[st] || '';
  const top = st === 'gorra' ? `<path d="M25 42c0-16 10-24 25-24s25 8 25 24z" fill="${P}"/><path d="M50 42h38c0-6-6-9-14-9" fill="${P}"/>` : st === 'chino' ? `<path d="M28 42c4-12 12-16 22-16s18 4 22 16c-10-6-34-6-44 0z" fill="${h}"/>` : `<path d="M26 48c-2-20 8-28 24-28s26 8 24 28c-6-4-8-8-10-13-8 5-22 6-30 2-2 5-4 8-8 11z" fill="${h}"/>`;
  return `<svg class="avatar" viewBox="0 0 100 100" aria-hidden="true"><rect width="100" height="100" fill="${bg}"/><g stroke="${K}" stroke-width="3" stroke-linejoin="round" stroke-linecap="round">${back}<path d="M18 104c0-16 12-24 32-24s32 8 32 24z" fill="${W}"/><path d="M43 70v12q7 6 14 0V70z" fill="${sk}"/><path d="M27 48c0-14 8-22 23-22s23 8 23 22-8 28-23 28-23-14-23-28z" fill="${sk}"/>${top}<g fill="${K}" stroke="none"><circle cx="41" cy="52" r="3"/><circle cx="59" cy="52" r="3"/></g><path d="M43 62q7 7 14 0z" fill="#fff"/></g><g fill="${P}" opacity=".5"><circle cx="34" cy="60" r="4"/><circle cx="66" cy="60" r="4"/></g></svg>`;
}

const IC = {
  home: '<path d="M4 11l8-7 8 7v8a2 2 0 0 1-2 2h-3v-6H9v6H6a2 2 0 0 1-2-2z" fill="currentColor"/>',
  cal: '<rect x="3.500" y="5" width="17" height="16" rx="4" fill="currentColor"/><path d="M8 3v4M16 3v4"/><path d="M8 13h8M8 17h4" stroke="var(--icon-in,#fff)"/>',
  chart: '<path d="M6 20v-6M12 20V5M18 20v-9" stroke-width="4.500"/>',
  user: '<circle cx="12" cy="8" r="4" fill="currentColor"/><path d="M4.500 20c0-4 3-6 7.500-6s7.500 2 7.500 6z" fill="currentColor"/>',
  plus: '<path d="M12 5v14M5 12h14" stroke-width="3"/>', check: '<path d="M5 12.500l4.500 4.500L19 7.500" stroke-width="3.400"/>',
  x: '<path d="M6 6l12 12M18 6L6 18" stroke-width="2.800"/>', left: '<path d="M15 5l-7 7 7 7" stroke-width="2.800"/>', right: '<path d="M9 5l7 7-7 7" stroke-width="2.800"/>',
  star: '<path d="M12 2.500l2.900 6 6.600.8-4.900 4.500 1.300 6.500-5.900-3.200-5.900 3.200 1.300-6.500L2.500 9.300l6.600-.8z" fill="#FFD91A" stroke="#24104F" stroke-width="1.800"/>',
  fire: '<path d="M12.500 2c1 4 6.500 6 6.500 12a7 7 0 0 1-14 0c0-3 1.500-4.500 2.500-6.500 1 1.500 1.500 2 2.500 2.500 0-3.500.5-6 2.500-8z" fill="#FF8A3D" stroke="#24104F" stroke-width="1.800"/>',
  bell: '<path d="M6 10a6 6 0 0 1 12 0c0 5 2 6 2 7H4c0-1 2-2 2-7z" fill="currentColor"/><path d="M10 20.500h4"/>',
  sound: '<path d="M4 9.500v5h3.500L12 19V5L7.500 9.500z" fill="currentColor"/><path d="M15.500 9a4 4 0 0 1 0 6M18 6.500a8 8 0 0 1 0 11"/>',
  trash: '<path d="M5 7h14M10 4h4M7 7l1 13h8l1-13"/>', edit: '<path d="M4 20l1-5L16 4l4 4L9 19z"/>',
  camera: '<rect x="3" y="7" width="18" height="13" rx="3.500" fill="currentColor"/><path d="M8.500 7l1.500-3h4l1.500 3"/><circle cx="12" cy="13.500" r="3.200" stroke="var(--icon-in,#fff)"/>',
  image: '<rect x="3" y="4" width="18" height="16" rx="3.500"/><circle cx="9" cy="10" r="1.500"/><path d="M4 18l5-4 3 2 4-4 5 5"/>',
  play: '<path d="M7 4.500v15l12-7.500z" fill="currentColor"/>', pause: '<path d="M8 5v14M16 5v14" stroke-width="4"/>',
  rotate: '<path d="M19 12a7 7 0 1 1-2-5l2 2M19 4v5h-5"/>', clock: '<circle cx="12" cy="12" r="8.500"/><path d="M12 7v5l3 2"/>', lock: '<rect x="5" y="10.500" width="14" height="10" rx="3" fill="currentColor"/><path d="M8 10.500V8a4 4 0 0 1 8 0v2.500"/>',
  down: '<path d="M12 4v11M7 10.500l5 5 5-5M5 20h14" stroke-width="2.600"/>', up: '<path d="M12 16V5M7 9.500l5-5 5 5M5 20h14" stroke-width="2.600"/>',
  phone: '<rect x="7" y="2.500" width="10" height="19" rx="2.500"/><path d="M11 18h2"/>',
};
export const icon = (n) => `<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.200" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${IC[n]}</svg>`;
