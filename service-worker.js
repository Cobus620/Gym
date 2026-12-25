const CACHE_NAME = "rise-app-shell-v22";
const APP_SHELL = [
  "./",
  "./index.html",
  "./styles.css?v=7",
  "./foods.js?v=1",
  "./nutrition-model.js?v=2",
  "./nutrition.js?v=2",
  "./app.js?v=16",
  "./firebase-client.js",
  "./Background1.4.webp",
  "./Wolf2UP.ico?v=2",
  "./manifest.webmanifest?v=7",
  "./icon-192.png?v=7",
  "./icon-512.png?v=7",
  "./tab-overview.png",
  "./tab-progress.png",
  "./tab-level-up.png",
  "./tab-saved-sessions.png",
  "./tab-nutrition.png",
  "./tab-my-profile.png",
  "./Goals.png"
];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then((cache) => cache.addAll(APP_SHELL))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(Promise.all([
    caches.keys().then((keys) => Promise.all(
      keys.filter((key) => key.startsWith("rise-app-shell-") && key !== CACHE_NAME)
        .map((key) => caches.delete(key))
    )),
    self.clients.claim()
  ]));
});

self.addEventListener("fetch", (event) => {
  const request = event.request;
  if (request.method !== "GET" || new URL(request.url).origin !== self.location.origin) return;
  event.respondWith((async () => {
    let response;
    try {
      response = await fetch(request);
    } catch (networkError) {
      const cached = await caches.match(request);
      if (cached) return cached;
      throw networkError;
    }
    if (response.ok) {
      try {
        const cache = await caches.open(CACHE_NAME);
        await cache.put(request, response.clone());
      } catch (cacheError) {
        console.error("Could not update the RISE offline app shell.", cacheError);
      }
    }
    return response;
  })());
});
