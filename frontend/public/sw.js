const CACHE_NAME = 'kenyangin-v1';
const ASSETS = [
  '../src/pages/index.html',
  '../src/styles/style.css',
  '../src/app.js',
  '../src/config.js',
  '../src/services/orderService.js'
];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE_NAME).then(cache => cache.addAll(ASSETS)));
});

self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  e.respondWith(
    caches.match(e.request).then(cached => cached || fetch(e.request))
  );
});