// Mitternachtswahl: nur statische Spieloberflächen offline bereithalten.
const CACHE='mw-static-v2.5.0';
const ASSETS=['/','/offline.html','/finger.html','/tabu.html'];
self.addEventListener('install',event=>event.waitUntil((async()=>{const cache=await caches.open(CACHE);await cache.addAll(ASSETS);self.skipWaiting()})()));
self.addEventListener('activate',event=>event.waitUntil((async()=>{for(const key of await caches.keys())if(key.startsWith('mw-static-')&&key!==CACHE)await caches.delete(key);await self.clients.claim()})()));
self.addEventListener('fetch',event=>{
 const req=event.request;
 if(req.method!=='GET'||new URL(req.url).origin!==self.location.origin)return;
 const path=new URL(req.url).pathname;
 if(path!=='/'&&path!=='/offline.html'&&path!=='/finger.html','/tabu.html')return;
 event.respondWith((async()=>{const cache=await caches.open(CACHE);try{const response=await fetch(req);if(response.ok)await cache.put(req,response.clone());return response}catch{const cached=await cache.match(req,{ignoreSearch:true});return cached||await cache.match('/offline.html')||Response.error()}})());
});
