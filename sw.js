const cacheName='carneteo-13'
const shell=['/','/style.css','/app.js','/core.js','/manifest.webmanifest','/icon.svg','/192.png','/512.png','/maskable.png','/apple-touch-icon.png']
self.addEventListener('install',e=>e.waitUntil((async()=>{
 const c=await caches.open(cacheName)
 await c.addAll(shell.map(s=>new Request(s,{cache:'reload'})))
 await self.skipWaiting()
})()))
self.addEventListener('activate',e=>e.waitUntil((async()=>{
 for(const k of await caches.keys())if(k!==cacheName)await caches.delete(k)
 await self.clients.claim()
})()))
self.addEventListener('fetch',e=>{
 const u=new URL(e.request.url)
 if(u.origin!==location.origin||e.request.method!=='GET'||!shell.includes(u.pathname))return
 e.respondWith((async()=>{
 const c=await caches.open(cacheName)
 try{
 const r=await fetch(e.request,{cache:'no-cache',signal:AbortSignal.timeout(4500)})
 if(r.ok){await c.put(u.pathname,r.clone()).catch(()=>{});return r}
 return await c.match(u.pathname)||r
 }catch{return await c.match(u.pathname)||Response.error()}
 })())
})
