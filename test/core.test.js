import test from 'node:test';
import assert from 'node:assert/strict';
import * as C from '../public/js/core.js';

const at = (d, t) => C.fromKey(d, t);
const D = '2026-03-02'; // lunes
const act = (id, o = {}) => ({ id, name: id, color: 'sky', image: 'x', startDate: D, endDate: '2026-04-30', weekdays: [0, 1, 2, 3, 4, 5, 6], start: '08:00', end: '08:30', ...o });
const setup = (...acts) => { const s = C.newState(at(D, '07:00')); for (const a of acts) s.activities[a.id] = a; return s; };

test('plan por fechas, días y asignación manual', () => {
  const s = setup(act('a', { weekdays: [1] }), act('b', { weekdays: [], start: '07:00' }));
  assert.deepEqual(C.planned(s, D), ['a']);
  C.assign(s, '2026-03-03', 'b', true); assert.deepEqual(C.planned(s, '2026-03-03'), ['b']);
  C.assign(s, D, 'b', true); assert.deepEqual(C.planned(s, D), ['b', 'a']);
  C.assign(s, D, 'a', false); assert.deepEqual(C.planned(s, D), ['b']);
  C.assign(s, D, 'a', true); C.assign(s, D, 'b', false); assert.equal(s.overrides[D], undefined);
});

test('puntos, día perfecto y cofres al terminar todo', () => {
  const s = setup(act('a'), act('b', { start: '10:00', end: '10:30' }));
  assert.equal(C.complete(s, 'a', at(D, '08:20')), 15);
  assert.ok(!C.evaluate(s, at(D, '08:20')).some((e) => e.type === 'chests'));
  assert.equal(C.complete(s, 'b', at(D, '11:00')), 10);
  const ev = C.evaluate(s, at(D, '11:00')).map((e) => e.type);
  assert.ok(ev.includes('perfect') && ev.includes('chests'));
  assert.equal(C.totals(s).earned, 15 + 10 + 20 + 15 * 2);
  assert.equal(C.evaluate(s, at(D, '11:01')).length, 0);
});

test('los cofres sin elegir se guardan y se abren después', () => {
  const s = setup(act('a'), act('b'));
  C.complete(s, 'a', at(D, '08:10')); C.evaluate(s, at(D, '08:10'));
  assert.equal(C.pendingChests(s).length, 0);
  C.evaluate(s, at('2026-03-03', '07:00'));
  C.complete(s, 'a', at('2026-03-03', '08:10')); C.evaluate(s, at('2026-03-03', '20:00'));
  assert.deepEqual(C.pendingChests(s).map((c) => c.date), [D, '2026-03-03']);
  const before = C.totals(s).wallet;
  const p = C.openChest(s, D, 0, () => 0);
  assert.equal(p.tier, 0); assert.equal(C.totals(s).wallet, before - 10);
  assert.equal(C.openChest(s, D, 0), null, 'solo un cofre por grupo');
  assert.equal(C.pendingChests(s).length, 1);
  assert.equal(C.openChest(s, '2026-03-03', 2), null, 'sin puntos suficientes');
  assert.equal(C.pendingChests(s).length, 1);
});

test('racha: hoy pendiente y días sin plan no la rompen; un día fallado sí', () => {
  const s = setup(act('a', { weekdays: [1, 3, 4, 5] }));
  for (const d of [D, '2026-03-04']) { C.evaluate(s, at(d, '07:00')); C.complete(s, 'a', at(d, '08:10')); C.evaluate(s, at(d, '08:10')); }
  C.evaluate(s, at('2026-03-05', '07:00'));
  assert.equal(C.streak(s, '2026-03-05'), 2);
  C.evaluate(s, at('2026-03-06', '07:00'));
  assert.equal(C.streak(s, '2026-03-06'), 0); assert.equal(s.best, 2);
});

test('el historial no cambia al archivar una actividad', () => {
  const s = setup(act('a'));
  C.evaluate(s, at('2026-03-03', '07:00'));
  s.activities.a.archived = true;
  assert.deepEqual(C.planned(s, D), ['a']); assert.deepEqual(C.planned(s, '2026-03-03'), []);
});

test('deshacer devuelve puntos y se bloquea si el cofre ya se abrió', () => {
  const s = setup(act('a')); const now = at(D, '08:10');
  C.complete(s, 'a', now); C.evaluate(s, now);
  assert.ok(C.undo(s, 'a', now)); assert.equal(C.pendingChests(s).length, 0);
  C.complete(s, 'a', now); C.evaluate(s, now); C.openChest(s, D, 0);
  assert.equal(C.undo(s, 'a', now), false);
});

test('enfoque: pausa, extensión y minutos', () => {
  const s = setup(act('a')); const t0 = at(D, '08:00'); const m = (n) => t0.getTime() + n * 60000;
  C.startFocus(s, 'a', 10, t0); C.pauseFocus(s, m(4));
  assert.equal(C.focusLeft(s.focus, m(50)), 360);
  C.pauseFocus(s, m(50)); C.extendFocus(s, 5, m(51));
  assert.equal(C.focusLeft(s.focus, m(51)), 600);
  C.extendFocus(s, 5, m(80)); // ya había terminado (min 61)
  C.endFocus(s, new Date(m(82)));
  assert.equal(s.days[D].focus, 4 + 11 + 2);
});

test('horario distinto por día: orden, puntos a tiempo e historial', () => {
  const s = setup(act('a', { byDay: { 2: ['17:00', '18:00'] } }), act('b', { start: '10:00', end: '10:30' }));
  assert.deepEqual(C.planned(s, D), ['a', 'b']); assert.deepEqual(C.planned(s, '2026-03-03'), ['b', 'a']);
  C.evaluate(s, at('2026-03-03', '07:00'));
  assert.equal(C.complete(s, 'a', at('2026-03-03', '17:50')), 15);
  C.evaluate(s, at('2026-03-04', '07:00'));
  s.activities.a.start = '06:00'; delete s.activities.a.byDay;
  assert.deepEqual(C.timeOf(s, '2026-03-03', 'a'), ['17:00', '18:00'], 'el pasado conserva su hora');
  assert.deepEqual(C.timeOf(s, D, 'a'), ['08:00', '08:30']);
});

test('arrastrar: las demás se recorren, conservan duración y descansos', () => {
  const s = setup(act('a', { start: '07:00', end: '07:15' }), act('b', { start: '07:15', end: '07:40' }), act('c', { start: '08:00', end: '13:00' }), act('d', { start: '14:00', end: '14:40' }));
  const up = C.reorder(s, D, 'c', 0);
  assert.deepEqual(up, { c: ['07:00', '12:00'], a: ['12:00', '12:15'], b: ['12:35', '13:00'] });
  C.setTimes(s, D, up); assert.deepEqual(C.planned(s, D), ['c', 'a', 'b', 'd']);
  assert.deepEqual(C.timeOf(s, '2026-03-03', 'c'), ['08:00', '13:00'], 'otros días no cambian');
  C.setTimes(s, D, C.reorder(s, D, 'c', 2)); assert.equal(s.overrides[D], undefined, 'regresar deja todo como estaba');
  assert.deepEqual(C.reorder(s, D, 'a', 0), {}); assert.deepEqual(C.reorder(s, D, 'a', 9), {});
});

test('arrastrar: lo ya hecho no se mueve, los encimados se acomodan y no se pasa de medianoche', () => {
  const s = setup(act('a', { start: '08:00', end: '09:00' }), act('b', { start: '08:30', end: '09:30' }), act('c', { start: '09:30', end: '10:00' }), act('z', { start: '07:00', end: '07:10' }));
  C.complete(s, 'z', at(D, '07:05'));
  assert.deepEqual(C.reorder(s, D, 'b', 0), { b: ['08:00', '09:00'], a: ['09:00', '10:00'], c: ['10:00', '10:30'] });
  const n = setup(act('a', { start: '22:00', end: '23:50' }), act('b', { start: '22:30', end: '23:40' }));
  assert.equal(C.reorder(n, D, 'b', 0), null);
});

test('editar el horario olvida los ajustes sueltos; quitar del día también', () => {
  const s = setup(act('a')); C.setTimes(s, '2026-03-05', { a: ['09:00', '09:30'] }); C.setTimes(s, '2026-03-06', { a: ['09:00', '09:30'] });
  C.assign(s, '2026-03-06', 'a', false); C.assign(s, '2026-03-06', 'a', true); assert.equal(s.overrides['2026-03-06'], undefined);
  C.clearTimes(s, 'a', D); assert.deepEqual(s.overrides, {});
});

test('editar un día no toca los demás ni la actividad original', () => {
  const s = setup(act('a')), d = '2026-03-05', base = structuredClone(s.activities.a);
  C.setDay(s, d, 'a', { name: 'Leer en el parque', image: 'pic:leer', color: 'lime', start: '16:00', end: '16:30' });
  assert.deepEqual(s.activities.a, base);
  assert.equal(C.on(s, d, 'a').name, 'Leer en el parque'); assert.equal(C.on(s, d, 'a').start, '16:00');
  assert.equal(C.on(s, '2026-03-06', 'a').name, 'a'); assert.ok(C.changedOn(s, d, 'a'));
  C.evaluate(s, at('2026-03-07', '07:00')); assert.equal(C.on(s, d, 'a').name, 'Leer en el parque', 'el historial lo recuerda');
  C.setDay(s, '2026-03-08', 'a', { ...base, name: 'x' }); C.setDay(s, '2026-03-08', 'a', null); assert.equal(s.overrides['2026-03-08'], undefined);
});

test('logros de actividades y tiempos', () => {
  const l = [...Array(8)].map((_, i) => act('a' + i, { start: '08:00', end: '08:30' })), s = setup(...l);
  for (const a of l) C.complete(s, a.id, at(D, '08:20'));
  const ids = C.evaluate(s, at(D, '08:20')).filter((e) => e.type === 'achievement').map((e) => e.id);
  assert.deepEqual(ids.sort(), ['dia1', 'dia8', 'primera', 'puntual1']);
  const d2 = '2026-03-03'; C.evaluate(s, at(d2, '07:00'));
  for (const a of l) C.complete(s, a.id, at(d2, a.id < 'a4' ? '08:28' : '19:30'));
  const t = (C.evaluate(s, at(d2, '19:30')), C.totals(s));
  assert.deepEqual([t.done, t.fast, t.early, t.late, t.sharp, t.kinds, t.same, t.maxDay], [16, 8, 12, 4, 1, 8, 2, 8]);
  assert.ok(s.achievements.manana10 && s.achievements.act10 && s.achievements.tiempo10 && !s.achievements.puntual5);
  assert.equal(new Set(C.ACHIEVEMENTS.map((a) => a.id)).size, C.ACHIEVEMENTS.length);
  assert.ok(C.ACHIEVEMENTS.every((a) => a.stat in t));
});

test('copia: guardar y recuperar conserva todo', () => {
  const s = setup(act('a', { image: 'data:image/jpeg;base64,/9j/AA==', byDay: { 5: ['15:00', '16:00'] } }), act('b', { image: 'pic:leer', archived: true }));
  s.profile = { name: 'Mía', avatar: 2, photo: null };
  C.assign(s, '2026-03-04', 'a', false); C.setDay(s, '2026-03-06', 'a', { name: 'Otro', image: 'pic:leer', color: 'pink', start: '09:00', end: '09:30' });
  const now = at(D, '08:10'); C.complete(s, 'a', now); C.evaluate(s, now); C.openChest(s, D, 0, () => 0);
  const r = C.readBackup(C.buildBackup(s, now), now);
  assert.deepEqual(r.state, s); assert.equal(r.saved, D);
  C.evaluate(r.state, at('2026-03-05', '07:00'));
  assert.deepEqual(C.planned(r.state, '2026-03-03'), ['a']); assert.deepEqual(C.planned(r.state, '2026-03-04'), []);
});

test('copia: rechaza archivos ajenos o dañados y limpia lo que no reconoce', () => {
  const s = setup(act('a')); s.profile = { name: 'Mía', avatar: 0, photo: 'x" onerror="alert(1)' };
  s.activities.a.color = 'sky"><script>'; s.activities.a.image = 'https://malo.com/x.png'; s.shelf.falso = 3;
  s.days['no-fecha'] = { focus: 1 }; s.days[D] = { plan: ['a', 'constructor'], done: { fantasma: { at: '08:00', pts: 10 } } };
  const r = C.readBackup(C.buildBackup(s), at(D, '09:00')).state;
  assert.equal(r.profile.photo, null); assert.equal(r.activities.a.color, 'violet'); assert.equal(r.activities.a.image, 'pic:despertar');
  assert.deepEqual(r.shelf, {}); assert.deepEqual(r.days, { [D]: { plan: ['a'] } });
  for (const bad of ['hola', '{}', 'null', '{"app":"LUMI","v":1}', C.buildBackup(s).replace('"v":1', '"v":9'), C.buildBackup(s).replace('"start":"08:00"', '"start":"99"')]) assert.throws(() => C.readBackup(bad), Error);
});

test('subir de nivel avisa una sola vez, y no al actualizar desde una versión sin nivel', () => {
  const now = C.fromKey('2026-03-02', '10:00'), s = C.newState(now);
  const pts = (n) => { s.days['2026-03-02'] = { done: { x: { at: '10:00', pts: n, onTime: false } } }; };
  const ups = () => C.evaluate(s, now).filter((e) => e.type === 'level');
  ups(); pts(700);
  const [e] = ups();
  assert.equal(e.from, 1); assert.equal(e.level, C.totals(s).level);
  assert.deepEqual(ups(), []);
  pts(0); assert.deepEqual(ups(), []); pts(700); assert.deepEqual(ups(), [], 'deshacer y repetir no celebra otra vez');
  delete s.level; assert.deepEqual(ups(), []); assert.equal(s.level, C.totals(s).level);
});

test('cada nivel cambia de pose y todos los personajes se dibujan', async () => {
  const { HEROES, hero, heroName, poseOf } = await import('../public/js/hero.js');
  assert.equal(new Set(HEROES).size, 20); assert.equal(new Set(HEROES.map(heroName)).size, 20);
  for (let l = 1; l < 40; l++) assert.notEqual(poseOf(l).id, poseOf(l + 1).id);
  for (const i of HEROES) for (let l = 1; l <= 9; l++) for (const bust of [true, false]) assert.doesNotMatch(hero(i, l, { bust }), /undefined|NaN/);
});
