// Für jedes Release den Cache-Namen ändern. Nur vollständige Pakete aktivieren.
const CACHE='mw-static-v2.33.0'
const ASSETS=['/','/offline.html','/finger.html','/tabu.html','/deck.js','/kit.js',
 '/socket.io/socket.io.js','/pwa.js','/app.webmanifest','/icon-180.png','/icon-192.png','/icon-512.png']
self.addEventListener('install', event=>event.waitUntil((async()=>{
 const cache=await caches.open(CACHE)
 await cache.addAll(ASSETS.map(path=>new Request(path,{cache:'reload'})))
})()))
self.addEventListener('activate',event=>event.waitUntil((async()=>{
 await self.clients.claim()
 for(const key of await caches.keys())if(key.startsWith('mw-static-')&&key!==CACHE)await caches.delete(key)
})()))
self.addEventListener('message',event=>{
 if(event.data==='activate')event.waitUntil(self.skipWaiting())
 if(event.data==='check')event.waitUntil((async()=>{
  const cache=await caches.open(CACHE)
  const files=await Promise.all(ASSETS.map(path=>cache.match(path)))
  event.ports[0]?.postMessage(files.every(Boolean))
 })())
})
self.addEventListener('fetch',event=>{
 const req=event.request,u=new URL(req.url)
 if(req.method!=='GET'||u.origin!==self.location.origin||!ASSETS.includes(u.pathname))return
 // Einladungen verwenden die gleiche Oberfläche. Raumdaten und Spielverkehr nie speichern.
 event.respondWith((async()=>{
  const cache=await caches.open(CACHE)
  const cached=await cache.match(u.pathname)
  if(cached)return cached
  const response=await fetch(req)
  if(response.ok&&response.type==='basic'&&!response.redirected)await cache.put(u.pathname,response.clone())
  return response
 })())
})
