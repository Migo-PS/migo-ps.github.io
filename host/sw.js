const CACHE_NAME = "migo-host-shell-v3";
const APP_SHELL = ["./", "./index.html", "./vendor/package-manifest.json", "./vendor/README.md"];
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