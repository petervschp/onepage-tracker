
// Simple App Shell cache
const CACHE_NAME = 'op-tracker-v1';
const ASSETS = [
  './',
  './index.html',
  './manifest.webmanifest',
  './icon-192.png',
  './icon-512.png'
];

self.addEventListener('install', (e)=>{
  e.waitUntil(caches.open(CACHE_NAME).then(c=>c.addAll(ASSETS)));
  self.skipWaiting();
});

self.addEventListener('activate', (e)=>{
  e.waitUntil(caches.keys().then(keys=>Promise.all(keys.map(k=>{
    if(k!==CACHE_NAME) return caches.delete(k);
  }))));
  self.clients.claim();
});

self.addEventListener('fetch', (e)=>{
  const req = e.request;
  e.respondWith(
    caches.match(req).then(cached => cached || fetch(req).then(resp=>{
      // runtime cache for GET html/css/js only
      if(req.method==='GET' && (req.headers.get('accept')||'').includes('text/html')){
        const respClone = resp.clone();
        caches.open(CACHE_NAME).then(c=>c.put(req, respClone));
      }
      return resp;
    }).catch(()=> cached ))
  );
});
