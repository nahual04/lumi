// Reglas del juego, sin DOM: se pueden probar con `npm test`.

export const POINTS = { activity: 10, onTime: 5, perfectDay: 20, achievement: 15 };
export const CHESTS = [
  { tier: 0, name: 'Bosque', cost: 10 },
  { tier: 1, name: 'Océano', cost: 40 },
  { tier: 2, name: 'Galaxia', cost: 80 },
];
export const PRIZES = [
  // id, nombre, cofre
  ['hongo', 'Hongo saltarín', 0], ['cactus', 'Cactus abrazable', 0], ['caracol', 'Caracol veloz', 0], ['bellota', 'Bellota de la suerte', 0],
  ['flor', 'Flor sonriente', 0], ['huevo', 'Huevo misterioso', 0], ['cometa', 'Cometa de viento', 0], ['patito', 'Patito de hule', 0],
  ['pez', 'Pez burbuja', 1], ['concha', 'Concha musical', 1], ['barco', 'Barquito valiente', 1], ['pulpo', 'Pulpo malabarista', 1],
  ['ballena', 'Ballena nube', 1], ['ancla', 'Ancla dorada', 1], ['cangrejo', 'Cangrejo bailarín', 1], ['perla', 'Perla de luna', 1],
  ['cohete', 'Cohete turbo', 2], ['planeta', 'Planeta anillo', 2], ['ovni', 'Ovni amistoso', 2], ['robot', 'Robot bip-bop', 2],
  ['corona', 'Corona estelar', 2], ['gema', 'Gema arcoíris', 2], ['trofeo', 'Trofeo cósmico', 2], ['dragon', 'Dragón bebé', 2],
].map(([id, name, tier]) => ({ id, name, tier }));

export const ACHIEVEMENTS = [
  // `song` es la melodía que suena al tocarlo; el dibujo se busca por id.
  { id: 'primera', name: 'Primera chispa', desc: 'Completa tu primera actividad', stat: 'done', goal: 1, color: 'violet', song: 'chispa' },
  { id: 'act10', name: 'Despegue', desc: 'Completa 10 actividades', stat: 'done', goal: 10, color: 'sky', song: 'chispa' },
  { id: 'act25', name: 'Manos a la obra', desc: 'Completa 25 actividades', stat: 'done', goal: 25, color: 'yellow', song: 'check' },
  { id: 'act50', name: 'Súper héroe', desc: 'Completa 50 actividades', stat: 'done', goal: 50, color: 'lime', song: 'check' },
  { id: 'act100', name: 'Club de los 100', desc: 'Completa 100 actividades', stat: 'done', goal: 100, color: 'violet', song: 'check' },
  { id: 'act250', name: 'Leyenda de LUMI', desc: 'Completa 250 actividades', stat: 'done', goal: 250, color: 'pink', song: 'check' },
  { id: 'dia8', name: 'Cima del día', desc: '8 actividades en un solo día', stat: 'maxDay', goal: 8, color: 'sky', song: 'check' },
  { id: 'variado10', name: 'Explorador', desc: '10 actividades diferentes', stat: 'kinds', goal: 10, color: 'mint', song: 'chispa' },
  { id: 'maestro15', name: 'Maestro de la rutina', desc: 'La misma actividad 15 veces', stat: 'same', goal: 15, color: 'orange', song: 'check' },
  { id: 'tiempo10', name: 'Justo a tiempo', desc: '10 actividades a tiempo', stat: 'onTime', goal: 10, color: 'mint', song: 'reloj' },
  { id: 'tiempo25', name: 'Reloj maestro', desc: '25 actividades a tiempo', stat: 'onTime', goal: 25, color: 'yellow', song: 'reloj' },
  { id: 'tiempo50', name: 'Guardián del tiempo', desc: '50 actividades a tiempo', stat: 'onTime', goal: 50, color: 'pink', song: 'reloj' },
  { id: 'puntual1', name: 'Día puntual', desc: 'Un día completo, todo a tiempo', stat: 'sharp', goal: 1, color: 'sky', song: 'reloj' },
  { id: 'puntual5', name: 'En el blanco', desc: '5 días completos, todo a tiempo', stat: 'sharp', goal: 5, color: 'lime', song: 'reloj' },
  { id: 'veloz10', name: 'Pies veloces', desc: '10 actividades terminadas 5 minutos antes', stat: 'fast', goal: 10, color: 'orange', song: 'rayo' },
  { id: 'manana10', name: 'Madrugador', desc: '10 actividades antes de las 9 am', stat: 'early', goal: 10, color: 'violet', song: 'sol' },
  { id: 'noche10', name: 'Búho cumplido', desc: '10 actividades después de las 7 pm', stat: 'late', goal: 10, color: 'yellow', song: 'chispa' },
  { id: 'foco60', name: 'Mente de rayo', desc: '60 minutos de enfoque', stat: 'focus', goal: 60, color: 'violet', song: 'rayo' },
  { id: 'foco180', name: 'Idea brillante', desc: '180 minutos de enfoque', stat: 'focus', goal: 180, color: 'pink', song: 'rayo' },
  { id: 'racha3', name: 'Tres en fila', desc: 'Racha de 3 días', stat: 'best', goal: 3, color: 'yellow', song: 'fuego' },
  { id: 'racha7', name: 'Semana brillante', desc: 'Racha de 7 días', stat: 'best', goal: 7, color: 'violet', song: 'fuego' },
  { id: 'racha14', name: 'Imparable', desc: 'Racha de 14 días', stat: 'best', goal: 14, color: 'lime', song: 'fuego' },
  { id: 'racha30', name: 'Mes legendario', desc: 'Racha de 30 días', stat: 'best', goal: 30, color: 'orange', song: 'fuego' },
  { id: 'dia1', name: 'Día completo', desc: 'Termina todas las actividades de un día', stat: 'perfect', goal: 1, color: 'sky', song: 'sol' },
  { id: 'dia5', name: 'Cinco soles', desc: '5 días completos', stat: 'perfect', goal: 5, color: 'pink', song: 'sol' },
  { id: 'dia20', name: 'Súper constante', desc: '20 días completos', stat: 'perfect', goal: 20, color: 'violet', song: 'sol' },
  { id: 'cofre1', name: 'Cazatesoros', desc: 'Abre tu primer cofre', stat: 'opened', goal: 1, color: 'sky', song: 'cofre' },
  { id: 'repisa10', name: 'Gran colección', desc: '10 premios distintos', stat: 'prizes', goal: 10, color: 'lime', song: 'cofre' },
];
export const LEVELS = ['Chispa', 'Luciérnaga', 'Farolito', 'Estrella', 'Cometa', 'Luna', 'Sol', 'Galaxia'];
const LEVEL_STEP = 300;
export const FOREVER = '2099-12-31'; // actividad sin fecha de fin

const pad = (n) => String(n).padStart(2, '0');
export const key = (d) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
export const fromKey = (k, hm = '00:00') => { const [y, m, d] = k.split('-').map(Number); const [h, i] = hm.split(':').map(Number); return new Date(y, m - 1, d, h, i); };
export const addDays = (k, n) => { const d = fromKey(k); return key(new Date(d.getFullYear(), d.getMonth(), d.getDate() + n)); };
export const hm = (d) => `${pad(d.getHours())}:${pad(d.getMinutes())}`;
export const mins = (t) => { const [h, m] = t.split(':').map(Number); return h * 60 + m; };

export const toHM = (m) => `${pad(Math.floor(m / 60))}:${pad(m % 60)}`;

/** 16:05 → 4:05 pm */
export const fmt = (t) => { const [h, m] = t.split(':').map(Number); return `${h % 12 || 12}:${pad(m)} ${h < 12 ? 'am' : 'pm'}`; };

export function newState(now = new Date()) {
  const today = key(now);
  return {
    v: 1, created: today, lastSeen: today,
    profile: null, // {name, avatar, photo}
    settings: { sound: true, notify: false, morning: '07:30' },
    activities: {}, overrides: {}, days: {}, chests: [], shelf: {}, achievements: {}, best: 0, level: 1, focus: null,
  };
}

/** ¿Las reglas (fechas + días de la semana) de la actividad incluyen este día? */
const matches = (a, date) => date >= a.startDate && date <= a.endDate && a.weekdays.includes(fromKey(date).getDay());

/** Horario que toca por regla: el de ese día de la semana o el general. */
const ruleTime = (a, date) => a.byDay?.[fromKey(date).getDay()] || [a.start, a.end];
/** Horario real de una actividad en una fecha: [empieza, termina]. */
export const timeOf = (s, date, id) => s.days[date]?.at?.[id] || s.overrides[date]?.at?.[id] || ruleTime(s.activities[id], date);
/** La actividad tal como se ve en esa fecha: con el horario, nombre, imagen y color de ese día. */
export const on = (s, date, id) => { const [start, end] = timeOf(s, date, id); return { ...s.activities[id], ...s.overrides[date]?.look?.[id], start, end }; };

/** Ids planeados para un día, ordenados por hora. Los días pasados quedan congelados. */
export function planned(s, date) {
  const frozen = s.days[date]?.plan;
  if (frozen) return frozen;
  if (date < s.lastSeen) return [];
  const o = s.overrides[date] || {};
  return Object.values(s.activities)
    .filter((a) => !a.archived && (matches(a, date) ? !o.del?.includes(a.id) : !!o.add?.includes(a.id)))
    .map((a) => on(s, date, a.id))
    .sort((a, b) => mins(a.start) - mins(b.start) || a.name.localeCompare(b.name))
    .map((a) => a.id);
}

export function assign(s, date, id, on) {
  const o = (s.overrides[date] ||= {});
  o.add = (o.add || []).filter((x) => x !== id);
  o.del = (o.del || []).filter((x) => x !== id);
  const rule = matches(s.activities[id], date);
  if (on && !rule) o.add.push(id);
  if (!on && rule) o.del.push(id);
  if (!on) for (const k of ['at', 'look']) if (o[k]) delete o[k][id];
  tidy(s, date);
}
/** Un día sin cambios propios no guarda nada. */
function tidy(s, date) {
  const o = s.overrides[date];
  for (const k of ['at', 'look']) if (o[k] && !Object.keys(o[k]).length) delete o[k];
  if (!o.add?.length && !o.del?.length && !o.at && !o.look) delete s.overrides[date];
}

/** Cambia horarios solo en esa fecha: {id: [empieza, termina]}. Si coincide con la regla, no guarda nada. */
export function setTimes(s, date, times) {
  const o = (s.overrides[date] ||= { add: [], del: [] }), at = { ...o.at };
  for (const [id, x] of Object.entries(times)) { if (ruleTime(s.activities[id], date).join() === x.join()) delete at[id]; else at[id] = x; }
  o.at = at; tidy(s, date);
}
/** Edita una actividad solo en esa fecha. Con `x` nulo, vuelve a ser como siempre. */
export function setDay(s, date, id, x) {
  const a = s.activities[id];
  setTimes(s, date, { [id]: x ? [x.start, x.end] : ruleTime(a, date) });
  const o = (s.overrides[date] ||= { add: [], del: [] }), look = { ...o.look };
  if (!x || ['name', 'image', 'color'].every((k) => x[k] === a[k])) delete look[id]; else look[id] = { name: x.name, image: x.image, color: x.color };
  o.look = look; tidy(s, date);
}
export const changedOn = (s, date, id) => !!(s.overrides[date]?.at?.[id] || s.overrides[date]?.look?.[id]);
/** Al editar el horario de una actividad, se olvidan los ajustes sueltos de hoy en adelante. */
export function clearTimes(s, id, from) {
  for (const [d, o] of Object.entries(s.overrides)) if (d >= from && o.at?.[id]) setTimes(s, d, { [id]: ruleTime(s.activities[id], d) });
}

/**
 * Mueve una actividad pendiente al lugar `to` y recalcula las demás: cada una conserva su duración
 * y se respetan los descansos entre ellas. Devuelve {id: [empieza, termina]}, o null si no cabe en el día.
 */
export function reorder(s, date, id, to) {
  const ids = planned(s, date).filter((x) => !isDone(s, date, x)), from = ids.indexOf(id);
  if (from < 0 || to < 0 || to >= ids.length || from === to) return {};
  const slot = ids.map((x) => timeOf(s, date, x).map(mins)), len = Object.fromEntries(ids.map((x, i) => [x, slot[i][1] - slot[i][0]]));
  const order = ids.filter((x) => x !== id); order.splice(to, 0, id);
  const lo = Math.min(from, to), hi = Math.max(from, to), out = {};
  let cur = slot[lo][0];
  const put = (x) => { out[x] = [cur, cur + len[x]]; cur += len[x]; };
  for (let i = lo; i <= hi; i++) { put(order[i]); if (i < hi) cur += Math.max(0, slot[i + 1][0] - slot[i][1]); }
  // Solo si había horarios encimados el bloque crece y empuja a las siguientes.
  if (cur > slot[hi][1]) for (let i = hi + 1; i < ids.length && cur > slot[i][0]; i++) put(order[i]);
  return cur > 1439 ? null : Object.fromEntries(Object.entries(out).map(([k, x]) => [k, x.map(toHM)]));
}

export const doneOf = (s, date) => s.days[date]?.done || {};
export const isDone = (s, date, id) => !!doneOf(s, date)[id];
export function progress(s, date) {
  const plan = planned(s, date);
  const done = plan.filter((id) => isDone(s, date, id)).length;
  return { done, total: plan.length, all: plan.length > 0 && done === plan.length };
}

export function complete(s, id, now = new Date()) {
  const date = key(now);
  if (isDone(s, date, id)) return 0;
  const end = fromKey(date, timeOf(s, date, id)[1]), onTime = now <= new Date(end.getTime() + 5 * 60000);
  const pts = POINTS.activity + (onTime ? POINTS.onTime : 0);
  const day = (s.days[date] ||= {});
  (day.done ||= {})[id] = { at: hm(now), pts, onTime, left: Math.max(0, Math.floor((end - now) / 60000)) };
  if (s.focus?.id === id) endFocus(s, now);
  return pts;
}

/** Deshacer: se bloquea si los puntos ya se gastaron o el cofre de hoy ya se abrió. */
export function canUndo(s, id, now = new Date()) {
  const date = key(now);
  const d = s.days[date];
  if (!d?.done?.[id]) return false;
  if (s.chests.some((c) => c.date === date && c.opened)) return false;
  return totals(s).wallet >= d.done[id].pts + (d.bonus ? POINTS.perfectDay : 0);
}
export function undo(s, id, now = new Date()) {
  if (!canUndo(s, id, now)) return false;
  const date = key(now);
  delete s.days[date].done[id];
  delete s.days[date].bonus;
  s.chests = s.chests.filter((c) => c.date !== date);
  return true;
}

export function streak(s, today) {
  let n = 0;
  for (let d = today; d >= s.created; d = addDays(d, -1)) {
    if (Object.keys(doneOf(s, d)).length) n++;
    else if (d !== today && planned(s, d).length) break; // un día sin plan no rompe la racha
  }
  return n;
}

export function totals(s) {
  const t = { done: 0, onTime: 0, perfect: 0, focus: 0, earned: 0, spent: 0, fast: 0, early: 0, late: 0, sharp: 0, maxDay: 0 }, times = {};
  for (const d of Object.values(s.days)) {
    const l = Object.entries(d.done || {});
    for (const [id, x] of l) {
      t.done++; t.earned += x.pts; times[id] = (times[id] || 0) + 1;
      if (x.onTime) t.onTime++;
      if (x.left >= 5) t.fast++;
      if (x.at < '09:00') t.early++; else if (x.at >= '19:00') t.late++;
    }
    t.maxDay = Math.max(t.maxDay, l.length);
    if (d.bonus) { t.perfect++; t.earned += POINTS.perfectDay; if (l.every(([, x]) => x.onTime)) t.sharp++; }
    t.focus += d.focus || 0;
  }
  t.kinds = Object.keys(times).length; t.same = Math.max(0, ...Object.values(times));
  t.earned += Object.keys(s.achievements).length * POINTS.achievement;
  for (const c of s.chests) if (c.opened) t.spent += c.opened.cost;
  t.opened = s.chests.filter((c) => c.opened).length;
  t.prizes = Object.keys(s.shelf).length;
  t.best = s.best;
  t.wallet = Math.max(0, t.earned - t.spent);
  const i = Math.floor(t.earned / LEVEL_STEP);
  t.level = i + 1;
  t.levelName = LEVELS[Math.min(i, LEVELS.length - 1)];
  t.levelPct = (t.earned % LEVEL_STEP) / LEVEL_STEP;
  t.toNext = LEVEL_STEP - (t.earned % LEVEL_STEP);
  return t;
}

export const pendingChests = (s) => s.chests.filter((c) => !c.opened);

/** Avanza el juego hasta `now`. Devuelve lo que hay que celebrar. */
export function evaluate(s, now = new Date()) {
  const today = key(now);
  const events = [];
  const grant = (date) => {
    if (s.chests.some((c) => c.date === date)) return;
    s.chests.push({ id: date, date, opened: null });
    events.push({ type: 'chests', date });
  };
  // Cerrar los días anteriores: se guarda el plan y, si hubo logros, sus cofres.
  while (s.lastSeen < today) {
    const d = s.lastSeen;
    const plan = planned(s, d);
    if (plan.length) { const at = Object.fromEntries(plan.map((id) => [id, timeOf(s, d, id)])); Object.assign((s.days[d] ||= {}), { plan, at }); }
    if (Object.keys(doneOf(s, d)).length) grant(d);
    s.lastSeen = addDays(d, 1);
  }
  const p = progress(s, today);
  if (p.all && !s.days[today].bonus) { s.days[today].bonus = true; events.push({ type: 'perfect' }); }
  if (p.done) {
    const last = Math.max(...planned(s, today).map((id) => mins(timeOf(s, today, id)[1])));
    if (p.all || now.getHours() * 60 + now.getMinutes() >= last) grant(today);
  }
  s.best = Math.max(s.best, streak(s, today));
  const t = totals(s);
  for (const a of ACHIEVEMENTS) if (!s.achievements[a.id] && t[a.stat] >= a.goal) { s.achievements[a.id] = today; events.push({ type: 'achievement', id: a.id }); }
  // Subir de nivel se celebra una vez. Sin nivel guardado (versión anterior) solo se toma nota.
  const { level } = totals(s);
  if (s.level && level > s.level) events.push({ type: 'level', from: s.level, level });
  s.level = Math.max(level, s.level || 0);
  return events;
}

export function openChest(s, chestId, tier, rnd = Math.random) {
  const group = s.chests.find((c) => c.id === chestId && !c.opened);
  const { cost } = CHESTS[tier];
  if (!group || totals(s).wallet < cost) return null;
  const pool = PRIZES.filter((p) => p.tier === tier);
  const fresh = pool.filter((p) => !s.shelf[p.id]);
  const from = fresh.length ? fresh : pool;
  const prize = from[Math.floor(rnd() * from.length)];
  group.opened = { tier, cost, prize: prize.id };
  s.shelf[prize.id] = (s.shelf[prize.id] || 0) + 1;
  return prize;
}

// ---- Enfoque ----
export function startFocus(s, id, minutes, now = new Date()) {
  s.focus = { id, date: key(now), total: minutes * 60, end: now.getTime() + minutes * 60000, left: null, spent: 0, from: now.getTime() };
}
export const focusLeft = (f, now = Date.now()) => (f.left != null ? f.left : Math.max(0, (f.end - now) / 1000));
export function pauseFocus(s, now = Date.now()) {
  const f = s.focus;
  if (f.left == null) { f.left = focusLeft(f, now); f.spent += (Math.min(now, f.end) - f.from) / 1000; }
  else { f.end = now + f.left * 1000; f.from = now; f.left = null; }
}
export function extendFocus(s, minutes, now = Date.now()) {
  const f = s.focus;
  if (f.left != null) f.left += minutes * 60;
  else {
    if (f.end < now) { f.spent += Math.max(0, f.end - f.from) / 1000; f.from = now; f.end = now; }
    f.end += minutes * 60000;
  }
  f.total = Math.max(f.total, focusLeft(f, now));
}
export function endFocus(s, now = new Date()) {
  const f = s.focus;
  if (!f) return;
  const sec = f.spent + (f.left == null ? Math.max(0, Math.min(now.getTime(), f.end) - f.from) / 1000 : 0);
  const d = (s.days[f.date] ||= {});
  d.focus = (d.focus || 0) + Math.round(sec / 60);
  s.focus = null;
}

// ---- Copia de seguridad ----
export const buildBackup = (s, now = new Date()) => JSON.stringify({ app: 'LUMI', v: 1, saved: now.toISOString(), state: { ...s, focus: null } });

/** Lee una copia y rearma el estado campo por campo: nada que no se reconozca entra a la app. */
export function readBackup(text, now = new Date()) {
  const fail = (m) => { throw new Error(m); };
  let f; try { f = JSON.parse(text); } catch { fail('Ese archivo no es una copia de LUMI.'); }
  if (f?.app !== 'LUMI' || !f.state?.profile) fail('Ese archivo no es una copia de LUMI.');
  if (f.v !== 1) fail('Esta copia es de una versión más nueva. Actualiza LUMI e intenta otra vez.');
  const b = f.state, today = key(now), out = newState(now);
  const obj = (x) => (x && typeof x === 'object' && !Array.isArray(x) ? x : {}), arr = (x) => (Array.isArray(x) ? x : []);
  const isDate = (d) => typeof d === 'string' && /^20\d\d-\d\d-\d\d$/.test(d) && key(fromKey(d)) === d;
  const isTime = (t) => typeof t === 'string' && /^([01]\d|2[0-3]):[0-5]\d$/.test(t);
  const isSpan = (x) => Array.isArray(x) && x.length === 2 && x.every(isTime) && x[0] < x[1];
  const isId = (i) => typeof i === 'string' && /^[a-z0-9][\w-]{0,60}$/i.test(i);
  const isPhoto = (p) => typeof p === 'string' && /^data:image\/(jpeg|png|webp);base64,[A-Za-z0-9+/=]+$/.test(p);
  const num = (n, max = 1e6) => (Number.isFinite(n) ? Math.min(max, Math.max(0, Math.round(n))) : 0);
  const dates = (o) => Object.entries(obj(o)).filter(([d]) => isDate(d));

  const looks = (x) => ({ name: String(x.name).slice(0, 40), image: isPhoto(x.image) || /^pic:[a-z]+$/.test(x.image) ? x.image : 'pic:despertar', color: ['violet', 'sky', 'mint', 'lime', 'yellow', 'orange', 'pink'].includes(x.color) ? x.color : 'violet' });

  const p = b.profile, name = String(p.name || '').trim().slice(0, 20);
  if (!name) fail('La copia está incompleta: falta el perfil.');
  out.profile = { name, avatar: num(p.avatar, 19), photo: isPhoto(p.photo) ? p.photo : null };
  out.settings.sound = b.settings?.sound !== false;
  if (isTime(b.settings?.morning)) out.settings.morning = b.settings.morning;
  for (const a of Object.values(obj(b.activities))) {
    if (!a || !isId(a.id) || !isDate(a.startDate) || !isDate(a.endDate) || !isTime(a.start) || !isTime(a.end) || !String(a.name || '').trim()) fail('La copia está dañada: una actividad no se puede leer.');
    out.activities[a.id] = {
      id: a.id, ...looks(a),
      startDate: a.startDate, endDate: a.endDate, start: a.start, end: a.end, weekdays: [...new Set(arr(a.weekdays))].filter((d) => Number.isInteger(d) && d >= 0 && d < 7), ...(a.archived ? { archived: true } : {}),
    };
    const byDay = Object.entries(obj(a.byDay)).filter(([d, x]) => /^[0-6]$/.test(d) && isSpan(x));
    if (byDay.length) out.activities[a.id].byDay = Object.fromEntries(byDay);
  }
  const known = (l) => arr(l).filter((id) => Object.hasOwn(out.activities, id));
  const times = (x) => { const l = Object.entries(obj(x)).filter(([id, v]) => Object.hasOwn(out.activities, id) && isSpan(v)); return l.length ? { at: Object.fromEntries(l) } : {}; };
  const look = (x) => { const l = Object.entries(obj(x)).filter(([id, v]) => Object.hasOwn(out.activities, id) && String(v?.name || '').trim()).map(([id, v]) => [id, looks(v)]); return l.length ? { look: Object.fromEntries(l) } : {}; };
  for (const [d, o] of dates(b.overrides)) out.overrides[d] = { add: known(o?.add), del: known(o?.del), ...times(o?.at), ...look(o?.look) };
  for (const [d, x] of dates(b.days)) {
    const day = (out.days[d] = {});
    if (x?.plan) day.plan = known(x.plan);
    Object.assign(day, times(x?.at));
    const done = Object.entries(obj(x?.done)).filter(([id, v]) => Object.hasOwn(out.activities, id) && isTime(v?.at)).map(([id, v]) => [id, { at: v.at, pts: num(v.pts, 100), onTime: !!v.onTime, ...(Number.isFinite(v.left) ? { left: num(v.left, 1440) } : {}) }]);
    if (done.length) day.done = Object.fromEntries(done);
    if (x?.bonus) day.bonus = true;
    if (x?.focus) day.focus = num(x.focus, 1440);
  }
  const seen = new Set();
  for (const c of arr(b.chests)) {
    if (!isDate(c?.date) || seen.has(c.date)) continue;
    seen.add(c.date);
    const o = c.opened, ok = o && CHESTS[o.tier] && PRIZES.some((x) => x.id === o.prize);
    if (o && !ok) continue;
    out.chests.push({ id: c.date, date: c.date, opened: o ? { tier: o.tier, cost: num(o.cost, 1000), prize: o.prize } : null });
  }
  for (const x of PRIZES) { const n = num(obj(b.shelf)[x.id], 9999); if (n) out.shelf[x.id] = n; }
  for (const x of ACHIEVEMENTS) { const d = obj(b.achievements)[x.id]; if (isDate(d)) out.achievements[x.id] = d; }
  out.best = num(b.best, 1e5);
  if (isDate(b.created) && b.created < today) out.created = b.created;
  if (isDate(b.lastSeen) && b.lastSeen < today) out.lastSeen = b.lastSeen < out.created ? out.created : b.lastSeen;
  out.level = totals(out).level;
  return { state: out, saved: Number.isNaN(Date.parse(f.saved)) ? null : key(new Date(f.saved)) };
}
