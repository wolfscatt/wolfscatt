/* The game moved to /games/miim-bil-bakalim/. Remove the old service worker. */
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', (event) => event.waitUntil(self.registration.unregister()));
