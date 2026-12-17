const version='winter-0dedb03bef9411f7d0',base=self.registration.scope
self.addEventListener('install',e=>e.waitUntil((async()=>{
 const c=await caches.open(version)
 await c.add(base)
 await self.skipWaiting()
})()))
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()))
self.addEventListener('fetch',e=>{
 const url=new URL(e.request.url)
 if(e.request.method!=='GET'||!url.href.startsWith(base))return
 const page=url.pathname===new URL(base).pathname
 if(!page&&!url.pathname.endsWith('.bin'))return
 e.respondWith((async()=>{
 const cache=await caches.open(version),key=page?base:e.request.url
 const saved=await cache.match(key)
 if(saved)return saved
 const res=await fetch(e.request)
 if(res.ok)try{await cache.put(key,res.clone())}catch{}
 return res
 })())
})
