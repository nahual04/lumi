const CACHE = 'lumi-v7';
const SHELL = ['./', 'css/app.css', 'js/app.js', 'js/core.js', 'js/art.js', 'js/hero.js', 'js/sound.js', 'js/device.js', 'js/crop.js', 'js/confetti.js', 'js/db.js', 'js/tips.js', 'manifest.webmanifest', 'fonts/lexend.woff2', 'fonts/bricolage.woff2', 'icons/icon-192.png', 'icons/badge.png'];
const HOME = self.registration.scope;

self.addEventListener('install', (e) => e.waitUntil(caches.open(CACHE).then((c) => c.addAll(SHELL)).then(() => self.skipWaiting())));
self.addEventListener('activate', (e) => e.waitUntil(caches.keys().then((ks) => Promise.all(ks.filter((k) => k.startsWith('lumi-') && k !== CACHE).map((k) => caches.delete(k)))).then(() => self.clients.claim())));

// Red primero (con límite de 3 s) y copia guardada si no hay internet.
self.addEventListener('fetch', (e) => {
  if (e.request.method !== 'GET' || !e.request.url.startsWith(HOME)) return;
  const k = e.request.mode === 'navigate' ? HOME : e.request.url.split('?')[0];
  e.respondWith((async () => {
    const cache = await caches.open(CACHE);
    const net = fetch(e.request).then((r) => { if (r.ok) cache.put(k, r.clone()); return r; });
    const cached = await cache.match(k);
    if (!cached) return net;
    return Promise.race([net.catch(() => cached), new Promise((r) => setTimeout(() => r(cached), 3000))]);
  })());
});

self.addEventListener('notificationclick', (e) => {
  e.notification.close();
  const url = new URL(e.notification.data?.url || './', HOME).href;
  e.waitUntil((async () => {
    const [win] = await self.clients.matchAll({ type: 'window' });
    if (win) { win.postMessage({ type: 'open', url }); return win.focus(); }
    return self.clients.openWindow(url);
  })());
});
