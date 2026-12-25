// Service worker de Golden Chip: deja la app abierta sin internet y siempre al día.
// - Páginas: primero la red (así llega la versión nueva); sin red, la copia guardada.
// - Archivos de /assets/ (llevan hash en el nombre): de la copia guardada, no cambian nunca.
// - Lo demás: la copia guardada al instante y se renueva por detrás.
// Si cambias esta lógica, sube CACHE para que se borre lo viejo.
const CACHE = "golden-chip-v3";
const BASE = new URL(self.registration.scope).pathname; // "/golden-chip/"
const PRECACHE = [
  BASE,
  `${BASE}manifest.webmanifest`,
  `${BASE}favicon.ico?v=2`,
  `${BASE}icons/icon-192.png?v=2`,
  `${BASE}icons/icon-512.png?v=2`,
  `${BASE}icons/apple-touch-icon.png?v=2`,
];

// Guarda el código, los estilos y las letras, para que abra sin internet desde la primera visita.
async function precacheAssets(cache) {
  const assets = (text) => text.match(/[\w./-]*assets\/[\w.-]+/g) || [];
  const files = assets(await (await cache.match(BASE)).text());
  await cache.addAll(files);
  for (const css of files.filter((f) => f.endsWith(".css"))) {
    await cache.addAll(assets(await (await cache.match(css)).text()));
  }
}

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches
      .open(CACHE)
      .then((c) => c.addAll(PRECACHE).then(() => precacheAssets(c)))
      .then(() => self.skipWaiting()),
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim()),
  );
});

async function networkFirst(request) {
  const cache = await caches.open(CACHE);
  try {
    const res = await fetch(request);
    if (res.ok) cache.put(BASE, res.clone());
    return res;
  } catch {
    return (await cache.match(BASE)) || Response.error();
  }
}

async function cacheFirst(request) {
  const cache = await caches.open(CACHE);
  const hit = await cache.match(request);
  if (hit) return hit;
  const res = await fetch(request);
  if (res.ok) cache.put(request, res.clone());
  return res;
}

async function staleWhileRevalidate(request) {
  const cache = await caches.open(CACHE);
  const hit = await cache.match(request);
  const fresh = fetch(request)
    .then((res) => {
      if (res.ok) cache.put(request, res.clone());
      return res;
    })
    .catch(() => hit || Response.error());
  return hit || fresh;
}

self.addEventListener("fetch", (event) => {
  const { request } = event;
  if (request.method !== "GET") return;
  const url = new URL(request.url);

  if (request.mode === "navigate" && url.origin === self.location.origin) {
    event.respondWith(networkFirst(request));
    return;
  }
  if (url.origin === self.location.origin && url.pathname.startsWith(`${BASE}assets/`)) {
    event.respondWith(cacheFirst(request));
    return;
  }
  if (url.origin === self.location.origin) {
    event.respondWith(staleWhileRevalidate(request));
  }
});
