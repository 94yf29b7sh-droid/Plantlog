// 離線快取：先抓網路最新版，抓不到才用快取（改版後打開 App 就會更新）
const CACHE = 'plantlog-v36';
const ASSETS = ['./', './index.html', './manifest.webmanifest', './apple-touch-icon.png', './icon-192.png', './icon-512.png',
  './photos/', './photos/manifest.webmanifest', './photos/apple-touch-icon.png', './photos/icon-192.png'];

self.addEventListener('install', e => {
  // cache: 'reload'：安裝新版時不要用瀏覽器暫存的舊檔
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(ASSETS.map(u => new Request(u, { cache: 'reload' })))));
  self.skipWaiting();
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k)))));
  self.clients.claim();
});
self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET' || new URL(req.url).origin !== location.origin) return;
  e.respondWith(
    // cache: 'no-cache'：每次都跟 GitHub 確認有沒有新版（沒改過就很快），不會被瀏覽器暫存卡住 10 分鐘
    fetch(req.url, { cache: 'no-cache', credentials: 'same-origin' }).then(res => {
      const copy = res.clone();
      caches.open(CACHE).then(c => c.put(req, copy));
      return res;
    }).catch(() => caches.match(req).then(r => r || caches.match('./index.html')))
  );
});
