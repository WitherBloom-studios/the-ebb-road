// Fresh files when online, the last saved copy when offline.
const C = 'ebb-road', F = ['./','css/style.css','js/story.js','js/art.js','js/rules.js','js/game.js','manifest.webmanifest','icons/icon-192.png',
  'fonts/im-fell-dw-pica-latin-400-normal.woff2','fonts/alegreya-latin-400-normal.woff2','fonts/alegreya-latin-400-italic.woff2','fonts/alegreya-latin-700-normal.woff2'];
self.addEventListener('install', e => e.waitUntil(caches.open(C).then(c => c.addAll(F)).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', e => { if (e.request.method !== 'GET' || !e.request.url.startsWith(self.registration.scope)) return;
  e.respondWith(fetch(e.request).then(r => { if (r.ok) { const k = r.clone(); e.waitUntil(caches.open(C).then(c => c.put(e.request, k))); } return r; }).catch(() => caches.match(e.request, {ignoreSearch:true}))); });
