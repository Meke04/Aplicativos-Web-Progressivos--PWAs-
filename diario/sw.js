const CACHE_NAME = 'diario-de-bordo-cache-v1';
const URLS_CACHE = [
  './',
  './index.html',
  './style.css',
  './manifest.json',
  './icons/icon-192x192.png',
  './icons/icon-512x512.png',
  './app.js',
  "./screenshots/screenshot1.png",
  "./screenshots/screenshot2.png",
];

self.addEventListener('install', (event) => {
    console.log('Service Worker foi instalado');
    event.waitUntil(
        caches.open(CACHE_NAME).then((cache) => cache.addAll(URLS_CACHE))
    );
});

self.addEventListener('activate', (event) => {
    console.log('Service Worker foi ativado');
    event.waitUntil(
        caches.keys().then((keys) => {
            return Promise.all(
                keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k))
            );
        })
    );
});

self.addEventListener('fetch', (event) => {
    event.respondWith(
        caches.match(event.request).then((response) => response || fetch(event.request))
    );
});
