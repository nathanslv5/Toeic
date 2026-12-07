const C='toeic785-v12',A='toeic785-audio';
const CORE=['./','./index.html','./manifest.webmanifest','./icon-192.png','./icon-512.png','./apple-touch-icon.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(CORE)));self.skipWaiting()});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C&&x!==A).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
const put=(n,q,r)=>{if(r.ok||r.type==='opaque'){const cp=r.clone();caches.open(n).then(c=>c.put(q,cp))}return r};
self.addEventListener('fetch',e=>{if(e.request.method!=='GET')return;
 const u=new URL(e.request.url),isPage=e.request.mode==='navigate';
 if(u.origin===location.origin&&/\/audio\//.test(u.pathname)){
  // index.json : réseau d'abord (liste à jour), cache hors ligne ; MP3 : cache d'abord (noms versionnés)
  if(/index\.json$/.test(u.pathname)){e.respondWith(fetch(e.request,{cache:'no-cache'}).then(r=>put(A,u.pathname,r)).catch(()=>caches.open(A).then(c=>c.match(u.pathname))));return}
  e.respondWith(caches.open(A).then(c=>c.match(u.href)).then(m=>m||fetch(u.href).then(r=>put(A,u.href,r))));return}
 e.respondWith(isPage?fetch(e.request).then(r=>{const cp=r.clone();caches.open(C).then(c=>c.put('./index.html',cp));return r}).catch(()=>caches.match('./index.html')):
  caches.match(e.request).then(m=>m||fetch(e.request).then(r=>put(C,e.request,r))))});
