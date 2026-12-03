// Çevrimdışı önbellek (offline cache). İçerik güncellenince SURUM'ü bir artır.
const SURUM = "ep-v7";
const DOSYALAR = ["./", "index.html", "css/app.css", "js/app.js", "js/store.js", "js/figures.js", "firebase-config.js",
  "data/takvim.js", "data/icerik-11.js", "data/icerik-12.js", "manifest.webmanifest", "icons/icon-192.png"];
self.addEventListener("install", (e) => { e.waitUntil(caches.open(SURUM).then((c) => c.addAll(DOSYALAR))); self.skipWaiting(); });
self.addEventListener("activate", (e) => { e.waitUntil(caches.keys().then((k) => Promise.all(k.filter((x) => x !== SURUM).map((x) => caches.delete(x))))); self.clients.claim(); });
// Önce ağ, olmazsa önbellek: güncel içerik gelir, internet yoksa yine açılır.
self.addEventListener("fetch", (e) => {
  const u = new URL(e.request.url);
  if (e.request.method !== "GET" || u.origin !== location.origin) return;
  e.respondWith(fetch(e.request).then((r) => { const k = r.clone(); caches.open(SURUM).then((c) => c.put(e.request, k)); return r; }).catch(() => caches.match(e.request, { ignoreSearch: true })));
});
