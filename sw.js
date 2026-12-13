const EVEA_SW_CACHE = 'evea-pwa-shell-v11.1.0.3';
const SHELL_ASSETS = [
  './',
  './index.html',
  './css/styles.css',
  './js/app.js',
  './favicon_io/site.webmanifest',
  './favicon_io/favicon.ico',
  './favicon_io/favicon-16x16.png',
  './favicon_io/favicon-32x32.png',
  './favicon_io/apple-touch-icon.png',
  './favicon_io/android-chrome-192x192.png',
  './favicon_io/android-chrome-512x512.png'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(EVEA_SW_CACHE)
      .then((cache) => cache.addAll(SHELL_ASSETS).catch(() => {}))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(
        keys.filter((k) => k !== EVEA_SW_CACHE).map((k) => caches.delete(k))
      ))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (!req || req.method !== 'GET') return;

  const url = new URL(req.url);
  const sameOrigin = url.origin === self.location.origin;

  // Nunca interceptar llamadas externas (Google Sheets, CSV/GVIZ, fuentes, CDNs, etc.)
  if (!sameOrigin) return;

  // Network-first para que siempre se tomen los últimos cambios de código/datos
  event.respondWith(
    fetch(req)
      .then((networkRes) => {
        if (networkRes && networkRes.status === 200 && networkRes.type === 'basic') {
          const copy = networkRes.clone();
          caches.open(EVEA_SW_CACHE).then((cache) => cache.put(req, copy)).catch(() => {});
        }
        return networkRes;
      })
      .catch(() => caches.match(req).then((cached) => cached || caches.match('./index.html')))
  );
});
