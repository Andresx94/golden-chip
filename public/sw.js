// Golden Chip se mudó a /juegos/golden-chip/. Este service worker reemplaza al anterior:
// borra solo sus copias (v1 a v3; desde la v4 son de la dirección nueva) y se retira.
self.addEventListener("install", () => self.skipWaiting());

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) =>
        Promise.all(
          keys.filter((k) => /^golden-chip-v[1-3]$/.test(k)).map((k) => caches.delete(k)),
        ),
      )
      // Si la versión anterior está abierta, sigue hasta que se cierre; al volver a abrir sale el aviso.
      .then(() => self.clients.claim())
      .then(() => self.registration.unregister()),
  );
});
