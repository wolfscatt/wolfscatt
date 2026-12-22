/* Scoped static asset service worker for Meme Bil Bakalım. */
const CACHE_NAME = 'mbb-static-v1';
const EXCLUDED_SEGMENTS = ['/api/', '/matchmake/', '/mbb/', '/trivia-media/'];
const STATIC_PREFIXES = ['/_next/static/', '/icons/', '/audio/'];
const STATIC_EXTENSIONS = ['.ico', '.png', '.svg', '.json'];

function isExcludedPath(pathname, relativePath) {
  for (const segment of EXCLUDED_SEGMENTS) {
    if (pathname.includes(segment) || relativePath.startsWith(segment)) {
      return true;
    }
    const bare = segment.slice(0, -1);
    if (pathname === bare || relativePath === bare) {
      return true;
    }
  }
  return false;
}

function isStaticAsset(pathname, relativePath) {
  if (STATIC_PREFIXES.some((prefix) => relativePath.startsWith(prefix) || pathname.includes(prefix))) {
    return true;
  }
  return STATIC_EXTENSIONS.some((ext) => pathname.toLowerCase().endsWith(ext));
}

function isCacheableResponse(response) {
  return Boolean(response && response.status === 200 && response.type === 'basic');
}

self.addEventListener('install', (event) => {
  event.waitUntil(self.skipWaiting());
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) =>
        Promise.all(
          keys
            .filter((key) => key.startsWith('mbb-static-') && key !== CACHE_NAME)
            .map((key) => caches.delete(key)),
        ),
      )
      .then(() => self.clients.claim()),
  );
});

self.addEventListener('fetch', (event) => {
  const { request } = event;
  if (request.method !== 'GET') return;
  if (request.headers.has('authorization')) return;
  // Let Range requests (e.g., audio seeking) go straight to network so 206 responses work natively.
  if (request.headers.has('range')) return;

  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return;

  const scopeUrl = new URL(self.registration.scope);
  if (!url.pathname.startsWith(scopeUrl.pathname)) return;

  const relativePath = `/${url.pathname.slice(scopeUrl.pathname.length)}`;
  if (isExcludedPath(url.pathname, relativePath)) return;

  const accept = request.headers.get('accept') || '';
  const isNavigation = request.mode === 'navigate' || accept.includes('text/html');

  if (isNavigation) {
    event.respondWith(
      fetch(request)
        .then((response) => {
          if (isCacheableResponse(response)) {
            const copy = response.clone();
            caches
              .open(CACHE_NAME)
              .then((cache) => cache.put(request, copy))
              .catch(() => undefined);
          }
          return response;
        })
        .catch(async () => {
          const cached = await caches.match(request);
          if (cached) return cached;
          const fallback = await caches.match(scopeUrl.pathname);
          return fallback || Response.error();
        }),
    );
    return;
  }

  if (isStaticAsset(url.pathname, relativePath)) {
    event.respondWith(
      caches.open(CACHE_NAME).then(async (cache) => {
        const cached = await cache.match(request);
        if (cached) {
          fetch(request)
            .then((response) => {
              if (isCacheableResponse(response)) {
                return cache.put(request, response.clone());
              }
              return undefined;
            })
            .catch(() => undefined);
          return cached;
        }
        const response = await fetch(request);
        if (isCacheableResponse(response)) {
          cache.put(request, response.clone()).catch(() => undefined);
        }
        return response;
      }),
    );
  }
});
