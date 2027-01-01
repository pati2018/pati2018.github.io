// Mischpult: als App installierbar + offline. Seite/Skripte: erst Netz, sonst Speicher.
// Klänge (mp3): erst Speicher, sonst Netz (werden beim ersten Anhören gespeichert).
const VERSION = 'mischpult-2';
const START = ['./', 'index.html', 'kern.js', 'lamejs-1.2.7.js', 'manifest.webmanifest', 'icon-192.png', '../tracks.js?v=10', '/fonts/fonts.css'];
self.addEventListener('install', e => { e.waitUntil(caches.open(VERSION).then(c => c.addAll(START)).catch(() => {})); self.skipWaiting(); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(k => Promise.all(k.filter(n => n.startsWith('mischpult-') && n !== VERSION).map(n => caches.delete(n)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', e => {
  const r = e.request; if (r.method !== 'GET' || r.headers.has('range')) return;
  const u = new URL(r.url); if (u.origin !== location.origin) return;
  if (/\.(mp3|woff2?)$/i.test(u.pathname)) {
    e.respondWith(caches.match(r).then(m => m || fetch(r).then(a => { if (a.ok) { const k = a.clone(); caches.open(VERSION).then(c => c.put(r, k)); } return a; })));
  } else {
    e.respondWith(fetch(r).then(a => { if (a.ok) { const k = a.clone(); caches.open(VERSION).then(c => c.put(r, k)); } return a; }).catch(() => caches.match(r, { ignoreSearch: false }).then(m => m || caches.match('index.html'))));
  }
});
