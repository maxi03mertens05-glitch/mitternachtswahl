// Mitternachtswahl: nur statische Spieloberflächen offline bereithalten.
const CACHE='mw-static-v2.21.0';
const ASSETS=['/','/offline.html','/finger.html','/tabu.html','/deck.js','/kit.js'];
self.addEventListener('install',event=>event.waitUntil((async()=>{const cache=await caches.open(CACHE);await cache.addAll(ASSETS);self.skipWaiting()})()));
self.addEventListener('activate',event=>event.waitUntil((async()=>{for(const key of await caches.keys())if(key.startsWith('mw-static-')&&key!==CACHE)await caches.delete(key);await self.clients.claim()})()));
self.addEventListener('fetch',event=>{
 const req=event.request;
 if(req.method!=='GET'||new URL(req.url).origin!==self.location.origin)return;
 const path=new URL(req.url).pathname;
 if(!ASSETS.includes(path))return;
 event.respondWith((async()=>{const cache=await caches.open(CACHE);try{const response=await fetch(req);if(response.ok){await cache.put(path,response.clone());return response}return await cache.match(path)||response}catch{const cached=await cache.match(req,{ignoreSearch:true});return cached||(req.mode==='navigate'&&await cache.match('/offline.html'))||Response.error()}})());
});
