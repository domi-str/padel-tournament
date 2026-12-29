const PREFIX = 'court-call-';
const CACHE = PREFIX + '371265430f95';
const FILES = ["./","assets/ceremony-scene-CBxLBGa7.js","assets/court-BnTP8bOI.js","assets/firestore-CT6k4JIt.js","assets/index-DqelXtPf.js","assets/index-FLJWr4zK.css","assets/licenses-DkuU2ssv.js","assets/mona-sans-extra-wdth-normal-CN2RkKWg.woff2","assets/mona-sans-latin-ext-wdth-normal-CKu1oHVA.woff2","assets/mona-sans-latin-wdth-normal-DK-4eQ1f.woff2","assets/mona-sans-vietnamese-wdth-normal-Dw2yA0lz.woff2","assets/scene-nxc9kZ2t.js","assets/turf-grain-CtqNb4Xg.png","icon-180.png","icon-192.png","icon-512.png","icon.svg","manifest.webmanifest"];

self.addEventListener('install', (event) => {
  // 'reload' umgeht den Zwischenspeicher des Browsers, sonst mischen sich zwei Versionen.
  event.waitUntil(caches.open(CACHE).then((cache) => cache.addAll(FILES.map((file) => new Request(file, { cache: 'reload' })))));
});
self.addEventListener('message', (event) => event.data === 'übernehmen' && self.skipWaiting());
self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((key) => key.startsWith(PREFIX) && key !== CACHE).map((key) => caches.delete(key))))
      .then(() => self.clients.claim()),
  );
});
self.addEventListener('fetch', (event) => {
  const { request } = event;
  if (request.method !== 'GET' || !request.url.startsWith(self.registration.scope)) return;
  const file = request.mode === 'navigate' ? './' : request;
  event.respondWith(caches.open(CACHE).then((cache) => cache.match(file)).then((hit) => hit || fetch(request)));
});
