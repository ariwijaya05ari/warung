// Menyimpan tampilan aplikasi di HP supaya terbuka seketika, juga tanpa sinyal.
// Data warung tidak disimpan di sini; permintaan ke Google selalu lewat internet.
const VERSI = 'warung-c00c96f39b';
const ISI = ['./', './index.html', './css/style.css', './js/app.js', './js/config.js', './font/jakarta.woff2', './manifest.json', './img/ikon-192.png', './img/ikon-512.png'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(VERSI).then(c => c.addAll(ISI.map(u => new Request(u, { cache: 'reload' })))).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(k => Promise.all(k.filter(n => n.startsWith('warung-') && n !== VERSI).map(n => caches.delete(n)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url);
  if (e.request.method !== 'GET' || u.origin !== location.origin) return;
  // config.js: utamakan internet, supaya alamat server yang diganti langsung terbaca
  if (u.pathname.endsWith('/js/config.js')) {
    e.respondWith(fetch(e.request, { cache: 'no-cache' }).then(r => { const s = r.clone(); if (r.ok) caches.open(VERSI).then(c => c.put(e.request, s)); return r; }).catch(() => caches.match(e.request)));
    return;
  }
  e.respondWith(caches.open(VERSI).then(c => c.match(e.request, { ignoreSearch: true })).then(r => r || fetch(e.request)));
});
