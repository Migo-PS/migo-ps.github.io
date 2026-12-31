const CACHE_NAME = "migo-host-shell-v6";
const APP_SHELL = ["./", "./index.html", "./sw.js", "./vendor/package-manifest.json", "./vendor/README.md", "./runtime/index.html", "./runtime/cache.appcache", "./runtime/rpc_worker.js", "./runtime/js/chain_afunix.js", "./runtime/js/core.js", "./runtime/js/int64.js", "./runtime/js/jb.js", "./runtime/js/mem.js", "./runtime/js/ps4_offsets.js", "./runtime/js/rpc_worker.js", "./runtime/js/stages/01_fire_bh.js", "./runtime/js/stages/02_hen_def.js", "./runtime/src/kernel.js", "./runtime/src/lapse.js", "./runtime/src/main.js", "./runtime/src/misc.js", "./runtime/src/ps4/afterglow.js", "./runtime/src/ps4/impl.js", "./runtime/src/ps4/payload.bin", "./runtime/src/thread.js", "./runtime/src/userland.js", "./runtime/src/worker.js", "./runtime/1405/index.html", "./runtime/1405/cache.appcache", "./runtime/1405/f.ttf", "./runtime/1405/goldhen.bin", "./runtime/1405/rpc_worker.js"];
self.addEventListener("install", event => {
  event.waitUntil(caches.open(CACHE_NAME).then(cache => cache.addAll(APP_SHELL)).then(() => self.skipWaiting()));
});
self.addEventListener("activate", event => {
  event.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys.filter(key => key.startsWith("migo-host-shell-") && key !== CACHE_NAME).map(key => caches.delete(key)));
    await self.clients.claim();
  })());
});
self.addEventListener("fetch", event => {
  const request = event.request;
  if (request.method !== "GET" || new URL(request.url).origin !== self.location.origin) return;
  event.respondWith((async () => {
    const cache = await caches.open(CACHE_NAME);
    try {
      const response = await fetch(request);
      if (response.ok && new URL(request.url).pathname.startsWith(new URL(self.registration.scope).pathname)) {
        await cache.put(request, response.clone());
      }
      return response;
    } catch {
      return (await cache.match(request)) || (request.mode === "navigate" ? (await cache.match("./index.html")) : null) || Response.error();
    }
  })());
});