const V="klpoca-v11";
const FILES=["./","./index.html","./manifest.webmanifest","./catalog.js","./images/first-cry/salwa.jpg","./images/first-cry/amanda.jpg","./images/first-cry/suzuha.jpg","./images/first-cry/haruka.jpg","./images/first-cry/cocoa.jpg","./images/first-cry/yurina.jpg","./images/first-cry/yi-shyan.jpg","./images/first-cry/ann-drea.jpg","./images/first-cry/devi.jpg","./images/first-cry/khalies.jpg","./images/first-cry/lucine.jpg","./images/first-cry/hillary.jpg","./images/first-cry/tiffany.jpg","./icons/icon-192.png","./icons/icon-512.png","./icons/apple-touch-icon.png"];
self.addEventListener("install",e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting()))});
self.addEventListener("activate",e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==V).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
self.addEventListener("fetch",e=>{
  if(e.request.method!=="GET")return;
  e.respondWith(caches.match(e.request).then(hit=>{
    const net=fetch(e.request).then(r=>{if(r&&(r.ok||r.type==="opaque")){const c=r.clone();caches.open(V).then(x=>x.put(e.request,c))}return r}).catch(()=>hit);
    return hit||net;
  }));
});
