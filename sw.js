// 离线缓存 (自动生成)。只缓存本站文件, 不访问任何外部地址。
const CACHE = 'ledger-acct-780ba7886d';
const FILES = ["./","assets/index-Bl8dmItO.css","assets/index-DEwu1ws4.js","assets/xlsx-CVny20fG.js","icon-192.png","icon-512.png","icon.svg","index.html","manifest.webmanifest"];
self.addEventListener('install', e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)).then(() => self.skipWaiting())); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url);
  if (e.request.method !== 'GET' || u.origin !== location.origin) return;
  if (u.pathname.includes('/rest/') || u.pathname.includes('/auth/') || u.pathname.includes('/functions/')) return;
  e.respondWith(caches.match(e.request, { ignoreSearch: true }).then(hit => hit || fetch(e.request).then(r => { const cp = r.clone(); caches.open(CACHE).then(c => c.put(e.request, cp)); return r; }).catch(() => caches.match('./'))));
});
