// Red primero para la página; si no hay internet, se muestra la última copia guardada.
const C = "parley-v1";
const SHELL = ["./", "app/manifest.webmanifest", "app/apple-touch-icon.png", "app/icon-192.png", "app/icon-512.png"];
self.addEventListener("install", e => { e.waitUntil(caches.open(C).then(c => c.addAll(SHELL))); self.skipWaiting(); });
self.addEventListener("activate", e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== C).map(k => caches.delete(k))))); self.clients.claim(); });
self.addEventListener("fetch", e => {
  const u = new URL(e.request.url);
  if (e.request.method !== "GET" || u.origin !== location.origin) return; // ESPN y fuentes van directo
  e.respondWith(fetch(e.request, { cache: "no-store" }).then(r => {
    if (r.ok) { const cp = r.clone(); caches.open(C).then(c => c.put(e.request, cp)); }
    return r;
  }).catch(() => caches.match(e.request).then(r => r || caches.match("./"))));
});
