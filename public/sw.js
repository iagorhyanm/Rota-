// Service worker mínimo do Anel. Também limpa caches deixados pelo app antigo nesse endereço.
self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("activate", (e) => {
  e.waitUntil((async () => {
    for (const k of await caches.keys()) await caches.delete(k);
    await self.clients.claim();
  })());
});
self.addEventListener("fetch", () => {});
