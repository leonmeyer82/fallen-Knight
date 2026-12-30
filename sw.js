// Offline-Speicher: App, Bilder und Bibliothek werden auf dem Gerät gesichert.
const V='fk-v10';
const CORE=['./','index.html','dehnen.js','config.js','manifest.webmanifest','icon-180.png','icon-192.png','icon-512.png','img/nebel.jpg','img/rast.jpg','img/umarmung.jpg','img/ritter.jpg','jsqr.js','qrcode.js',
 'supabase.js'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(CORE)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==V).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);
  if(e.request.method!=='GET'||u.hostname.endsWith('supabase.co'))return;
  // Seite und Einstellungen: zuerst Netz (für Updates), sonst gespeicherte Version
  if(e.request.mode==='navigate'||u.pathname.endsWith('.html')||u.pathname.endsWith('config.js')||u.pathname.endsWith('version.json')){
    e.respondWith(fetch(e.request,{cache:'no-store'}).then(r=>{const c=r.clone();caches.open(V).then(x=>x.put(e.request,c));return r}).catch(()=>caches.match(e.request).then(r=>r||caches.match('index.html'))));return}
  e.respondWith(caches.match(e.request).then(r=>r||fetch(e.request).then(n=>{const c=n.clone();caches.open(V).then(x=>x.put(e.request,c));return n})))});
