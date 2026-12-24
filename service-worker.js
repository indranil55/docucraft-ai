// service-worker.js
const CACHE_NAME = 'docucraft-cache-v5';
const ASSETS_TO_CACHE = [
  '/',
  '/index.html',
  '/manifest.json',
  '/a11y_auditor.html'
];

// 1. Safe install
self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then(async (cache) => {
      for (const asset of ASSETS_TO_CACHE) {
        try {
          await cache.add(asset);
        } catch (err) {
          console.warn('Failed to pre-cache asset:', asset, err);
        }
      }
    })
  );
  self.skipWaiting();
});

// 2. Activate: Clear old caches
self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(
        keys.map((key) => (key !== CACHE_NAME ? caches.delete(key) : Promise.resolve()))
      )
    )
  );
  self.clients.claim();
});

// 3. Fetch
self.addEventListener('fetch', (event) => {
  if (event.request.method !== 'GET') return;

  const url = new URL(event.request.url);

  // Bypass third-party requests (AdSense, Analytics, CDNs)
  if (url.origin !== self.location.origin) {
    return;
  }

  // CRITICAL: Never cache ads.txt, robots.txt, or sitemap.xml
  const BYPASS_PATHS = ['/ads.txt', '/robots.txt', '/sitemap.xml'];
  if (BYPASS_PATHS.includes(url.pathname)) {
    return;
  }

  event.respondWith(
    caches.match(event.request).then((cachedResponse) => {
      const networkFetch = fetch(event.request)
        .then((networkResponse) => {
          if (networkResponse && networkResponse.status === 200 && networkResponse.type === 'basic') {
            const copyForCache = networkResponse.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put(event.request, copyForCache));
          }
          return networkResponse;
        })
        .catch(() => null);

      if (cachedResponse) {
        event.waitUntil(networkFetch);
        return cachedResponse;
      }

      return networkFetch.then((res) => {
        if (res) return res;
        if (event.request.mode === 'navigate') {
          return caches.match('/index.html');
        }
        return new Response('Offline', { status: 503, statusText: 'Service Unavailable' });
      });
    })
  );
});
