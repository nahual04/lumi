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
  { id: 'primera', name: 'Primera chispa', desc: 'Completa tu primera actividad', stat: 'done', goal: 1, color: 'yellow', icon: 'chispa' },
  { id: 'racha3', name: 'Tres en fila', desc: 'Racha de 3 días', stat: 'best', goal: 3, color: 'orange', icon: 'fuego' },
  { id: 'racha7', name: 'Semana brillante', desc: 'Racha de 7 días', stat: 'best', goal: 7, color: 'pink', icon: 'fuego' },
  { id: 'racha14', name: 'Imparable', desc: 'Racha de 14 días', stat: 'best', goal: 14, color: 'violet', icon: 'fuego' },
  { id: 'racha30', name: 'Mes legendario', desc: 'Racha de 30 días', stat: 'best', goal: 30, color: 'sky', icon: 'fuego' },
  { id: 'dia1', name: 'Día completo', desc: 'Termina todas las actividades de un día', stat: 'perfect', goal: 1, color: 'lime', icon: 'sol' },
  { id: 'dia5', name: 'Cinco soles', desc: '5 días completos', stat: 'perfect', goal: 5, color: 'yellow', icon: 'sol' },
  { id: 'dia20', name: 'Súper constante', desc: '20 días completos', stat: 'perfect', goal: 20, color: 'orange', icon: 'sol' },
  { id: 'act25', name: 'Manos a la obra', desc: 'Completa 25 actividades', stat: 'done', goal: 25, color: 'sky', icon: 'check' },
  { id: 'act100', name: 'Club de los 100', desc: 'Completa 100 actividades', stat: 'done', goal: 100, color: 'violet', icon: 'check' },
  { id: 'tiempo10', name: 'Justo a tiempo', desc: '10 actividades a tiempo', stat: 'onTime', goal: 10, color: 'mint', icon: 'reloj' },
  { id: 'foco60', name: 'Mente de rayo', desc: '60 minutos de enfoque', stat: 'focus', goal: 60, color: 'pink', icon: 'rayo' },
  { id: 'cofre1', name: 'Cazatesoros', desc: 'Abre tu primer cofre', stat: 'opened', goal: 1, color: 'orange', icon: 'cofre' },
  { id: 'repisa10', name: 'Gran colección', desc: '10 premios distintos', stat: 'prizes', goal: 10, color: 'lime', icon: 'cofre' },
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
    settings: { sound: true, notify: false, morning: '07:30', cal: null },
    activities: {}, overrides: {}, days: {}, chests: [], shelf: {}, achievements: {}, best: 0, focus: null,
  };
}

/** ¿Las reglas (fechas + días de la semana) de la actividad incluyen este día? */
const matches = (a, date) => date >= a.startDate && date <= a.endDate && a.weekdays.includes(fromKey(date).getDay());

/** Horario que toca por regla: el de ese día de la semana o el general. */
const ruleTime = (a, date) => a.byDay?.[fromKey(date).getDay()] || [a.start, a.end];
/** Horario real de una actividad en una fecha: [empieza, termina]. */
export const timeOf = (s, date, id) => s.days[date]?.at?.[id] || s.overrides[date]?.at?.[id] || ruleTime(s.activities[id], date);
/** La actividad tal como se ve en esa fecha, con su horario de ese día. */
export const on = (s, date, id) => { const [start, end] = timeOf(s, date, id); return { ...s.activities[id], start, end }; };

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
  if (!on && o.at) { delete o.at[id]; if (!Object.keys(o.at).length) delete o.at; }
  if (!o.add.length && !o.del.length && !o.at) delete s.overrides[date];
}

/** Cambia horarios solo en esa fecha: {id: [empieza, termina]}. Si coincide con la regla, no guarda nada. */
export function setTimes(s, date, times) {
  const o = (s.overrides[date] ||= { add: [], del: [] }), at = { ...o.at };
  for (const [id, x] of Object.entries(times)) { if (ruleTime(s.activities[id], date).join() === x.join()) delete at[id]; else at[id] = x; }
  if (Object.keys(at).length) o.at = at; else delete o.at;
  if (!o.add?.length && !o.del?.length && !o.at) delete s.overrides[date];
}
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
  const onTime = now <= new Date(fromKey(date, timeOf(s, date, id)[1]).getTime() + 5 * 60000);
  const pts = POINTS.activity + (onTime ? POINTS.onTime : 0);
  const day = (s.days[date] ||= {});
  (day.done ||= {})[id] = { at: hm(now), pts, onTime };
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
  const t = { done: 0, onTime: 0, perfect: 0, focus: 0, earned: 0, spent: 0 };
  for (const d of Object.values(s.days)) {
    for (const x of Object.values(d.done || {})) { t.done++; t.earned += x.pts; if (x.onTime) t.onTime++; }
    if (d.bonus) { t.perfect++; t.earned += POINTS.perfectDay; }
    t.focus += d.focus || 0;
  }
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

// ---- Alarmas para el calendario del teléfono (.ics) ----
const BYDAY = ['SU', 'MO', 'TU', 'WE', 'TH', 'FR', 'SA'];
const icsText = (t) => String(t).replace(/\\/g, '\\\\').replace(/\r?\n/g, '\\n').replace(/([,;])/g, '\\$1');
const icsAt = (date, time) => `${date.replaceAll('-', '')}T${time.replace(':', '')}00`; // hora local del teléfono
/** Renglones de máximo 75 bytes, sin partir letras acentuadas. */
const fold = (line) => {
  const out = []; let cur = '', size = 0;
  for (const ch of line) { const n = new TextEncoder().encode(ch).length; if (size + n > 73) { out.push(cur); cur = ' '; size = 1; } cur += ch; size += n; }
  return [...out, cur].join('\r\n');
};

export function buildICS(s, now = new Date()) {
  const today = key(now), stamp = now.toISOString().replace(/[-:]|\.\d+/g, '');
  const lines = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//LUMI//ES', 'CALSCALE:GREGORIAN', 'METHOD:PUBLISH', 'X-WR-CALNAME:LUMI'];
  const event = (uid, date, start, end, title, text, extra = []) => lines.push('BEGIN:VEVENT', `UID:${uid}@lumi`, `DTSTAMP:${stamp}`, `DTSTART:${icsAt(date, start)}`, `DTEND:${icsAt(date, end)}`, ...extra,
    `SUMMARY:${icsText(title)}`, `DESCRIPTION:${icsText(text)}`, 'BEGIN:VALARM', 'ACTION:DISPLAY', 'TRIGGER:PT0M', `DESCRIPTION:${icsText(title)}`, 'END:VALARM', 'END:VEVENT');
  const rule = (days, until, time) => `RRULE:FREQ=WEEKLY;${until === FOREVER ? '' : `UNTIL=${icsAt(until, time)};`}BYDAY=${[...days].sort().map((d) => BYDAY[d]).join(',')}`;
  const list = Object.values(s.activities).filter((a) => !a.archived).sort((a, b) => a.start.localeCompare(b.start) || a.id.localeCompare(b.id));
  const changed = Object.entries(s.overrides).filter(([d]) => d >= today).sort();
  const morning = new Set(); let from = null, to = null;
  const text = (x) => `De ${fmt(x[0])} a ${fmt(x[1])}. Abre LUMI y gana tus puntos.`;
  for (const a of list) {
    // Una serie por cada horario distinto de la semana.
    const series = new Map();
    for (const d of [...a.weekdays].sort()) { const x = a.byDay?.[d] || [a.start, a.end], k = x.join(); if (!series.has(k)) series.set(k, { x, days: [] }); series.get(k).days.push(d); }
    const apart = (d) => !!(s.overrides[d]?.del?.includes(a.id) || s.overrides[d]?.at?.[a.id]);
    for (const { x, days } of series.values()) {
      const falls = (d) => days.includes(fromKey(d).getDay());
      let first = a.startDate > today ? a.startDate : today;
      while (first <= a.endDate && !(falls(first) && !apart(first))) first = addDays(first, 1);
      if (first > a.endDate) continue;
      const gone = changed.filter(([d]) => d > first && d <= a.endDate && falls(d) && apart(d)).map(([d]) => `EXDATE:${icsAt(d, x[0])}`);
      event(series.size > 1 ? `${a.id}-s${days.join('')}` : a.id, first, x[0], x[1], a.name, text(x), [rule(days, a.endDate, x[0]), ...gone]);
      days.forEach((d) => morning.add(d));
      if (!from || first < from) from = first;
      if (!to || a.endDate > to) to = a.endDate;
    }
    // Días sueltos: asignados a mano o con la hora cambiada.
    for (const [d, o] of changed) if ((o.add?.includes(a.id) || o.at?.[a.id]) && planned(s, d).includes(a.id)) { const x = timeOf(s, d, a.id); event(`${a.id}-${d}`, d, x[0], x[1], a.name, text(x)); }
  }
  if (from) {
    const m = s.settings.morning, end = mins(m) + 5 < 1440 ? `${pad(Math.floor((mins(m) + 5) / 60))}:${pad((mins(m) + 5) % 60)}` : '23:59';
    event('inicio', from, m, end, '¡Buenos días! Empieza tu día con Lumi', 'Abre LUMI y mira tus actividades de hoy.', [rule(morning, to, m)]);
  }
  return [...lines, 'END:VCALENDAR', ''].map(fold).join('\r\n');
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

  const p = b.profile, name = String(p.name || '').trim().slice(0, 20);
  if (!name) fail('La copia está incompleta: falta el perfil.');
  out.profile = { name, avatar: num(p.avatar, 7), photo: isPhoto(p.photo) ? p.photo : null };
  out.settings.sound = b.settings?.sound !== false;
  if (isTime(b.settings?.morning)) out.settings.morning = b.settings.morning;
  for (const a of Object.values(obj(b.activities))) {
    if (!a || !isId(a.id) || !isDate(a.startDate) || !isDate(a.endDate) || !isTime(a.start) || !isTime(a.end) || !String(a.name || '').trim()) fail('La copia está dañada: una actividad no se puede leer.');
    out.activities[a.id] = {
      id: a.id, name: String(a.name).slice(0, 40), image: isPhoto(a.image) || /^pic:[a-z]+$/.test(a.image) ? a.image : 'pic:despertar',
      color: ['violet', 'sky', 'mint', 'lime', 'yellow', 'orange', 'pink'].includes(a.color) ? a.color : 'violet',
      startDate: a.startDate, endDate: a.endDate, start: a.start, end: a.end, weekdays: [...new Set(arr(a.weekdays))].filter((d) => Number.isInteger(d) && d >= 0 && d < 7), ...(a.archived ? { archived: true } : {}),
    };
    const byDay = Object.entries(obj(a.byDay)).filter(([d, x]) => /^[0-6]$/.test(d) && isSpan(x));
    if (byDay.length) out.activities[a.id].byDay = Object.fromEntries(byDay);
  }
  const known = (l) => arr(l).filter((id) => Object.hasOwn(out.activities, id));
  const times = (x) => { const l = Object.entries(obj(x)).filter(([id, v]) => Object.hasOwn(out.activities, id) && isSpan(v)); return l.length ? { at: Object.fromEntries(l) } : {}; };
  for (const [d, o] of dates(b.overrides)) out.overrides[d] = { add: known(o?.add), del: known(o?.del), ...times(o?.at) };
  for (const [d, x] of dates(b.days)) {
    const day = (out.days[d] = {});
    if (x?.plan) day.plan = known(x.plan);
    Object.assign(day, times(x?.at));
    const done = Object.entries(obj(x?.done)).filter(([id, v]) => Object.hasOwn(out.activities, id) && isTime(v?.at)).map(([id, v]) => [id, { at: v.at, pts: num(v.pts, 100), onTime: !!v.onTime }]);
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
  return { state: out, saved: Number.isNaN(Date.parse(f.saved)) ? null : key(new Date(f.saved)) };
}
