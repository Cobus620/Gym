const CACHE_NAME = "rise-app-shell-v32";
const APP_SHELL = [
  "./",
  "./index.html",
  "./styles.css?v=13",
  "./foods.js?v=2",
  "./nutrition-model.js?v=2",
  "./nutrition.js?v=4",
  "./app.js?v=24",
  "./firebase-client.js?v=2",
  "./friends.js?v=1",
  "./tab-gems.svg",
  "./tab-friends.svg",
  "./Background1.4.webp",
  "./Wolf2UP.ico?v=2",
  "./manifest.webmanifest?v=7",
  "./icon-192.png?v=7",
  "./icon-512.png?v=7",
  "./avatars.webp",
  "./avatars-2.webp",
  "./tab-overview.webp",
  "./tab-progress.webp",
  "./tab-level-up.webp",
  "./tab-saved-sessions.webp",
  "./tab-nutrition.webp",
  "./tab-my-profile.webp",
  "./tab-goals.webp"
];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then((cache) => cache.addAll(APP_SHELL.map(path =>
        new Request(new URL(path, self.registration.scope), { cache: "reload" })
      )))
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

const shellUrls = new Set(APP_SHELL.map(path => new URL(path,self.registration.scope).href));
const entryPages = new Set(["./","./index.html"].map(path => new URL(path,self.registration.scope).pathname));

self.addEventListener("fetch", (event) => {
  const request = event.request;
  const url = new URL(request.url);
  if (request.method !== "GET" || url.origin !== self.location.origin) return;
  // Serve only the versioned app shell. Account and auth traffic never enters this cache.
  const entry = request.mode === "navigate" && entryPages.has(url.pathname);
  if (!entry && !shellUrls.has(url.href)) return;
  event.respondWith((async () => {
    const cache = await caches.open(CACHE_NAME);
    const cached = await cache.match(entry ? "./index.html" : request);
    return cached || fetch(request);
  })());
});
