import * as C from './core.js';
import { ACT_IDS, actName, actColor, actPic, prizePic, badgePic, chest, lumi, AVATARS, avatar, icon } from './art.js';
import { play, setSound, speak } from './sound.js';
import { confetti } from './confetti.js';
import * as device from './device.js';
import { crop } from './crop.js';
import * as db from './db.js';
import * as T from './tips.js';

const $ = (s, r = document) => r.querySelector(s);
const app = $('#app');
const esc = (t) => String(t ?? '').replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);
const today = () => C.key(new Date());
const plural = (n, a, b = a + 's') => `${n} ${n === 1 ? a : b}`;
const cap = (t) => t[0].toUpperCase() + t.slice(1);
const longDate = (k) => cap(C.fromKey(k).toLocaleDateString('es-MX', { weekday: 'long', day: 'numeric', month: 'long' }));
const DAYS = [[1, 'L', 'Lunes'], [2, 'M', 'Martes'], [3, 'M', 'Miércoles'], [4, 'J', 'Jueves'], [5, 'V', 'Viernes'], [6, 'S', 'Sábado'], [0, 'D', 'Domingo']];
const COLORS = { violet: 'Morado', sky: 'Azul', mint: 'Menta', lime: 'Verde', yellow: 'Amarillo', orange: 'Naranja', pink: 'Rosa' };
const WORLD = { hoy: '#6A35FF', cal: '#38BDFB', metricas: '#B8F02A', perfil: '#FF5C93' };

let s;
const ui = { tab: 'hoy', day: today(), month: today().slice(0, 7), calTab: 'dias', week: 0, bar: null, perfil: 'repisa', logros: 'todos', greet: null, install: null };

/** La actividad con el horario que tiene ese día. */
const on = (id, d = today()) => C.on(s, d, id);
const imgOf = (a) => (a.image.startsWith('pic:') ? actPic(a.image.slice(4)) : `<img src="${esc(a.image)}" alt="">`);
const face = () => (s.profile.photo ? `<img src="${esc(s.profile.photo)}" alt="">` : avatar(s.profile.avatar));

// ---------- Guardado y ciclo del juego ----------
let saving = Promise.resolve();
function save() {
  const copy = structuredClone(s);
  saving = saving.then(() => db.store(copy)).catch((e) => { console.error(e); toast('No pude guardar. Revisa el espacio del teléfono.', 'piensa'); });
}
/** Aplica un cambio, avanza el juego, guarda, repinta y celebra. */
function commit(change, wait = 0) {
  change?.();
  const events = C.evaluate(s);
  save(); render();
  if (events.length) setTimeout(() => celebrate(events), wait);
}

// ---------- Capas ----------
function layer(html, cls = 'sheet') {
  const d = document.createElement('dialog');
  d.className = cls; d.innerHTML = html;
  d.addEventListener('close', () => { d.onDone?.(); d.remove(); });
  d.addEventListener('click', (e) => { if (e.target === d && cls.startsWith('sheet')) shut(d); });
  document.body.append(d); d.showModal(); d.scrollTop = 0;
  return d;
}
const top = () => [...document.querySelectorAll('dialog[open]')].at(-1);
function shut(d = top()) {
  if (!d || d.dataset.closing) return;
  d.dataset.closing = 1; d.classList.add('out');
  setTimeout(() => d.close(), 170);
}
let toastEl;
function toast(text, mood = 'feliz', extra = '') {
  toastEl?.remove();
  const t = toastEl = document.createElement('div');
  t.className = 'toast'; t.popover = 'manual'; t.setAttribute('role', 'status');
  t.innerHTML = `${lumi(mood)}<p>${esc(text)}</p>${extra}`;
  document.body.append(t); t.showPopover?.();
  setTimeout(() => { t.classList.add('out'); setTimeout(() => t.remove(), 250); }, 3600);
}
const ask = (title, text, yes, no = 'Cancelar') => new Promise((ok) => {
  const d = layer(`<div class="sheet-in center"><div class="mini-lumi">${lumi('piensa')}</div><h2>${esc(title)}</h2><p class="muted">${esc(text)}</p><button class="btn danger" data-y>${esc(yes)}</button><button class="btn ghost" data-n>${esc(no)}</button></div>`);
  let r = false; d.onDone = () => ok(r);
  $('[data-y]', d).onclick = () => { r = true; shut(d); }; $('[data-n]', d).onclick = () => shut(d);
});

// ---------- Pantallas ----------
const pills = () => { const t = C.totals(s); return `<div class="pills"><span class="pill" aria-label="${t.wallet} puntos">${icon('star')}<b data-wallet>${t.wallet}</b></span><span class="pill" aria-label="Racha de ${C.streak(s, today())} días">${icon('fire')}<b>${C.streak(s, today())}</b></span></div>`; };
function ring(pctOrParts, inner, cls = '') {
  // Anillo segmentado: un tramo por actividad del día.
  const { done, total } = pctOrParts, n = Math.max(1, total), gap = n > 1 ? 7 : 0, len = 339.3 / n - gap;
  const seg = Array.from({ length: n }, (_, i) => `<circle cx="60" cy="60" r="54" class="${i < done ? 'on' : ''}" stroke-dasharray="${len} 339.3" stroke-dashoffset="${-i * (len + gap)}"/>`).join('');
  return `<div class="ring ${cls}"><svg viewBox="0 0 120 120" aria-hidden="true"><g transform="rotate(-88 60 60)">${seg}</g></svg><div class="ring-in">${inner}</div></div>`;
}

function dayInfo() {
  const d = today(), plan = C.planned(s, d), now = C.mins(C.hm(new Date()));
  const left = plan.filter((id) => !C.isDone(s, d, id)).map((id) => on(id));
  const cur = left.find((a) => C.mins(a.start) <= now && now < C.mins(a.end)) || left.find((a) => C.mins(a.start) > now) || left[0];
  const active = cur && C.mins(cur.start) <= now && now < C.mins(cur.end), late = cur && now >= C.mins(cur.end);
  return { d, plan, now, left, cur, active, late };
}
const dur = (m) => (m < 60 ? `${m} min` : `${Math.floor(m / 60)} h${m % 60 ? ` ${m % 60} min` : ''}`);

const views = {
  hoy() {
    const { d, plan, now, left, cur, active, late } = dayInfo(), p = C.progress(s, d), pend = C.pendingChests(s);
    ui.greet ||= T.greet({ hour: new Date().getHours(), ...p, streak: C.streak(s, d), current: active ? cur.name : null, chests: pend.length });
    const done = plan.filter((id) => C.isDone(s, d, id)).map((id) => on(id));
    const when = active ? `Ahora, quedan ${dur(C.mins(cur.end) - now)}` : late ? 'Todavía puedes hacerla' : cur && `Sigue, en ${dur(C.mins(cur.start) - now)}`;
    return `<header class="world w-hoy">
      <div class="topbar"><button class="me" data-act="tab" data-tab="perfil" aria-label="Mi perfil">${ring(p, face(), 'small')}<span><b><i class="hi">Hola, </i>${esc(s.profile.name)}</b><small>${esc(C.totals(s).levelName)}, nivel ${C.totals(s).level}</small></span></button>${pills()}</div>
      <div class="hero"><button class="hero-lumi" data-act="lumi" aria-label="Hablar con Lumi">${lumi(ui.greet.mood)}</button><button class="bubble" data-act="lumi"><span>${esc(ui.greet.text)}</span></button></div>
    </header>
    <main>
      ${pend.length ? `<button class="chest-strip" data-act="chests">${chest(1)}<span><b>${p.all && pend.some((c) => c.date === d) ? '¡Elige tu cofre de hoy!' : 'Tienes cofres guardados'}</b><small>${pend.length === 1 ? '1 grupo por abrir' : `${pend.length} grupos por abrir`}</small></span>${icon('right')}</button>` : ''}
      <div class="head"><h1>Mi día</h1><span class="count">${p.done} de ${p.total}</span></div>
      ${!plan.length ? `<div class="empty"><p>Este día está libre. Agrega una actividad o asígnala desde el calendario.</p><button class="btn" data-act="new">${icon('plus')} Nueva actividad</button><button class="btn ghost" data-act="assign" data-day="${d}">Asignar una que ya tengo</button></div>` : ''}
      ${cur ? `<article class="now c-${cur.color}"><button class="now-open" data-act="detail" data-id="${cur.id}" aria-label="Ver ${esc(cur.name)}"><div class="now-pic">${imgOf(cur)}</div><p class="tag">${when}</p><h2>${esc(cur.name)}</h2><p class="hours">${C.fmt(cur.start)} a ${C.fmt(cur.end)}</p></button>
        <div class="now-btns"><button class="btn" data-act="focus" data-id="${cur.id}">${icon('play')} ¡Vamos!</button></div></article>` : ''}
      <ol class="line">${left.filter((a) => a !== cur).map(row).join('')}</ol>
      ${done.length ? `<h3 class="sub">Ya lo lograste</h3><ol class="line did">${done.map(row).join('')}</ol>` : ''}
    </main>`;
  },

  cal() {
    const seg = `<div class="seg" role="tablist">${[['dias', 'Calendario'], ['lista', 'Mis actividades']].map(([k, n]) => `<button role="tab" aria-selected="${ui.calTab === k}" data-act="calTab" data-k="${k}">${n}</button>`).join('')}</div>`;
    let body;
    if (ui.calTab === 'lista') {
      const l = Object.values(s.activities).filter((a) => !a.archived).sort((a, b) => C.mins(a.start) - C.mins(b.start));
      body = `<main><div class="head"><h1>Mis actividades</h1><span class="count">${l.length}</span></div>
        ${l.length ? `<div class="tiles">${l.map((a) => `<button class="tile c-${a.color}" data-act="edit" data-id="${a.id}"><span class="tile-pic">${imgOf(a)}</span><b>${esc(a.name)}</b><small>${a.byDay ? 'Varía por día' : C.fmt(a.start)}</small></button>`).join('')}</div>` : '<div class="empty"><p>Aún no hay actividades. Crea la primera y luego asígnala a los días que quieras.</p></div>'}
        <button class="btn wide" data-act="new">${icon('plus')} Nueva actividad</button></main>`;
    } else {
      const [y, m] = ui.month.split('-').map(Number), first = new Date(y, m - 1, 1), pad = (first.getDay() + 6) % 7, n = new Date(y, m, 0).getDate();
      const cells = Array.from({ length: n }, (_, i) => {
        const k = C.key(new Date(y, m - 1, i + 1)), p = C.progress(s, k), dots = C.planned(s, k).slice(0, 3).map((id) => `<i class="c-${s.activities[id].color}"></i>`).join('');
        return `<button class="${k === ui.day ? 'sel' : ''} ${k === today() ? 'today' : ''} ${p.all ? 'all' : ''}" data-act="day" data-k="${k}" ${k === ui.day ? 'aria-current="date"' : ''} aria-label="${longDate(k)}: ${p.all ? 'día completo' : plural(p.total, 'actividad', 'actividades')}"><b>${i + 1}</b><span class="dots">${p.all ? icon('check') : dots}</span></button>`;
      }).join('');
      const plan = C.planned(s, ui.day), past = ui.day < today();
      body = `<div class="cal-card"><div class="cal-top"><button class="round" data-act="month" data-n="-1" aria-label="Mes anterior">${icon('left')}</button><h2>${cap(first.toLocaleDateString('es-MX', { month: 'long', year: 'numeric' }))}</h2><button class="round" data-act="month" data-n="1" aria-label="Mes siguiente">${icon('right')}</button></div>
        <div class="grid7 names">${DAYS.map((d) => `<span aria-label="${d[2]}">${d[1]}</span>`).join('')}</div><div class="grid7 cells">${'<span></span>'.repeat(pad)}${cells}</div></div>
        <main>${calStrip()}<div class="head"><h1>${ui.day === today() ? 'Hoy' : esc(longDate(ui.day))}</h1><span class="count">${plural(plan.length, 'actividad', 'actividades')}</span></div>
        ${!past && plan.length ? `<p class="hint left tip-drag">Arrastra ${icon('grip')} para mover una actividad; las demás ajustan su hora. Tócala para poner una hora exacta. Solo cambia este día.</p>` : ''}
        ${plan.length ? `<ol class="line" ${past ? '' : 'data-sort'}>${plan.map((id) => {
          const a = on(id, ui.day), ok = C.isDone(s, ui.day, id), free = !past && !ok;
          const inside = `<span class="item-pic c-${a.color}">${imgOf(a)}</span><span class="item-txt"><b>${esc(a.name)}</b><small>${past || ok ? (ok ? '¡Lograda!' : 'No se hizo') : `hasta las <span data-end>${C.fmt(a.end)}</span>`}</small></span>`;
          return `<li ${free ? `data-item="${id}"` : ''}><time>${clockTag(a.start)}</time><div class="item ${ok ? 'ok' : ''}">${free ? `<button class="item-main" data-act="hour" data-id="${id}">${inside}</button><button class="grip" data-act="grip" data-id="${id}" aria-label="Mover ${esc(a.name)}. Usa las flechas arriba y abajo.">${icon('grip')}</button>` : inside}</div></li>`;
        }).join('')}</ol>` : `<div class="empty"><p>${past ? 'Este día no tuvo actividades.' : 'Nada planeado para este día.'}</p></div>`}
        ${past ? '' : `<button class="btn wide" data-act="assign" data-day="${ui.day}">${icon('plus')} Asignar actividades</button>`}</main>`;
    }
    return `<header class="world w-cal"><div class="topbar"><h1 class="title">Calendario</h1>${pills()}</div>${seg}</header>${body}`;
  },

  metricas() {
    const t = C.totals(s), mon = C.addDays(today(), -((C.fromKey(today()).getDay() + 6) % 7) + ui.week * 7);
    const week = DAYS.map((d, i) => { const k = C.addDays(mon, i); return { k, l: d[1], name: d[2], ...C.progress(s, k), future: k > today() }; });
    const past = week.filter((w) => !w.future), D = past.reduce((a, w) => a + w.done, 0), N = past.reduce((a, w) => a + w.total, 0), max = Math.max(4, ...week.map((w) => w.total));
    const sel = week.find((w) => w.k === ui.bar);
    const count = {}, part = { mañana: 0, tarde: 0, noche: 0 };
    for (let i = 0; i < 30; i++) { const k = C.addDays(today(), -i); for (const id of C.planned(s, k)) { const c = (count[id] ||= [0, 0]); c[1]++; const x = C.doneOf(s, k)[id]; if (x) { c[0]++; const h = +x.at.slice(0, 2); part[h < 12 ? 'mañana' : h < 19 ? 'tarde' : 'noche']++; } } }
    const best = Object.entries(part).sort((a, b) => b[1] - a[1])[0];
    const rows = Object.entries(count).filter(([id, c]) => c[0] && s.activities[id]).sort((a, b) => b[1][0] / b[1][1] - a[1][0] / a[1][1] || b[1][0] - a[1][0]).slice(0, 5);
    return `<header class="world w-met"><div class="topbar"><h1 class="title">Métricas</h1>${pills()}</div>
      <div class="big-pct"><b>${N ? Math.round((D / N) * 100) : 0}%</b><span>de tus actividades logradas ${ui.week ? 'esa' : 'esta'} semana</span><div class="pct-lumi">${lumi(N && D / N > 0.6 ? 'fiesta' : 'feliz')}</div></div></header>
    <main><section class="card"><div class="cal-top"><button class="round soft" data-act="week" data-n="-1" aria-label="Semana anterior">${icon('left')}</button><h2>${C.fromKey(mon).toLocaleDateString('es-MX', { day: 'numeric', month: 'short' })} al ${C.fromKey(week[6].k).toLocaleDateString('es-MX', { day: 'numeric', month: 'short' })}</h2><button class="round soft" data-act="week" data-n="1" aria-label="Semana siguiente" ${ui.week >= 0 ? 'disabled' : ''}>${icon('right')}</button></div>
      <div class="bars">${week.map((w) => `<button data-act="bar" data-k="${w.k}" aria-pressed="${ui.bar === w.k}" aria-label="${w.name}: ${w.done} de ${w.total}" title="${w.name}: ${w.done} de ${w.total}" class="${w.future ? 'future' : ''}"><em>${w.total && !w.future ? w.done : ''}</em><span class="track" style="height:${(w.total / max) * 100}%"><i style="height:${w.total ? (w.done / w.total) * 100 : 0}%"></i></span><small class="${w.k === today() ? 'now-d' : ''}">${w.l}</small></button>`).join('')}</div>
      <p class="hint">${sel ? `${sel.name}: lograste ${sel.done} de ${sel.total}.` : 'Morado es lo que lograste. Toca un día para ver más.'}</p></section>
      <div class="kpis"><div class="kpi c-orange">${badgePic('fuego')}<b>${C.streak(s, today())}</b><span>días de racha</span><small>Tu mejor: ${s.best}</small></div><div class="kpi c-yellow">${badgePic('sol')}<b>${t.perfect}</b><span>días completos</span></div><div class="kpi c-sky">${badgePic('reloj')}<b>${t.focus}</b><span>minutos de enfoque</span></div><div class="kpi c-pink">${badgePic('check')}<b>${t.done}</b><span>actividades logradas</span></div></div>
      <section class="card"><h2>Lo que mejor te sale</h2>${rows.length ? `<p class="hint left">Últimos 30 días${best[1] ? `. Tu mejor momento es la ${best[0]}.` : ''}</p><ul class="tops">${rows.map(([id, c]) => { const a = s.activities[id]; return `<li><span class="item-pic c-${a.color}">${imgOf(a)}</span><div><b>${esc(a.name)}</b><span class="meter"><i style="width:${(c[0] / c[1]) * 100}%"></i></span></div><em>${c[0]} de ${c[1]}</em></li>`; }).join('')}</ul>` : '<p class="muted">Completa tu primera actividad y aquí verás tus favoritas.</p>'}</section></main>`;
  },

  perfil() {
    const t = C.totals(s), p = C.progress(s, today());
    const seg = `<div class="seg" role="tablist">${[['repisa', 'Repisa'], ['logros', 'Logros'], ['ajustes', 'Ajustes']].map(([k, n]) => `<button role="tab" aria-selected="${ui.perfil === k}" data-act="perfilTab" data-k="${k}">${n}</button>`).join('')}</div>`;
    const pend = C.pendingChests(s).length;
    const body = {
      repisa: () => `<div class="head"><h1>Mi repisa</h1><span class="count">${t.prizes} de ${C.PRIZES.length}</span></div>${pend ? `<button class="chest-strip" data-act="chests">${chest(2)}<span><b>Abre un cofre</b><small>${plural(pend, 'grupo')} por abrir</small></span>${icon('right')}</button>` : ''}
        ${C.CHESTS.map((c) => { const l = C.PRIZES.filter((x) => x.tier === c.tier); return `<section class="shelf t${c.tier}"><h2>${c.name}</h2>${[0, 4].map((o) => `<div class="plank">${l.slice(o, o + 4).map((x) => (s.shelf[x.id] ? `<button data-act="prize" data-id="${x.id}" aria-label="${x.name}">${prizePic(x.id)}${s.shelf[x.id] > 1 ? `<i>x${s.shelf[x.id]}</i>` : ''}</button>` : '<span class="mystery" aria-label="Premio por descubrir">?</span>')).join('')}</div>`).join('')}</section>`; }).join('')}`,
      logros: () => {
        const got = (a) => !!s.achievements[a.id], n = C.ACHIEVEMENTS.filter(got).length, all = C.ACHIEVEMENTS.length, l = C.ACHIEVEMENTS.filter((a) => ui.logros === 'todos' || got(a) === (ui.logros === 'si'));
        return `<div class="head"><h1>Mis logros</h1><span class="count">${n} de ${all}</span></div>
        <div class="chips" role="group" aria-label="Filtrar logros">${[['todos', 'Todos', all], ['si', 'Ganados', n], ['no', 'Por ganar', all - n]].map(([k, x, c]) => `<button data-act="logros" data-k="${k}" aria-pressed="${ui.logros === k}">${x} <i>${c}</i></button>`).join('')}</div>
        ${l.length ? `<ul class="badges">${l.map((a) => { const v = Math.min(a.goal, t[a.stat]); return `<li class="${got(a) ? '' : 'locked'}"><button data-act="badge" data-id="${a.id}"><span class="hex c-${a.color}">${badgePic(a.icon)}</span><b>${a.name}</b><small>${a.desc}</small>${got(a) ? '' : `<span class="meter"><i style="width:${(v / a.goal) * 100}%"></i></span><small>${v} de ${a.goal}</small>`}</button></li>`; }).join('')}</ul>` : `<div class="empty"><p>${ui.logros === 'si' ? 'Aún no hay logros. Completa tu primera actividad y gana uno.' : '¡Ya los ganaste todos!'}</p></div>`}`;
      },
      ajustes: () => `<div class="head"><h1>Ajustes</h1></div><section class="card set">
        <label class="row">${icon('sound')}<span><b>Sonidos</b><small>Campanitas y fanfarrias</small></span><input type="checkbox" role="switch" data-ch="sound" ${s.settings.sound ? 'checked' : ''}></label>
        <label class="row">${icon('bell')}<span><b>Avisos de LUMI</b><small>Mientras la app esté abierta</small></span><input type="checkbox" role="switch" data-ch="notify" ${s.settings.notify ? 'checked' : ''}></label>
        <label class="row">${icon('clock')}<span><b>Aviso de inicio del día</b><small>${C.fmt(s.settings.morning)}</small></span><input type="time" data-ch="morning" value="${s.settings.morning}"></label></section>
        ${calStrip(true)}
        ${device.standalone() ? '' : `<button class="btn ghost wide" data-act="install">${icon('phone')} Instalar LUMI en el teléfono</button>`}
        <button class="btn ghost wide" data-act="profile">${icon('edit')} Cambiar nombre y foto</button>
        <button class="btn ghost wide" data-act="library">${icon('cal')} Editar mis actividades</button>
        <section class="card backup"><h2>Copia de seguridad</h2><p class="muted">Guarda actividades, fotos, puntos y premios en un archivo. Sirve para cambiar de teléfono o si se borra LUMI.</p>
          <p class="last">${s.settings.backup ? `Última copia: ${longDate(s.settings.backup).toLowerCase()}` : 'Todavía no tienes una copia.'}</p>
          <button class="btn" data-act="backup">${icon('down')} Guardar copia</button>${restoreButton('Recuperar una copia')}</section>`,
    }[ui.perfil]();
    return `<header class="world w-per"><div class="topbar"><h1 class="title">Mi perfil</h1>${pills()}</div><div class="who">${ring(p, face())}<h2>${esc(s.profile.name)}</h2><p>${t.levelName}, nivel ${t.level}</p><div class="xp" role="img" aria-label="Faltan ${t.toNext} puntos para subir de nivel"><i style="width:${t.levelPct * 100}%"></i></div><small>${t.toNext} puntos para el nivel ${t.level + 1}</small></div>${seg}</header><main>${body}</main>`;
  },
};

/** Pasar las alarmas al calendario: se invita una vez; después queda solo en Ajustes. */
function calStrip(always) {
  if (!Object.values(s.activities).some((a) => !a.archived) || (s.settings.cal && !always)) return '';
  const [x, d] = s.settings.cal ? ['Alarmas del calendario', 'Pasar mis horarios al teléfono'] : ['Activa tus alarmas', 'Para que suenen aunque LUMI esté cerrada'];
  return `<button class="chest-strip alarm" data-act="alarms"><i class="bell">${icon('bell')}</i><span><b>${x}</b><small>${d}</small></span>${icon('right')}</button>`;
}

const clockTag = (h) => C.fmt(h).replace(' ', '<small>') + '</small>';
function row(a) {
  const ok = C.isDone(s, today(), a.id);
  return `<li><time>${clockTag(a.start)}</time><div class="item ${ok ? 'ok' : ''}"><button class="item-main" data-act="detail" data-id="${a.id}"><span class="item-pic c-${a.color}">${imgOf(a)}</span><span class="item-txt"><b>${esc(a.name)}</b><small>${ok ? `+${C.doneOf(s, today())[a.id].pts} puntos` : `hasta las ${C.fmt(a.end)}`}</small></span></button></div></li>`;
}

let shownTab, drag = null;
function render() {
  if (!s.profile || drag) return;
  const fresh = shownTab !== ui.tab; shownTab = ui.tab;
  const focused = document.activeElement?.closest?.('[data-act]');
  const sel = focused && app.contains(focused) ? `[data-act="${focused.dataset.act}"]${['id', 'k', 'tab', 'n'].filter((x) => focused.dataset[x] != null).map((x) => `[data-${x}="${focused.dataset[x]}"]`).join('')}` : null;
  app.innerHTML = `<div class="view ${fresh ? 'enter' : ''}">${views[ui.tab]()}</div>
    <nav class="tabs" aria-label="Principal">${[['hoy', 'home', 'Hoy'], ['cal', 'cal', 'Calendario'], null, ['metricas', 'chart', 'Métricas'], ['perfil', 'user', 'Perfil']].map((t) => (t ? `<button data-act="tab" data-tab="${t[0]}" ${ui.tab === t[0] ? 'aria-current="page"' : ''}>${icon(t[1])}<span>${t[2]}</span></button>` : `<button class="fab" data-act="new" aria-label="Nueva actividad">${icon('plus')}</button>`)).join('')}</nav>`;
  $('meta[name=theme-color]').content = WORLD[ui.tab];
  document.body.dataset.tab = ui.tab;
  if (sel) $(sel, app)?.focus({ preventScroll: true });
  if (fresh) scrollTo(0, 0);
}

// ---------- Celebraciones ----------
let queue = [];
async function celebrate(events) {
  queue.push(...events);
  if (celebrate.busy) return;
  celebrate.busy = true;
  while (queue.length) {
    const perfect = queue.some((e) => e.type === 'perfect'), got = queue.filter((e) => e.type === 'achievement').map((e) => C.ACHIEVEMENTS.find((a) => a.id === e.id)), chests = queue.some((e) => e.type === 'chests');
    queue = [];
    if (perfect) await party(`<div class="party-lumi">${lumi('fiesta')}</div><h1>¡Día completo!</h1><p>Terminaste todo lo de hoy, ${esc(s.profile.name)}.</p><p class="plus">+${C.POINTS.perfectDay} puntos</p>`, 'yellow', got.length || chests ? 'Seguir' : '¡Genial!', 'fanfare');
    if (got.length) await party(`<div class="won">${got.slice(0, 3).map((a) => `<span class="hex big c-${a.color}">${badgePic(a.icon)}</span>`).join('')}</div><h1>${got.length > 1 ? '¡Nuevos logros!' : '¡Nuevo logro!'}</h1>${got.map((a) => `<p><b>${a.name}</b><br>${a.desc}</p>`).join('')}<p class="plus">+${C.POINTS.achievement * got.length} puntos</p>`, 'pink', 'Seguir', got[0].icon);
    if (chests) await chestRoom();
  }
  celebrate.busy = false;
}
const party = (html, color, btn, sound) => new Promise((ok) => {
  const d = layer(`<div class="full-in party"><div class="burst"></div>${html}<button class="btn" data-act="close">${btn}</button></div>`, `full bg-${color}`);
  d.onDone = ok; play(sound); confetti(0.5, 0.35, 130); setTimeout(() => d.open && confetti(0.5, 0.2, 80), 700);
});

function chestRoom() {
  return new Promise((ok) => {
    const d = layer('', 'full night'); play('chests'); d.onDone = () => { render(); ok(); };
    const paint = () => {
      const pend = C.pendingChests(s), g = pend[0], w = C.totals(s).wallet;
      if (!g) return shut(d);
      d.innerHTML = `<div class="full-in room"><div class="bar"><span class="pill">${icon('star')}<b>${w}</b></span><button class="round" data-act="close" aria-label="Guardar para después">${icon('x')}</button></div>
        <h1>Elige un cofre</h1><p>${g.date === today() ? 'Por tu esfuerzo de hoy.' : `Lo ganaste el ${longDate(g.date).toLowerCase()}.`} Cada uno guarda un premio para tu repisa.</p>
        <div class="trio">${C.CHESTS.map((c) => { const no = w < c.cost; return `<button data-tier="${c.tier}" ${no ? 'aria-disabled="true"' : ''} class="${no ? 'locked' : ''}" style="--i:${c.tier}">${chest(c.tier)}<b>${c.name}</b><span class="cost">${no ? icon('lock') : icon('star')} ${c.cost}</span></button>`; }).join('')}</div>
        <p class="room-tip">${pend.length > 1 ? `Tienes ${pend.length} grupos guardados.` : 'Solo puedes abrir uno de los tres.'}</p>
        <button class="btn white" data-act="close">Guardar para después</button></div>`;
      d.querySelectorAll('[data-tier]').forEach((b) => (b.onclick = () => {
        const tier = +b.dataset.tier, c = C.CHESTS[tier];
        if (w < c.cost) { play('no'); b.animate([{ translate: '0' }, { translate: '-6px' }, { translate: '6px' }, { translate: '0' }], 220); $('.room-tip', d).textContent = `Te faltan ${c.cost - w} puntos para el cofre ${c.name}. ¡Puedes guardarlo!`; return; }
        const had = { ...s.shelf }, prize = C.openChest(s, g.id, tier);
        if (!prize) return;
        const ev = C.evaluate(s); save();
        d.querySelectorAll('[data-tier]').forEach((x) => { x.disabled = true; if (x !== b) x.classList.add('gone'); });
        b.classList.add('shake'); play('shake'); navigator.vibrate?.([40, 40, 40, 40, 80]);
        setTimeout(() => { b.classList.replace('shake', 'opened'); play('open' + tier); confetti(0.5, 0.45, 120); }, 850);
        setTimeout(() => {
          if (!d.open) return;
          const more = C.pendingChests(s).length; play(prize.id);
          d.innerHTML = `<div class="full-in party reveal"><div class="rays"></div><div class="prize-big">${prizePic(prize.id)}</div><h1>${prize.name}</h1><p>${had[prize.id] ? 'Ya lo tenías, ¡ahora son más!' : '¡Es nuevo en tu repisa!'}</p><button class="btn lime" data-go="shelf">Ver en mi repisa</button>${more ? `<button class="btn white" data-go="more">Abrir otro grupo (${more})</button>` : '<button class="btn white" data-act="close">Listo</button>'}</div>`;
          $('[data-go=shelf]', d).onclick = () => { ui.tab = 'perfil'; ui.perfil = 'repisa'; shut(d); };
          const m = $('[data-go=more]', d); if (m) m.onclick = () => { play('chests'); paint(); };
        }, 2100);
        if (ev.length) queue.push(...ev);
        if (!celebrate.busy && ev.length) { const prev = d.onDone; d.onDone = () => { prev(); celebrate([]); }; }
      }));
    };
    paint();
  });
}

// ---------- Enfoque ----------
let wake;
function focusRoom() {
  if (!s.focus || $('dialog.focus')) return;
  const a = s.activities[s.focus.id]; let rang = C.focusLeft(s.focus) <= 0, said = Date.now();
  const d = layer(`<div class="full-in"><div class="bar"><button class="round" data-f="out" aria-label="Salir del enfoque">${icon('x')}</button><h2>${esc(a.name)}</h2><span class="round ghosty"></span></div>
    <div class="dial"><svg viewBox="0 0 240 240" aria-hidden="true"><circle cx="120" cy="120" r="108" class="dt"/><circle cx="120" cy="120" r="108" class="dp" transform="rotate(-90 120 120)" pathLength="100" stroke-dasharray="100 100"/></svg><div class="dial-pic">${imgOf(a)}</div></div>
    <p class="clock" role="timer"></p><div class="coach">${lumi('feliz')}<p class="bubble"><span>${T.during()}</span></p></div>
    <div class="fbtns"><button class="btn white" data-f="pause"></button><button class="btn white" data-f="more">+5 min</button></div><button class="btn" data-f="done">${icon('check')} ¡Ya terminé!</button></div>`, `full focus bg-${a.color}`);
  const paint = () => {
    const f = s.focus; if (!f) return;
    const l = C.focusLeft(f), t = Math.ceil(l), pct = (l / f.total) * 100;
    $('.clock', d).textContent = `${Math.floor(t / 60)}:${String(t % 60).padStart(2, '0')}`;
    $('.dp', d).setAttribute('stroke-dasharray', `${pct} 100`); $('.dp', d).style.opacity = pct > 0 ? 1 : 0;
    $('[data-f=pause]', d).innerHTML = f.left == null ? `${icon('pause')} Pausa` : `${icon('play')} Seguir`; $('[data-f=pause]', d).hidden = l <= 0;
    const say = $('.coach span', d);
    if (l <= 0 && !rang) { rang = true; play('time'); navigator.vibrate?.([200, 100, 200]); say.textContent = '¡Tiempo! ¿Terminaste, o quieres 5 minutos más?'; }
    else if (l > 0 && f.left == null && Date.now() - said > 90000) { said = Date.now(); say.textContent = T.during(); }
    if (l > 0) rang = false;
  };
  const iv = setInterval(paint, 250); paint();
  const lock = () => navigator.wakeLock?.request('screen').then((w) => { if (d.open) wake = w; else w.release(); }).catch(() => {});
  lock(); const vis = () => !document.hidden && lock(); document.addEventListener('visibilitychange', vis);
  d.onDone = () => { clearInterval(iv); wake?.release(); wake = null; document.removeEventListener('visibilitychange', vis); if (s.focus) { C.endFocus(s); commit(); } };
  d.addEventListener('click', (e) => {
    const f = e.target.closest('[data-f]')?.dataset.f; if (!f) return;
    if (f === 'pause') { C.pauseFocus(s); $('.coach span', d).textContent = s.focus.left != null ? 'Descansa tantito. Te espero.' : T.during(); play('tap'); save(); paint(); }
    if (f === 'more') { C.extendFocus(s, 5); play('tap'); save(); paint(); }
    if (f === 'out') shut(d);
    if (f === 'done') { const id = s.focus.id; C.endFocus(s); shut(d); setTimeout(() => finish(id), 200); }
  });
}
function finish(id, from) {
  if (C.isDone(s, today(), id)) return;
  const r = from?.getBoundingClientRect(); let pts;
  play('done'); navigator.vibrate?.(60);
  confetti(r ? (r.left + r.width / 2) / innerWidth : 0.5, r ? r.top / innerHeight : 0.5, 70);
  ui.greet = null;
  commit(() => { pts = C.complete(s, id); }, 1300);
  toast(T.cheer(), 'fiesta', `<b class="gain">+${pts}</b>`);
  $('[data-wallet]')?.parentElement.animate([{ scale: 1 }, { scale: 1.25 }, { scale: 1 }], 420);
}

// ---------- Actividad: crear, editar, detalle, asignar ----------
function detail(id) {
  const a = on(id), ok = C.isDone(s, today(), id);
  layer(`<div class="sheet-in"><div class="detail-pic c-${a.color}">${imgOf(a)}</div><h2>${esc(a.name)}</h2><p class="muted">${C.fmt(a.start)} a ${C.fmt(a.end)}</p>
    ${ok ? '<p class="okline">¡Ya la lograste hoy!</p>' : `<button class="btn" data-act="focus" data-id="${id}">${icon('play')} Empezar con reloj</button><button class="btn lime" data-act="done" data-id="${id}">${icon('check')} Ya la hice</button>`}
    <div class="two"><button class="btn ghost" data-act="edit" data-id="${id}">${icon('edit')} Editar</button>${ok ? `<button class="btn ghost" data-act="undo" data-id="${id}">${icon('x')} Desmarcar</button>` : `<button class="btn ghost" data-act="skip" data-id="${id}">${icon('x')} Quitar de hoy</button>`}</div></div>`);
}

function form(id) {
  const now = new Date(), st = Math.min(23 * 60, Math.ceil((now.getHours() * 60 + now.getMinutes()) / 30) * 30), t = (m) => `${String(Math.floor(m / 60)).padStart(2, '0')}:${String(m % 60).padStart(2, '0')}`;
  const base = ui.tab === 'cal' && ui.day > today() ? ui.day : today();
  const a = id ? structuredClone(s.activities[id]) : { id: Date.now().toString(36) + Math.random().toString(36).slice(2, 6), name: '', image: 'pic:' + ACT_IDS[0], color: actColor(ACT_IDS[0]), startDate: base, endDate: C.FOREVER, start: t(st), end: t(st + 30), weekdays: [0, 1, 2, 3, 4, 5, 6] };
  const ends = a.endDate !== C.FOREVER, times = structuredClone(a.byDay || {});
  let auto = !id;
  const d = layer(`<form class="sheet-in form" novalidate><div class="bar"><h2>${id ? 'Editar actividad' : 'Nueva actividad'}</h2><button type="button" class="round soft" data-act="close" aria-label="Cerrar">${icon('x')}</button></div>
    <div class="preview"></div>
    <div class="two"><label class="btn ghost file">${icon('camera')} Tomar foto<input type="file" accept="image/*" capture="environment" data-file></label><label class="btn ghost file">${icon('image')} Subir imagen<input type="file" accept="image/*" data-file></label></div>
    <div class="picks" role="group" aria-label="Elige una imagen">${ACT_IDS.map((k) => `<button type="button" data-pic="${k}" class="c-${actColor(k)}" aria-label="${actName(k)}">${actPic(k)}</button>`).join('')}</div>
    <label class="field"><span>Nombre</span><input name="name" maxlength="40" autocomplete="off" enterkeyhint="done" placeholder="Por ejemplo: Lavar dientes" value="${esc(a.name)}"></label>
    <div class="field"><span>Color</span><div class="colors">${Object.entries(COLORS).map(([c, n]) => `<button type="button" data-color="${c}" class="c-${c}" aria-label="${n}">${icon('check')}</button>`).join('')}</div></div>
    <div class="field"><span>Se repite</span><div class="week">${DAYS.map((w) => `<button type="button" data-wd="${w[0]}" aria-label="${w[2]}">${w[1]}</button>`).join('')}</div><small class="wd-hint"></small></div>
    <div class="two" data-base><label class="field"><span>Empieza</span><input type="time" name="start" value="${a.start}"></label><label class="field"><span>Termina</span><input type="time" name="end" value="${a.end}"></label></div>
    <label class="opt" data-vary-row><input type="checkbox" name="vary" ${a.byDay ? 'checked' : ''}><span><b>Horario distinto cada día</b><small>Por ejemplo, lunes a las 4 y sábado a las 10</small></span></label>
    <div class="by-day" hidden></div>
    <label class="opt"><input type="checkbox" name="dated" ${ends ? 'checked' : ''}><span><b>Usar fechas de inicio y fin</b><small>Si no, se repite sin fecha límite</small></span></label>
    <div class="two" data-dates><label class="field"><span>Fecha de inicio</span><input type="date" name="startDate" value="${a.startDate}"></label><label class="field"><span>Fecha de fin</span><input type="date" name="endDate" value="${ends ? a.endDate : C.addDays(a.startDate > base ? a.startDate : base, 30)}"></label></div>
    <p class="error" role="alert"></p><button class="btn">${id ? 'Guardar cambios' : 'Crear actividad'}</button>${id ? `<button type="button" class="btn text-danger" data-del>${icon('trash')} Eliminar actividad</button>` : ''}</form>`, 'sheet tall');
  const f = $('form', d), err = $('.error', d);
  const paint = () => {
    $('.preview', d).className = `preview c-${a.color}`; $('.preview', d).innerHTML = imgOf(a);
    d.querySelectorAll('[data-pic]').forEach((b) => b.setAttribute('aria-pressed', a.image === 'pic:' + b.dataset.pic));
    d.querySelectorAll('[data-color]').forEach((b) => b.setAttribute('aria-pressed', a.color === b.dataset.color));
    d.querySelectorAll('[data-wd]').forEach((b) => b.setAttribute('aria-pressed', a.weekdays.includes(+b.dataset.wd)));
    const dated = f.dated.checked, days = DAYS.filter((w) => a.weekdays.includes(w[0])), vary = f.vary.checked && days.length > 0;
    $('.wd-hint', d).textContent = !days.length ? 'Sin repetir: asígnala tú desde el calendario.' : (days.length === 7 ? 'Todos los días' : 'Solo los días marcados') + (dated ? ', entre las fechas que elijas.' : '.');
    $('[data-dates]', d).hidden = !dated; $('[data-vary-row]', d).hidden = !days.length; $('[data-base]', d).hidden = vary;
    const box = $('.by-day', d); box.hidden = !vary;
    box.innerHTML = vary ? days.map(([w, , n]) => { const x = (times[w] ||= [f.start.value, f.end.value]); return `<div><b>${n.slice(0, 3)}</b><input type="time" data-t="${w}" data-i="0" aria-label="${n}, empieza" value="${x[0]}"><input type="time" data-t="${w}" data-i="1" aria-label="${n}, termina" value="${x[1]}"></div>`; }).join('') : '';
  };
  f.dated.onchange = f.vary.onchange = () => { play('tap'); paint(); };
  $('.by-day', d).onchange = (e) => {
    const { t: w, i } = e.target.dataset, x = times[w]; x[i] = e.target.value;
    if (i === '0' && x[0] && C.mins(x[1] || '00:00') <= C.mins(x[0])) { x[1] = t(Math.min(1439, C.mins(x[0]) + 30)); e.target.nextElementSibling.value = x[1]; }
  };
  f.name.oninput = () => { auto = !f.name.value; };
  f.start.onchange = () => { if (f.start.value && C.mins(f.end.value || '00:00') <= C.mins(f.start.value)) f.end.value = t(Math.min(1439, C.mins(f.start.value) + 30)); };
  f.startDate.onchange = () => { if (f.startDate.value && f.endDate.value < f.startDate.value) f.endDate.value = C.addDays(f.startDate.value, 30); };
  d.querySelectorAll('[data-file]').forEach((i) => (i.onchange = async () => { const file = i.files[0]; i.value = ''; if (!file) return; err.textContent = ''; try { const r = await crop(file); if (r) { a.image = r; paint(); play('start'); } } catch (e) { err.textContent = e.message; } }));
  d.addEventListener('click', async (e) => {
    const b = e.target.closest('button'); if (!b) return;
    if (b.dataset.pic) { a.image = 'pic:' + b.dataset.pic; a.color = actColor(b.dataset.pic); if (auto) f.name.value = actName(b.dataset.pic); play('tap'); paint(); }
    if (b.dataset.color) { a.color = b.dataset.color; play('tap'); paint(); }
    if (b.dataset.wd) { const w = +b.dataset.wd; a.weekdays = a.weekdays.includes(w) ? a.weekdays.filter((x) => x !== w) : [...a.weekdays, w]; play('tap'); paint(); }
    if ('del' in b.dataset && await ask('¿Eliminar actividad?', `"${a.name}" ya no aparecerá en ningún día. Tus puntos y tu historial se quedan.`, 'Eliminar')) { shut(d); commit(() => { s.activities[id].archived = true; }); toast('Actividad eliminada.', 'calma'); }
  });
  f.onsubmit = (e) => {
    e.preventDefault();
    const old = id && s.activities[id], dated = f.dated.checked, days = DAYS.filter((w) => a.weekdays.includes(w[0])), vary = f.vary.checked && days.length > 0;
    [a.start, a.end] = vary ? times[days[0][0]] : [f.start.value, f.end.value];
    // Sin fechas: empieza hoy (o cuando ya había empezado) y no termina.
    [a.startDate, a.endDate] = dated ? [f.startDate.value, f.endDate.value] : [a.startDate && a.startDate < today() ? a.startDate : today(), C.FOREVER];
    delete a.byDay;
    const own = vary ? days.filter(([w]) => times[w].join() !== [a.start, a.end].join()).map(([w]) => [w, times[w]]) : [];
    if (own.length) a.byDay = Object.fromEntries(own);
    a.name = f.name.value.trim();
    const wrong = vary && days.find(([w]) => !times[w][0] || !times[w][1] || times[w][1] <= times[w][0]);
    const bad = !a.name ? ['Escribe el nombre de la actividad.', f.name] : dated && (!a.startDate || !a.endDate) ? ['Elige las dos fechas.', f.startDate] : a.endDate < a.startDate ? ['La fecha de fin debe ser después del inicio.', f.endDate] : wrong ? [`${wrong[2]}: revisa las horas. Debe terminar después de empezar.`, $(`[data-t="${wrong[0]}"]`, d)] : !a.start || !a.end ? ['Elige las dos horas.', f.start] : a.end <= a.start ? ['La hora en que termina debe ser después de la que empieza.', f.end] : null;
    if (bad) { err.textContent = bad[0]; bad[1].focus(); play('no'); return; }
    shut(d); play('start'); ui.greet = null;
    const moved = old && JSON.stringify([old.start, old.end, old.byDay]) !== JSON.stringify([a.start, a.end, a.byDay]);
    commit(() => { s.activities[a.id] = a; if (moved) C.clearTimes(s, a.id, today()); });
    toast(id ? 'Cambios guardados.' : `Listo: ${a.name} ya está en tu calendario.`);
  };
  if (auto) f.name.value = actName(ACT_IDS[0]);
  paint();
}

/** Hora exacta de una actividad en el día elegido del calendario. */
function hourSheet(id) {
  const day = ui.day, a = on(id, day), own = !!s.overrides[day]?.at?.[id];
  const d = layer(`<form class="sheet-in form" novalidate><div class="bar"><div><h2>${esc(a.name)}</h2><p class="muted">${longDate(day)}</p></div><button type="button" class="round soft" data-act="close" aria-label="Cerrar">${icon('x')}</button></div>
    <div class="two"><label class="field"><span>Empieza</span><input type="time" name="start" value="${a.start}"></label><label class="field"><span>Termina</span><input type="time" name="end" value="${a.end}"></label></div>
    <p class="error" role="alert"></p><button class="btn">Guardar solo para este día</button>${own ? '<button type="button" class="btn ghost" data-normal>Volver a su hora de siempre</button>' : ''}
    <div class="two"><button type="button" class="btn ghost" data-act="edit" data-id="${id}">${icon('edit')} Editar</button><button type="button" class="btn ghost" data-act="unassign" data-id="${id}">${icon('x')} Quitar del día</button></div></form>`);
  const f = $('form', d), len = C.mins(a.end) - C.mins(a.start);
  f.start.onchange = () => { if (f.start.value) f.end.value = C.toHM(Math.min(1439, C.mins(f.start.value) + len)); };
  const keep = (x) => { shut(d); play('start'); ui.greet = null; commit(() => C.setTimes(s, day, { [id]: x })); };
  f.onsubmit = (e) => {
    e.preventDefault();
    if (!f.start.value || !f.end.value || f.end.value <= f.start.value) { $('.error', d).textContent = 'Revisa las horas. Debe terminar después de empezar.'; return play('no'); }
    keep([f.start.value, f.end.value]);
  };
  const n = $('[data-normal]', d); if (n) n.onclick = () => { const r = s.activities[id]; keep(r.byDay?.[C.fromKey(day).getDay()] || [r.start, r.end]); };
}

// ---------- Arrastrar en el calendario ----------
function moveTo(id, to) {
  const times = C.reorder(s, ui.day, id, to);
  if (!times) { play('no'); toast('No caben en el día. Prueba con otra hora.', 'piensa'); return render(); }
  if (!Object.keys(times).length) return render();
  play('start'); ui.greet = null; commit(() => C.setTimes(s, ui.day, times));
}
document.addEventListener('pointerdown', (e) => {
  const g = e.target.closest('.grip'); if (!g || drag || !e.isPrimary || e.button) return;
  const li = g.closest('li'), rows = [...li.parentElement.querySelectorAll('[data-item]')], from = rows.indexOf(li);
  const boxes = rows.map((x) => { const b = x.getBoundingClientRect(); return { mid: b.top + b.height / 2 + scrollY, h: b.height }; });
  g.setPointerCapture(e.pointerId);
  const me = drag = { to: from, moved: false }, y0 = e.clientY + scrollY; let y = e.clientY, raf;
  const paint = () => {
    const dy = y + scrollY - y0, mid = boxes[from].mid + dy;
    li.style.transform = `translateY(${dy}px)`;
    const to = boxes.filter((b, i) => i !== from && (i < from ? b.mid < mid : b.mid <= mid)).length;
    if (to === me.to) return;
    me.to = to; play('tap'); navigator.vibrate?.(12);
    const times = C.reorder(s, ui.day, li.dataset.item, to) || {};
    rows.forEach((x, i) => {
      if (x !== li) x.style.transform = i > from && i <= to ? `translateY(${-boxes[from].h}px)` : i < from && i >= to ? `translateY(${boxes[from].h}px)` : '';
      const [a, b] = times[x.dataset.item] || C.timeOf(s, ui.day, x.dataset.item);
      $('time', x).innerHTML = clockTag(a); $('[data-end]', x).textContent = C.fmt(b);
    });
  };
  // Cerca de los bordes, la pantalla avanza sola.
  const loop = () => { const v = y < 110 ? (y - 110) / 8 : y > innerHeight - 150 ? (y - innerHeight + 150) / 8 : 0; if (me.moved && v) { scrollBy(0, Math.max(-14, Math.min(14, v))); paint(); } raf = requestAnimationFrame(loop); };
  raf = requestAnimationFrame(loop);
  const move = (ev) => { if (ev.pointerId !== e.pointerId) return; y = ev.clientY; if (!me.moved && Math.abs(y + scrollY - y0) < 5) return; if (!me.moved) { me.moved = true; li.classList.add('dragging'); li.parentElement.classList.add('sorting'); } paint(); };
  const end = (ev) => {
    if (ev.pointerId !== e.pointerId) return;
    cancelAnimationFrame(raf); g.removeEventListener('pointermove', move); g.removeEventListener('pointerup', end); g.removeEventListener('pointercancel', end);
    drag = null; if (!me.moved) return;
    // El clic que sigue a soltar no debe abrir la hoja de hora.
    const eat = (c) => { c.stopPropagation(); c.preventDefault(); }; addEventListener('click', eat, { capture: true, once: true }); setTimeout(() => removeEventListener('click', eat, true), 60);
    if (ev.type === 'pointercancel') render(); else moveTo(li.dataset.item, me.to);
  };
  g.addEventListener('pointermove', move); g.addEventListener('pointerup', end); g.addEventListener('pointercancel', end);
});
document.addEventListener('keydown', (e) => {
  const g = e.target.closest?.('.grip'), n = { ArrowUp: -1, ArrowDown: 1 }[e.key]; if (!g || !n || drag) return;
  e.preventDefault(); const ids = [...app.querySelectorAll('[data-item]')].map((x) => x.dataset.item), to = ids.indexOf(g.dataset.id) + n;
  if (to >= 0 && to < ids.length) moveTo(g.dataset.id, to);
});

function assignSheet(day) {
  const d = layer('', 'sheet tall');
  const paint = () => {
    const l = Object.values(s.activities).filter((a) => !a.archived).map((a) => on(a.id, day)).sort((a, b) => C.mins(a.start) - C.mins(b.start)), plan = C.planned(s, day), y = $('.sheet-in', d)?.scrollTop;
    d.innerHTML = `<div class="sheet-in"><div class="bar"><div><h2>Asignar actividades</h2><p class="muted">${longDate(day)}</p></div><button class="round soft" data-act="close" aria-label="Cerrar">${icon('x')}</button></div>
      ${l.length ? `<div class="tiles">${l.map((a) => `<button class="tile c-${a.color}" aria-pressed="${plan.includes(a.id)}" data-as="${a.id}" ${C.isDone(s, day, a.id) ? 'disabled' : ''}><span class="tile-pic">${imgOf(a)}</span><b>${esc(a.name)}</b><small>${C.fmt(a.start)}</small><span class="tick">${icon('check')}</span></button>`).join('')}</div>` : '<p class="muted">Primero crea una actividad.</p>'}
      <button class="btn ghost" data-act="new">${icon('plus')} Crear otra</button><button class="btn" data-act="close">Listo</button></div>`;
    if (y) $('.sheet-in', d).scrollTop = y;
  };
  d.addEventListener('click', (e) => { const id = e.target.closest('[data-as]')?.dataset.as; if (!id) return; const on = !C.planned(s, day).includes(id); play(on ? 'tap' : 'off'); C.assign(s, day, id, on); paint(); $(`[data-as="${id}"]`, d).focus(); });
  d.onDone = () => { ui.greet = null; commit(); };
  paint();
}

// ---------- Lumi ----------
function lumiSheet() {
  let g = ui.greet; play('lumi');
  const d = layer('', 'sheet lumi-sheet');
  const paint = () => { d.innerHTML = `<div class="sheet-in center"><div class="talk">${lumi(g.mood, 'hop')}</div><p class="bubble up"><span>${esc(g.text)}</span></p><button class="btn" data-l="tip">Dame un consejo</button><button class="btn sky" data-l="breath">Respira conmigo</button><div class="two"><button class="btn ghost" data-l="say">${icon('sound')} Escuchar</button><button class="btn ghost" data-act="close">Cerrar</button></div></div>`; };
  d.addEventListener('click', (e) => {
    const l = e.target.closest('[data-l]')?.dataset.l;
    if (l === 'tip') { let t; do t = T.tip(); while (t === g.text); g = { mood: ['feliz', 'fiesta', 'piensa'][Math.floor(Math.random() * 3)], text: t }; ui.greet = g; play('lumi'); paint(); }
    if (l === 'say') speak(g.text);
    if (l === 'breath') { shut(d); breathe(); }
  });
  d.onDone = () => { window.speechSynthesis?.cancel(); render(); };
  paint();
}
function breathe() {
  const d = layer(`<div class="full-in party breathe"><button class="round corner" data-act="close" aria-label="Cerrar">${icon('x')}</button><div class="air">${lumi('calma')}</div><h1 aria-live="polite">Inhala</h1><p>Infla la panza como un globo.</p><p class="steps"></p></div>`, 'full bg-sky');
  let i = 0;
  const step = () => {
    if (i === 8) { clearInterval(iv); $('.air', d).classList.remove('in'); $('h1', d).textContent = '¡Muy bien!'; $('.party>p', d).textContent = 'Ya estás listo para seguir.'; play('start'); setTimeout(() => d.open && shut(d), 2200); return; }
    const inn = i % 2 === 0; $('.air', d).classList.toggle('in', inn); $('h1', d).textContent = inn ? 'Inhala' : 'Exhala'; $('.party>p', d).textContent = inn ? 'Infla la panza como un globo.' : 'Suelta el aire despacito.'; $('.steps', d).textContent = `${Math.floor(i / 2) + 1} de 4`; i++;
  };
  setTimeout(step, 60); const iv = setInterval(step, 4000); d.onDone = () => clearInterval(iv);
}

// ---------- Avisos e instalación ----------
async function turnOn() {
  const r = await device.allowNotify();
  s.settings.notify = r === 'ok'; save();
  if (r === 'ok') toast('¡Listo! Te aviso mientras LUMI esté abierta.', 'fiesta');
  if (r === 'install') installHelp('Para recibir avisos en iPhone, primero instala LUMI:');
  if (r === 'denied') toast('El permiso está bloqueado. Actívalo en los ajustes del teléfono.', 'piensa');
  if (r === 'unsupported') toast('Este navegador no permite avisos. Prueba con Chrome o Safari.', 'piensa');
}
function alarmSheet() {
  const again = !!s.settings.cal, ios = device.isIOS;
  const steps = [...(again ? ['Borra el calendario LUMI anterior, para no repetir alarmas.'] : []), 'Toca el botón de abajo.', ios ? 'Abre el archivo con Calendario y elige "Agregar todos".' : 'Abre el archivo LUMI con tu app de calendario.', 'Guárdalo en un calendario nuevo llamado LUMI.'];
  const d = layer(`<div class="sheet-in center"><div class="mini-lumi">${lumi('feliz')}</div><h2>${again ? 'Alarmas del calendario' : 'Activa tus alarmas'}</h2><p class="muted">Tu calendario te avisará al empezar el día y en cada actividad, aunque LUMI esté cerrada. Hazlo con ayuda de un adulto.</p><ol class="how">${steps.map((x) => `<li>${x}</li>`).join('')}</ol><button class="btn" data-send>${icon('bell')} Pasar a mi calendario</button><button class="btn ghost" data-act="close">Ahora no</button></div>`);
  $('[data-send]', d).onclick = async () => {
    const r = await device.sendFile(C.buildICS(s), 'LUMI.ics', 'text/calendar');
    if (r === 'cancelled') return;
    s.settings.cal = true; save(); shut(d); render();
    toast(r === 'saved' ? 'Descargué el archivo LUMI. Ábrelo para agregar las alarmas.' : '¡Listo! Revisa que estén en tu calendario.', 'fiesta');
  };
}
// ---------- Copia de seguridad ----------
const restoreButton = (text) => `<label class="btn ghost file">${icon('up')} ${text}<input type="file" accept=".json,application/json" data-ch="restore"></label>`;
async function backup() {
  const r = await device.sendFile(C.buildBackup(s), `LUMI-copia-${today()}.json`, 'application/json');
  if (r === 'cancelled') return;
  s.settings.backup = today(); save(); render(); play('start');
  toast(r === 'saved' ? 'Descargué tu copia. Guárdala en un lugar seguro.' : '¡Copia lista! Guárdala en un lugar seguro.', 'fiesta');
}
async function restore(file) {
  let c;
  try { if (file.size > 80e6) throw new Error('Ese archivo es demasiado grande.'); c = C.readBackup(await file.text()); }
  catch (e) { play('no'); return toast(e.message, 'piensa'); }
  const t = C.totals(c.state), n = Object.values(c.state.activities).filter((a) => !a.archived).length;
  const what = `Copia de ${c.state.profile.name}${c.saved ? `, del ${longDate(c.saved).toLowerCase()}` : ''}: ${plural(n, 'actividad', 'actividades')}, ${plural(t.wallet, 'punto')} y ${plural(t.prizes, 'premio')}.`;
  if (!await ask('¿Recuperar esta copia?', s.profile ? `${what} Reemplazará todo lo que hay ahora en este teléfono.` : what, 'Recuperar')) return;
  // Los permisos y las alarmas pertenecen a este teléfono, no a la copia.
  Object.assign(c.state.settings, { notify: s.settings.notify, cal: s.settings.cal, backup: c.saved && c.saved <= today() ? c.saved : null });
  s = c.state; setSound(s.settings.sound); queue = [];
  Object.assign(ui, { tab: 'hoy', day: today(), month: today().slice(0, 7), week: 0, bar: null, greet: null }); shownTab = null;
  commit(null, 1500); play('fanfare'); confetti(0.5, 0.3, 100); toast('¡Todo está de vuelta!', 'fiesta');
}
function installHelp(lead = 'Así tendrás LUMI como cualquier otra app:') {
  layer(`<div class="sheet-in center"><div class="mini-lumi">${lumi('feliz')}</div><h2>Instala LUMI</h2><p class="muted">${lead}</p><ol class="how">${(device.isIOS ? ['Abre esta página en Safari.', 'Toca el botón Compartir.', 'Elige "Agregar a inicio".', 'Abre LUMI desde el ícono y activa los avisos.'] : ['Abre el menú del navegador.', 'Elige "Instalar app" o "Agregar a pantalla de inicio".', 'Abre LUMI desde el ícono.']).map((x) => `<li>${x}</li>`).join('')}</ol><button class="btn" data-act="close">Entendido</button></div>`);
}
addEventListener('beforeinstallprompt', (e) => { e.preventDefault(); ui.install = e; });

function profileSheet() {
  const p = { ...s.profile };
  const d = layer(`<form class="sheet-in form"><div class="bar"><h2>Mi perfil</h2><button type="button" class="round soft" data-act="close" aria-label="Cerrar">${icon('x')}</button></div>${whoFields(p)}<p class="error" role="alert"></p><button class="btn">Guardar</button></form>`, 'sheet tall');
  wireWho(d, p);
  $('form', d).onsubmit = (e) => { e.preventDefault(); p.name = $('[name=name]', d).value.trim(); if (!p.name) { $('.error', d).textContent = 'Escribe tu nombre.'; return; } shut(d); commit(() => { s.profile = p; }); };
}
const whoFields = (p) => `<label class="field"><span>¿Cómo te llamas?</span><input name="name" maxlength="20" autocomplete="off" enterkeyhint="done" value="${esc(p.name)}" placeholder="Tu nombre"></label><div class="field"><span>Elige tu personaje</span><div class="faces">${Array.from({ length: AVATARS }, (_, i) => `<button type="button" data-av="${i}" aria-label="Personaje ${i + 1}">${avatar(i)}</button>`).join('')}</div></div><label class="btn ghost file">${icon('camera')} Usar una foto<input type="file" accept="image/*"></label>`;
function wireWho(root, p) {
  const paint = () => { root.querySelectorAll('[data-av]').forEach((b) => b.setAttribute('aria-pressed', !p.photo && p.avatar === +b.dataset.av)); const l = $('.file', root); l.classList.toggle('has', !!p.photo); l.querySelector('img')?.remove(); if (p.photo) l.insertAdjacentHTML('afterbegin', `<img src="${p.photo}" alt="Tu foto">`); };
  root.querySelectorAll('[data-av]').forEach((b) => (b.onclick = () => { p.avatar = +b.dataset.av; p.photo = null; play('tap'); paint(); }));
  const i = $('input[type=file]', root); i.onchange = async () => { const f = i.files[0]; i.value = ''; if (!f) return; try { const r = await crop(f); if (r) { p.photo = r; paint(); } } catch (e) { $('.error', root).textContent = e.message; } };
  paint();
}

// ---------- Bienvenida ----------
const START = [['despertar', '07:00', '07:15', 0], ['desayuno', '07:15', '07:40', 1], ['dientes', '07:40', '07:50', 1], ['escuela', '08:00', '13:00', 0, 1], ['comer', '14:00', '14:40', 0], ['tarea', '16:00', '16:40', 1, 1], ['jugar', '17:00', '18:00', 1], ['ordenar', '18:30', '18:45', 1], ['bano', '19:00', '19:20', 0], ['leer', '20:00', '20:15', 0], ['dormir', '20:30', '20:45', 1]];
function welcome(step = 0, p = { name: '', avatar: 0, photo: null }, picks = new Set(START.filter((x) => x[3]).map((x) => x[0]))) {
  const go = (n) => { play('start'); welcome(n, p, picks); };
  const bg = ['violet', 'pink', 'yellow', 'sky'][step];
  const dots = `<div class="steps-dots" role="img" aria-label="Paso ${step + 1} de 4">${[0, 1, 2, 3].map((i) => `<i class="${i === step ? 'on' : ''}"></i>`).join('')}</div>`;
  app.innerHTML = `<div class="wel bg-${bg}"><div class="wel-art s${step}"><div class="burst"></div>${lumi(['fiesta', 'feliz', 'piensa', 'feliz'][step])}${step === 0 ? ['dientes', 'escuela', 'jugar', 'leer'].map((k, i) => `<span class="float f${i} c-${actColor(k)}">${actPic(k)}</span>`).join('') : ''}</div><form class="wel-card">${dots}${[
    '<h1 class="logo">LUMI</h1><p class="lead">Hola, soy Lumi, tu luciérnaga. Te acompaño a cumplir tu día, un pasito a la vez.</p><button class="btn">Empezar</button>' + restoreButton('Ya tengo una copia'),
    `<h1>Cuéntame de ti</h1>${whoFields(p)}<p class="error" role="alert"></p><button class="btn">Seguir</button>`,
    `<h1>¿Qué haces cada día?</h1><p class="muted">Elige con ayuda de un adulto. Después puedes cambiar horarios y fotos.</p><div class="tiles">${START.map(([k, a]) => `<button type="button" class="tile c-${actColor(k)}" data-pick="${k}" aria-pressed="${picks.has(k)}"><span class="tile-pic">${actPic(k)}</span><b>${actName(k)}</b><small>${C.fmt(a)}</small><span class="tick">${icon('check')}</span></button>`).join('')}</div><button class="btn">Seguir</button>`,
    '<h1>¿Te aviso a tiempo?</h1><p class="lead">Paso tus actividades al calendario del teléfono. Así suena una alarma en cada una, aunque LUMI esté cerrada.</p><button class="btn">Sí, avísame</button><button type="button" class="btn ghost" data-later>Ahora no</button>',
  ][step]}</form></div>`;
  $('meta[name=theme-color]').content = { violet: '#6A35FF', pink: '#FF5C93', yellow: '#FFD91A', sky: '#38BDFB' }[bg]; scrollTo(0, 0);
  const f = $('form', app);
  if (step === 1) wireWho(f, p);
  f.querySelectorAll('[data-pick]').forEach((b) => (b.onclick = () => { const k = b.dataset.pick; picks.has(k) ? picks.delete(k) : picks.add(k); play(picks.has(k) ? 'tap' : 'off'); b.setAttribute('aria-pressed', picks.has(k)); }));
  const end = (notify) => {
    s.profile = p;
    for (const [k, start, fin, , school] of START) if (picks.has(k)) { const id = 'ini-' + k; s.activities[id] = { id, name: actName(k), image: 'pic:' + k, color: actColor(k), startDate: today(), endDate: C.FOREVER, start, end: fin, weekdays: school ? [1, 2, 3, 4, 5] : [0, 1, 2, 3, 4, 5, 6] }; }
    navigator.storage?.persist?.(); commit(); confetti(0.5, 0.3, 100); play('fanfare');
    if (notify && picks.size) setTimeout(alarmSheet, 900);
  };
  f.onsubmit = (e) => {
    e.preventDefault();
    if (step === 1) { p.name = $('[name=name]', f).value.trim(); if (!p.name) { $('.error', f).textContent = 'Escribe tu nombre para seguir.'; $('[name=name]', f).focus(); return play('no'); } }
    if (step === 3) end(true); else go(step + 1);
  };
  const later = $('[data-later]', f); if (later) later.onclick = () => end(false);
}

// ---------- Acciones ----------
const bounce = (el) => el.animate([{ scale: 1 }, { scale: 1.18, rotate: '-6deg' }, { scale: 0.96, rotate: '4deg' }, { scale: 1 }], 420);
const act = {
  close: () => shut(),
  tab: (b) => { ui.tab = b.dataset.tab; ui.greet = null; play('tap'); render(); },
  lumi: lumiSheet, chests: () => chestRoom(),
  new: () => { play('tap'); form(); }, edit: (b) => { const d = top(); if (d) shut(d); form(b.dataset.id); }, detail: (b) => { play('tap'); detail(b.dataset.id); },
  done: (b) => { const d = top(), r = d ? null : b; if (d) shut(d); setTimeout(() => finish(b.dataset.id, r), d ? 200 : 0); },
  undo: async (b) => { const id = b.dataset.id, d = top(); if (!C.canUndo(s, id)) { play('no'); return toast('Ya usaste esos puntos, así que esta se queda como lograda.', 'piensa'); } if (await ask('¿Desmarcar actividad?', 'Volverá a tu lista y se restarán sus puntos.', 'Desmarcar', 'Dejarla como está')) { if (d) shut(d); play('off'); ui.greet = null; commit(() => C.undo(s, id)); } },
  focus: (b) => { const d = top(); if (d) shut(d); const a = on(b.dataset.id); C.startFocus(s, a.id, Math.min(25, C.mins(a.end) - C.mins(a.start))); play('start'); save(); focusRoom(); },
  skip: (b) => { shut(); ui.greet = null; commit(() => C.assign(s, today(), b.dataset.id, false)); toast('La quité solo de hoy.', 'calma'); },
  unassign: (b) => { shut(); play('off'); ui.greet = null; commit(() => C.assign(s, ui.day, b.dataset.id, false)); toast('La quité solo de este día.', 'calma'); },
  hour: (b) => { play('tap'); hourSheet(b.dataset.id); }, grip: (b) => { play('tap'); hourSheet(b.dataset.id); },
  logros: (b) => { ui.logros = b.dataset.k; play('tap'); render(); },
  badge: (b) => { const a = C.ACHIEVEMENTS.find((x) => x.id === b.dataset.id); play(s.achievements[a.id] ? a.icon : 'locked'); bounce($('.hex', b)); },
  sing: (b) => { play(b.dataset.id); bounce(b); },
  assign: (b) => { play('tap'); assignSheet(b.dataset.day); },
  day: (b) => { ui.day = b.dataset.k; play('tap'); render(); }, calTab: (b) => { ui.calTab = b.dataset.k; play('tap'); render(); },
  month: (b) => { const [y, m] = ui.month.split('-').map(Number); ui.month = C.key(new Date(y, m - 1 + +b.dataset.n, 1)).slice(0, 7); play('tap'); render(); },
  week: (b) => { ui.week += +b.dataset.n; ui.bar = null; play('tap'); render(); }, bar: (b) => { ui.bar = b.dataset.k; play('tap'); render(); },
  perfilTab: (b) => { ui.perfil = b.dataset.k; play('tap'); render(); }, profile: profileSheet, library: () => { ui.tab = 'cal'; ui.calTab = 'lista'; render(); },
  prize: (b) => { const p = C.PRIZES.find((x) => x.id === b.dataset.id); play(p.id); layer(`<div class="sheet-in center"><button class="prize-big" data-act="sing" data-id="${p.id}" aria-label="Escuchar a ${p.name}">${prizePic(p.id)}</button><h2>${p.name}</h2><p class="muted">Del cofre ${C.CHESTS[p.tier].name}. Tienes ${s.shelf[p.id]}.</p><button class="btn" autofocus data-act="close">Cerrar</button></div>`); },
  install: async () => { if (ui.install) { ui.install.prompt(); await ui.install.userChoice; ui.install = null; } else installHelp(); },
backup, alarms: () => { play('tap'); alarmSheet(); },
};
document.addEventListener('click', (e) => { const b = e.target.closest('[data-act]'); if (b && !b.disabled) act[b.dataset.act](b); });
document.addEventListener('change', async (e) => {
  const k = e.target.dataset?.ch; if (!k) return;
  if (k === 'restore') { const f = e.target.files[0]; e.target.value = ''; if (f) restore(f); }
  if (k === 'sound') { s.settings.sound = e.target.checked; setSound(s.settings.sound); play('tap'); save(); }
  if (k === 'morning' && e.target.value) { s.settings.morning = e.target.value; save(); render(); }
  if (k === 'notify') { if (e.target.checked) await turnOn(); else { s.settings.notify = false; save(); } render(); }
});

// Botón atrás de Android: primero cierra capas, luego vuelve a "Hoy".
history.pushState(1, ''); addEventListener('popstate', () => { const d = top(); if (d) shut(d); else if (s?.profile && ui.tab !== 'hoy') { ui.tab = 'hoy'; render(); } else return history.back(); history.pushState(1, ''); });

function openUrl(url) {
  const id = new URL(url, location.href).searchParams.get('act');
  if (!s.profile || !id || !C.planned(s, today()).includes(id) || top()) return;
  ui.tab = 'hoy'; render(); detail(id);
}

let lastMin = '', seen = 0;
function clock() {
  if (!s.profile) return;
  const now = new Date(), min = C.key(now) + C.hm(now);
  if (min === lastMin) return;
  const first = !lastMin, newDay = lastMin && lastMin.slice(0, 10) !== C.key(now); lastMin = min;
  if (newDay) { ui.day = today(); ui.month = ui.day.slice(0, 7); }
  const ev = C.evaluate(s, now); ui.greet = newDay || ev.length ? null : ui.greet;
  if (ev.length || newDay) save();
  render(); if (ev.length) celebrate(ev);
  // Si el teléfono pausó la app, avisa de lo que empezó hace 10 minutos o menos.
  const m = C.mins(C.hm(now)), since = first || newDay ? m - 1 : Math.max(seen, m - 10); seen = m;
  if (first) return;
  const a = C.planned(s, today()).map((id) => on(id)).findLast((x) => C.mins(x.start) > since && C.mins(x.start) <= m && !C.isDone(s, today(), x.id));
  if (a && !s.focus) {
    ui.greet = null; render(); play('time');
    if (document.hidden && s.settings.notify) device.notify(`Es hora de: ${a.name}`, `De ${C.fmt(a.start)} a ${C.fmt(a.end)}. ¡Tú puedes!`, a.id, `./?act=${a.id}`);
    else toast(`¡Es hora de: ${a.name}!`);
  }
}

(async () => {
  s = (await db.load().catch(() => null)) || C.newState();
  setSound(s.settings.sound);
  if ('serviceWorker' in navigator) {
    navigator.serviceWorker.register('sw.js').catch(console.warn);
    navigator.serviceWorker.addEventListener('message', (e) => e.data?.type === 'open' && openUrl(e.data.url));
  }
  if (!s.profile) welcome();
  else {
    if (s.focus && (s.focus.date !== today() || !s.activities[s.focus.id] || C.isDone(s, today(), s.focus.id))) C.endFocus(s);
    clock();
    if (s.focus) focusRoom(); else openUrl(location.href);
    if (location.search) history.replaceState(1, '', location.pathname);
    if (s.settings.notify && globalThis.Notification?.permission !== 'granted') { s.settings.notify = false; save(); }
  }
  setInterval(clock, 5000);
  document.addEventListener('visibilitychange', () => { if (!document.hidden) clock(); });
})();
