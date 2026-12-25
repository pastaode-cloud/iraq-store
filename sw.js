const CACHE = 'sougna-v3';
const ASSETS = [
  './',
  './سوگنا.html',
  './manifest.json',
  './icon.svg',
  './assets/shirt.jpg',
  './assets/headphones.jpg',
  './assets/perfume.jpg',
  './assets/sneakers.jpg',
  './assets/smartphone.jpg'
];

self.addEventListener('install', event => {
  event.waitUntil(caches.open(CACHE).then(cache => cache.addAll(ASSETS)));
  self.skipWaiting();
});

self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys().then(keys => Promise.all(keys.filter(key => key !== CACHE).map(key => caches.delete(key))))
  );
  self.clients.claim();
});

self.addEventListener('fetch', event => {
  if (event.request.method !== 'GET') return;
  event.respondWith(fetch(event.request).catch(() => caches.match(event.request).then(result => result || caches.match('./سوگنا.html'))));
});
