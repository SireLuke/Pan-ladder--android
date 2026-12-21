// Cache-first app shell. Bump VERSION on every release so old caches are removed.
const VERSION = "pan-ladder-v0.3.4-e8-roots";
const OWN_CACHE = /^pan-ladder-v\d+\.\d+\.\d+(?:-[a-z0-9-]+)?$/;
const SHELL = ["./", "./index.html", "./manifest.webmanifest", "./icon.svg", "./icon-192.png", "./icon-512.png", "./icon-maskable-512.png", "./geometry/rotation-cycle.html", "./geometry/frame-v1.js", "./geometry/rotation-cycle.js", "./geometry/rotation-cycle-ui.js", "./mixlab/index.html", "./mixlab/catalog.js", "./mixlab/ui.js", "./geometry/e8-roots.html", "./geometry/e8-roots.js", "./geometry/e8-roots-ui.js"];
self.addEventListener("install", e => { e.waitUntil(caches.open(VERSION).then(c => c.addAll(SHELL)).then(() => self.skipWaiting())); });
self.addEventListener("activate", e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => OWN_CACHE.test(k) && k !== VERSION).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener("fetch", e => {
  if (e.request.method !== "GET" || new URL(e.request.url).origin !== location.origin) return;   // same-origin only; nothing is sent elsewhere
  e.respondWith(caches.open(VERSION).then(c => c.match(e.request, { ignoreSearch: true })).then(hit => hit || fetch(e.request).then(r => { const copy = r.clone(); caches.open(VERSION).then(c => c.put(e.request, copy)); return r; }).catch(() => caches.open(VERSION).then(c => c.match("./index.html")))));
});
