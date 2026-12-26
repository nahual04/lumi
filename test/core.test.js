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

test('calendario: repetición, días quitados, días sueltos e inicio del día', () => {
  const s = setup(act('a', { name: 'Leer, soñar; y más', weekdays: [1, 3], endDate: '2026-03-18' }), act('b', { weekdays: [], start: '10:00', end: '10:30' }));
  C.assign(s, D, 'a', false); C.assign(s, '2026-03-09', 'a', false); C.assign(s, '2026-03-05', 'b', true);
  const ics = C.buildICS(s, at(D, '07:15'));
  assert.ok(ics.split('\r\n').every((l) => Buffer.byteLength(l) <= 75));
  const t = ics.replace(/\r\n /g, '');
  assert.match(t, /UID:a@lumi\r\nDTSTAMP:\d{8}T\d{6}Z\r\nDTSTART:20260304T080000\r\nDTEND:20260304T083000\r\nRRULE:FREQ=WEEKLY;UNTIL=20260318T080000;BYDAY=MO,WE\r\nEXDATE:20260309T080000\r\nSUMMARY:Leer\\, soñar\\; y más/);
  assert.match(t, /UID:b-2026-03-05@lumi[^]*?DTSTART:20260305T100000/);
  assert.match(t, /UID:inicio@lumi[^]*?DTSTART:20260304T073000/);
  assert.equal(t.match(/BEGIN:VALARM/g).length, 3);
});

test('la huella avisa solo cuando cambian los horarios', () => {
  const s = setup(act('a')); const h = C.planStamp(s);
  C.complete(s, 'a', at(D, '08:10')); C.evaluate(s, at(D, '08:10')); assert.equal(C.planStamp(s), h);
  C.assign(s, '2026-03-05', 'a', false); assert.notEqual(C.planStamp(s), h);
});

test('copia: guardar y recuperar conserva todo', () => {
  const s = setup(act('a', { image: 'data:image/jpeg;base64,/9j/AA==' }), act('b', { image: 'pic:leer', archived: true }));
  s.profile = { name: 'Mía', avatar: 2, photo: null };
  C.assign(s, '2026-03-04', 'a', false);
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
