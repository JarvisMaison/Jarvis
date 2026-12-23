// Garde seulement l'enveloppe (jamais Jarvis ni ses données). Réseau d'abord, copie locale si hors ligne.
const N='enveloppe-1',F=['./','manifest.webmanifest','icone-192.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(N).then(c=>c.addAll(F)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==N).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==location.origin)return;
  e.respondWith(fetch(e.request).then(r=>{if(r.ok&&!u.search){const k=r.clone();caches.open(N).then(c=>c.put(e.request,k));}return r;}).catch(()=>caches.match(e.request,{ignoreSearch:true})));});
