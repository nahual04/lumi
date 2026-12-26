const open = () => new Promise((ok, no) => { const r = indexedDB.open('lumi', 1); r.onupgradeneeded = () => r.result.createObjectStore('kv'); r.onsuccess = () => ok(r.result); r.onerror = () => no(r.error); });
let db;
const run = async (mode, fn) => { db ||= open(); const d = await db; return new Promise((ok, no) => { const t = d.transaction('kv', mode); const r = fn(t.objectStore('kv')); t.oncomplete = () => ok(r.result); t.onerror = t.onabort = () => no(t.error); }); };
export const load = () => run('readonly', (s) => s.get('state'));
export const store = (v) => run('readwrite', (s) => s.put(v, 'state'));
