const CACHE="migo-host-shell-v9";
const FILES=["./","./index.html","./styles.css","./app.js","./manifest.webmanifest","./assets/favicon.svg","./assets/migo-avatar.jpg","./assets/migo-banner.png","./firmware/","./firmware/index.html","./firmware/5xx.html","./firmware/7xx-8xx.html","./firmware/9xx.html","./firmware/10xx-11xx.html","./firmware/1150-1202.html","./firmware/1250-1352.html","./firmware/14xx.html"];
self.addEventListener("install",event=>event.waitUntil(caches.open(CACHE).then(cache=>cache.addAll(FILES)).then(()=>self.skipWaiting())));
self.addEventListener("activate",event=>event.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(key=>key!==CACHE).map(key=>caches.delete(key)))).then(()=>self.clients.claim())));
self.addEventListener("fetch",event=>{
 const request=event.request,url=new URL(request.url);
 if(url.origin!==self.location.origin||request.method!=="GET")return;
 event.respondWith((async()=>{
  const cache=await caches.open(CACHE);
  try{const response=await fetch(request);if(response&&response.ok)await cache.put(request,response.clone());return response;}
  catch(error){const cached=await cache.match(request);if(cached)return cached;if(request.mode==="navigate")return (await cache.match("./index.html"))||Response.error();return Response.error();}
 })());
});
self.addEventListener("message",event=>{
 if(event.data?.type!=="CACHE_MIGO_FILES"||!event.ports?.[0])return;
 event.waitUntil((async()=>{
  try{
   const cache=await caches.open(CACHE);
   await cache.addAll(FILES);
   event.ports[0].postMessage({ok:true});
  }catch(error){
   event.ports[0].postMessage({ok:false,error:"One or more MIGO files could not be cached."});
  }
 })());
});
