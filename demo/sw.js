const cacheName = 'classs-demo-shell-v5';
const assets = ['./styles.css', './app.js?v=5', './wordpress.js?v=1', './assets/icon.svg', './assets/image-credits.json'];
const assetUrls = new Set(assets.map(asset => new URL(asset, self.registration.scope).href));

self.addEventListener('install', event => {
    event.waitUntil(caches.open(cacheName).then(cache => cache.addAll(assets)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', event => {
    event.waitUntil(Promise.all(['classs-demo-shell-v3', 'classs-demo-shell-v4'].map(name => caches.delete(name))).then(() => self.clients.claim()));
});

self.addEventListener('fetch', event => {
    if (event.request.method === 'GET' && assetUrls.has(event.request.url)) {
        event.respondWith(fetch(event.request).catch(() => caches.open(cacheName).then(cache => cache.match(event.request))));
    }
});
