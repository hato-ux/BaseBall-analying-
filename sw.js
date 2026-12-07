const CACHE = 'kgf-baseball-v4';
self.addEventListener('install', ()=>self.skipWaiting());
self.addEventListener('activate', e=>{
  e.waitUntil(caches.keys().then(ks=>Promise.all(ks.map(k=>caches.delete(k)))).then(()=>self.clients.claim()));
});
self.addEventListener('fetch', e=>{
  if(!e.request.url.startsWith('http')) return;
  e.respondWith(
    fetch(e.request).then(res=>{
      if(res&&res.status===200){const c=res.clone();caches.open(CACHE).then(ca=>ca.put(e.request,c));}
      return res;
    }).catch(()=>caches.match(e.request))
  );
});
