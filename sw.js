const CACHE_NAME = 'baseball-score-v5';

// インストール: 即座にアクティベート
self.addEventListener('install', e => {
  self.skipWaiting();
});

// アクティベート: 古いキャッシュを全削除
self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys().then(keys =>
      Promise.all(keys.map(k => caches.delete(k)))
    ).then(() => self.clients.claim())
  );
});

// フェッチ: ネットワーク優先、失敗時のみキャッシュ
self.addEventListener('fetch', e => {
  if (!e.request.url.startsWith('http')) return;

  e.respondWith(
    fetch(e.request).then(res => {
      if (res && res.status === 200) {
        const resClone = res.clone();
        caches.open(CACHE_NAME).then(cache => cache.put(e.request, resClone));
      }
      return res;
    }).catch(() => caches.match(e.request))
  );
});
