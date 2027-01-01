const C='vaziat-v5';
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(['./','index.html','manifest.json','icon-192.png','icon-512.png'])))});
self.addEventListener('activate',e=>e.waitUntil(clients.claim()));
self.addEventListener('fetch',e=>{if(e.request.method!=='GET'||!e.request.url.startsWith(self.location.origin))return;
 /* اگر فایل از مخزن پاک شده باشد (خطای ۴۰۴) یا اینترنت نباشد، همان نسخه ذخیره‌شده باز می‌شود */
 const saved=()=>caches.match(e.request,{ignoreSearch:true});
 e.respondWith(fetch(e.request).then(r=>{if(r.ok){const x=r.clone();caches.open(C).then(c=>c.put(e.request,x));return r}return saved().then(m=>m||r)}).catch(saved))});
