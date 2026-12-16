/*
 TrackMate © 2026 Aleks Todorovic. All rights reserved.

 TrackMate 6 service worker: makes the app work offline.
 Pages are fetched fresh when there is signal (so new versions arrive straight away),
 and everything falls back to the saved copy when there isn't.
 Change CACHE with every release.
*/
const CACHE = "tm6-6.6.0";
const FILES = [
  "./",
  "./index.html",
  "./manifest.json",
  "./css/style.css?v=6.6.0",
  "./js/exercises.js?v=6.6.0",
  "./js/programmes.js?v=6.6.0",
  "./js/model.js?v=6.6.0",
  "./js/workout.js?v=6.6.0",
  "./js/import5.js?v=6.6.0",
  "./js/suggest.js?v=6.6.0",
  "./js/app.js?v=6.6.0",
  "./assets/logo-trackmate.png",
  "./assets/TrackMate_logo_icon.png",
  "./assets/icon-192.png",
  "./assets/icon-512.png",
  "./assets/icon-maskable-512.png",
  "./assets/apple-touch-icon.png",
  "./assets/wordmark.png",
  "./assets/preview-icon.png"
];

self.addEventListener("install", (event) => {
  event.waitUntil(caches.open(CACHE).then((c) => c.addAll(FILES)).then(() => self.skipWaiting()));
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k.startsWith("tm6-") && k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", (event) => {
  const req = event.request;
  if (req.method !== "GET" || new URL(req.url).origin !== self.location.origin) return;
  if (req.mode === "navigate") {
    event.respondWith(
      fetch(req, { cache: "no-cache" })          // always ask GitHub, never a stale browser copy
        .then((res) => { const copy = res.clone(); caches.open(CACHE).then((c) => c.put("./index.html", copy)); return res; })
        .catch(() => caches.match("./index.html"))
    );
    return;
  }
  event.respondWith(caches.match(req).then((hit) => hit || fetch(req)));
});
