// Lesewerkstatt: immer zuerst die neueste Version aus dem Netz, ohne Netz die gespeicherte
const CACHE='lesewerkstatt-1.88';
const DATEIEN=['./','./index.html','./manifest.webmanifest','./apple-touch-icon.png','./icon-192.png','./icon-512.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>Promise.all(DATEIEN.map(f=>fetch(f,{cache:'reload'}).then(r=>r.ok&&c.put(f,r)).catch(()=>{})))).then(()=>self.skipWaiting()));});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n!==CACHE).map(n=>caches.delete(n)))).then(()=>self.clients.claim()));});
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET')return;
  e.respondWith(fetch(e.request,{cache:'no-store'}).then(a=>{
    if(a&&a.ok){const k=a.clone();caches.open(CACHE).then(c=>c.put(e.request,k));}
    return a;
  }).catch(()=>caches.match(e.request).then(t=>t||caches.match('./index.html'))));
});
