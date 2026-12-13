// Atualiza instalações antigas para encerrar o cache compartilhado entre abas.
self.addEventListener("install", evento => {
  evento.waitUntil(self.skipWaiting());
});

self.addEventListener("activate", evento => {
  evento.waitUntil(encerrarCache());
});

async function encerrarCache() {
  await caches.delete("joy-energy-v1");
  await self.registration.unregister();
}
