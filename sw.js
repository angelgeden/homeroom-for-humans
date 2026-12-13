// Homeroom for Humans — offline support.
// Bump VERSION whenever you upload a new index.html so phones pick up the update.
// This app shares a web address with My Pocket Safety Plan, so it only ever
// clears its own caches (names starting with "homeroom-").
const VERSION = 'homeroom-v58';
const FILES = ['./', './index.html', './manifest.webmanifest', './icons/locker-dark-192.png', './icons/locker-dark-512.png', './icons/locker-dark-maskable-512.png', './icons/locker-dark-touch-icon.png', './images/tea.webp', './images/teacher.webp', './images/meditate.webp', './images/garden.webp', './images/make.webp', './images/recess.webp', './images/yoga-start.webp', './images/yoga-1aa.webp', './images/yoga-2aa.webp', './images/yoga-2a.webp', './images/yoga-3aa.webp', './images/yoga-3ab.webp', './images/yoga-3ac.webp', './images/yoga-4a.webp', './images/yoga-4b.webp', './images/yoga-5a.webp', './images/yoga-5b.webp', './images/yoga-5d.webp', './images/yoga-6b.webp', './images/yoga-7aa.webp', './images/yoga-7ab.webp', './images/yoga-7ac.webp', './images/yoga-7tl.webp', './images/yoga-7tr.webp', './images/yoga-8.webp', './images/yoga-8mudra.webp', './images/yoga-eagle.webp', './images/yoga-eaglechest.webp', './images/yoga-iamthat.webp', './images/yoga-32.webp', './images/yoga-33.webp', './images/yoga-35.webp', './images/yoga-9a.webp', './images/yoga-9b.webp', './images/yoga-9c.webp', './images/yoga-9d.webp', './images/yoga-10a.webp', './images/yoga-11a.webp', './images/yoga-12a.webp', './images/yoga-13ab.webp', './images/yoga-13b.webp', './images/yoga-15.webp', './images/yoga-16.webp', './images/yoga-16a.webp', './images/yoga-16b.webp', './images/yoga-16c.webp', './images/yoga-16d.webp', './images/yoga-17.webp', './images/yoga-18a.webp', './images/yoga-18b.webp', './images/yoga-19.webp', './images/yoga-20a.webp', './images/yoga-20b.webp', './images/yoga-21a.webp', './images/yoga-21b.webp', './images/yoga-21c.webp', './images/yoga-22.webp', './images/yoga-23.webp', './images/yoga-24.webp', './images/yoga-24a.webp', './images/sticker-star.webp', './images/sticker-apple.webp', './images/sticker-pencil.webp', './images/sticker-locker.webp', './images/sticker-aplus.webp', './images/sticker-sprout.webp', './images/sticker-plane.webp', './images/sticker-crayon.webp', './images/sticker-snow.webp', './images/sticker-lotus.webp', './images/sticker-bus.webp', './images/sticker-whistle.webp', './images/sticker-compass.webp', './images/sticker-ribbon.webp', './images/sticker-bell.webp', './images/sticker-key.webp', './images/charm-locker.webp', './images/charm-star.webp', './images/charm-coffee.webp', './images/charm-bunny.webp', './images/charm-monstera.webp', './images/charm-llama.webp', './images/charm-penguin.webp', './images/charm-pelican.webp', './images/charm-dragon.webp', './images/charm-octopus.webp', './images/charm-dahlia.webp'];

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
