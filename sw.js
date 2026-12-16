const C='cats-v4',F=['./','index.html','manifest.json','icon-192.png','icon-512.png'],FONT='https://fonts.googleapis.com/css2?family=Cairo:wght@800&display=swap';
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(F).then(()=>c.add(FONT).catch(()=>{}))))});
self.addEventListener('activate',e=>e.waitUntil(clients.claim()));
self.addEventListener('fetch',e=>e.respondWith(caches.match(e.request,{ignoreSearch:e.request.mode==='navigate'}).then(r=>r||fetch(e.request).then(n=>{const k=n.clone();caches.open(C).then(c=>c.put(e.request,k));return n}))));
