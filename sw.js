// Rede primeiro, para sempre abrir a versão nova; sem internet, usa a última cópia guardada.
const C = 'airband', FILES = ['./', 'manifest.webmanifest', 'icon-192.png', 'icon-512.png'];
self.addEventListener('install', e => { self.skipWaiting(); e.waitUntil(caches.open(C).then(c => c.addAll(FILES))); });
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith((async () => {
    const c = await caches.open(C), key = e.request.mode === 'navigate' ? './' : e.request;
    try { const r = await fetch(e.request.url, { cache: 'no-cache' }); if (r.ok) c.put(key, r.clone()); return r; }
    catch (x) { const r = await c.match(key); if (r) return r; throw x; }
  })());
});
