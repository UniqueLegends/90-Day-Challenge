const CACHE = '90days-v1';
const ASSETS = ['/', '/index.html', '/style.css', '/app.js', '/challenges.js', '/manifest.json', '/assets/icons/icon-192.svg', '/assets/icons/icon-512.svg'];
self.addEventListener('install', e=>{
  e.waitUntil(caches.open(CACHE).then(cache=>cache.addAll(ASSETS)));
  self.skipWaiting();
});
self.addEventListener('activate', e=>{ e.waitUntil(self.clients.claim()); });
self.addEventListener('fetch', e=>{
  const url = new URL(e.request.url);
  if (ASSETS.includes(url.pathname) || url.origin === location.origin){
    e.respondWith(caches.match(e.request).then(res=>res || fetch(e.request).then(r=>{ const c = r.clone(); caches.open(CACHE).then(cache=>cache.put(e.request,c)); return r;})).catch(()=>caches.match('/index.html')));
  }
});
