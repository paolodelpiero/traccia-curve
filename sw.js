const C='curve-4',F=['./','index.html','manifest.webmanifest','icon.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(F)));self.skipWaiting();});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
// prima la rete, poi la copia salvata: funziona anche senza campo
self.addEventListener('fetch',e=>{if(e.request.method!=='GET')return;e.respondWith((e.request.url.startsWith(self.location.origin)?fetch(e.request.url,{cache:'no-cache'}):fetch(e.request)).then(r=>{const c=r.clone();caches.open(C).then(x=>x.put(e.request,c)).catch(()=>{});return r;}).catch(()=>caches.match(e.request,{ignoreSearch:true})));});
