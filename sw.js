// Homeroom for Humans — offline support.
// Bump VERSION whenever you upload a new index.html so phones pick up the update.
// This app shares a web address with My Pocket Safety Plan, so it only ever
// clears its own caches (names starting with "homeroom-").
const VERSION = 'homeroom-v39';
const FILES = ['./', './index.html', './manifest.webmanifest', './icons/locker-dark-192.png', './icons/locker-dark-512.png', './icons/locker-dark-maskable-512.png', './icons/locker-dark-touch-icon.png', './images/tea.webp', './images/teacher.webp', './images/meditate.webp', './images/garden.webp', './images/make.webp', './images/recess.webp'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(VERSION).then(c => c.addAll(FILES)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k.startsWith('homeroom-') && k !== VERSION).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET' || new URL(req.url).origin !== location.origin) return;
  if (req.mode === 'navigate') {
    e.respondWith(fetch(req).then(res => { const copy = res.clone(); caches.open(VERSION).then(c => c.put('./index.html', copy)); return res; })
      .catch(() => caches.match('./index.html')));
    return;
  }
  e.respondWith(caches.open(VERSION).then(c => c.match(req)).then(hit => hit || fetch(req).then(res => {
    if (res.ok && new URL(req.url).pathname.includes('/fonts/')) { const copy = res.clone(); caches.open(VERSION).then(c => c.put(req, copy)); }
    return res;
  })));
});
