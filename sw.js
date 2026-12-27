const C='gat-v1';
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(['./','./index.html'])).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(self.clients.claim())});
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET'||e.request.url.includes('/v1/')||e.request.url.includes('trycloudflare'))return;
  e.respondWith(caches.match(e.request).then(r=>r||fetch(e.request)));
});
