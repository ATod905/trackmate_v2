/*
 TrackMate © 2026 Aleks Todorovic. All rights reserved.

 TrackMate 6 service worker: makes the app work offline.
 Pages are fetched fresh when there is signal (so new versions arrive straight away),
 and everything falls back to the saved copy when there isn't.
 Change CACHE with every release.
*/
const CACHE = "tm6-6.6.1";
const FILES = [
  "./",
  "./index.html",
  "./manifest.json",
  "./css/style.css?v=6.6.1",
  "./js/exercises.js?v=6.6.1",
  "./js/programmes.js?v=6.6.1",
  "./js/model.js?v=6.6.1",
  "./js/workout.js?v=6.6.1",
  "./js/import5.js?v=6.6.1",
  "./js/suggest.js?v=6.6.1",
  "./js/app.js?v=6.6.1",
  "./assets/logo-trackmate.png",
  "./assets/TrackMate_logo_icon.png",
  "./assets/icon-192.png",
  "./assets/icon-512.png",
  "./assets/icon-maskable-512.png",
  "./assets/apple-touch-icon.png",
  "./assets/wordmark.png",
  "./assets/preview-icon.png"
];

/* Save a complete, matching copy of this version. Files are fetched fresh (never from the
   phone's own browser store), and the start page must belong to this version: just after an
   upload GitHub can still hand out the old one for a few minutes. If it does, this install is
   abandoned and the phone keeps the working version it has, then tries again later. */
const VERSION_TAG = "?v=" + CACHE.replace("tm6-", "");
self.addEventListener("install", (event) => {
  event.waitUntil((async () => {
    const page = await fetch("./index.html", { cache: "reload" });
    const html = await page.clone().text();
    if (!page.ok || !html.includes(VERSION_TAG)) throw new Error("GitHub is still publishing; try again later");
    const c = await caches.open(CACHE);
    await c.put("./index.html", page.clone());
    await c.put("./", page);
    await Promise.all(FILES.filter((f) => f !== "./" && f !== "./index.html").map(async (f) => {
      const res = await fetch(f, { cache: "reload" });
      if (!res.ok) throw new Error("Missing file: " + f);
      await c.put(f, res);
    }));
    await self.skipWaiting();
  })());
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k.startsWith("tm6-") && k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

// The app asks which version this is, so it only offers an update when there really is one.
self.addEventListener("message", (event) => {
  if (event.data === "version" && event.ports && event.ports[0]) event.ports[0].postMessage(CACHE);
});

self.addEventListener("fetch", (event) => {
  const req = event.request;
  if (req.method !== "GET" || new URL(req.url).origin !== self.location.origin) return;
  if (req.mode === "navigate") {
    event.respondWith(
      fetch(req, { cache: "no-cache" })          // always ask GitHub, never a stale browser copy
        .then((res) => {
          const copy = res.clone();
          copy.clone().text().then((html) => {
            if (res.ok && html.includes(VERSION_TAG)) caches.open(CACHE).then((c) => c.put("./index.html", copy));
          }).catch(() => {});
          return res;
        })
        .catch(() => caches.match("./index.html"))
    );
    return;
  }
  event.respondWith(caches.match(req).then((hit) => hit || fetch(req)));
});
