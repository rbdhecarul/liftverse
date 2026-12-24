const CACHE_NAME = 'liftverse-static-v1';
const APP_FILES = [
  'index.html',
  'style.css',
  'theme.css',
  'app.js',
  'privacy.html',
  'manifest.webmanifest',
  'icons/liftverse-180.png',
  'icons/liftverse-192.png',
  'icons/liftverse-512.png'
];

self.addEventListener('install', event => {
  event.waitUntil((async () => {
    const cache = await caches.open(CACHE_NAME);
    const scope = self.registration.scope;
    await cache.addAll(APP_FILES.map(file => new URL(file, scope).href));
    await self.skipWaiting();
  })());
});

self.addEventListener('activate', event => {
  event.waitUntil((async () => {
    const names = await caches.keys();
    await Promise.all(names.filter(name => name.startsWith('liftverse-') && name !== CACHE_NAME).map(name => caches.delete(name)));
    await self.clients.claim();
  })());
});

self.addEventListener('fetch', event => {
  const request = event.request;
  if (request.method !== 'GET') return;
  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return;

  event.respondWith((async () => {
    try {
      const response = await fetch(request);
      if (response.ok) {
        const cache = await caches.open(CACHE_NAME);
        await cache.put(request, response.clone());
      }
      return response;
    } catch {
      const cached = await caches.match(request);
      if (cached) return cached;
      if (request.mode === 'navigate') {
        const fallback = new URL('index.html', self.registration.scope);
        const page = await caches.match(fallback.href);
        if (page) return page;
      }
      return Response.error();
    }
  })());
});
