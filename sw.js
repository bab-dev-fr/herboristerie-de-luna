// Service worker : met toute l'application en cache pour l'utiliser sans connexion.
// Pensez à changer VERSION à chaque mise à jour des fichiers.
const VERSION = "luna-v11";
self.window = self;
importScripts("photos.js");

const FICHIERS = [
  "./", "index.html", "style.css", "app.js", "data.js", "data-libres-1.js", "data-libres-2.js", "data-libres-3.js", "data-libres-4.js", "photos.js",
  "manifest.webmanifest", "charte/logo-silhouette-64.png", "charte/logo-rond.jpg", "icone-192.png", "icone-512.png",
  ...Object.values(self.PHOTOS || {}).map((p) => p.src)
];

self.addEventListener("install", (e) => {
  e.waitUntil(caches.open(VERSION).then((c) => c.addAll(FICHIERS)).then(() => self.skipWaiting()));
});

self.addEventListener("activate", (e) => {
  e.waitUntil(
    caches.keys()
      .then((cles) => Promise.all(cles.filter((k) => k !== VERSION).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

// Réseau d'abord (pour avoir les mises à jour), cache si hors connexion.
self.addEventListener("fetch", (e) => {
  if (e.request.method !== "GET" || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith(
    fetch(e.request)
      .then((rep) => {
        const copie = rep.clone();
        caches.open(VERSION).then((c) => c.put(e.request, copie));
        return rep;
      })
      .catch(() => caches.match(e.request, { ignoreSearch: true }))
  );
});
