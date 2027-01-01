const CACHE_NAME = "rise-app-shell-v118";
const APP_SHELL = [
  "./",
  "./index.html",
  "./diagnostics.js?v=2",
  "./privacy.html",
  "./terms.html",
  "./Inter.woff2",
  "./styles.css?v=46",
  "./finish.css?v=11",
  "./welcome-overview.webp",
  "./welcome-progress.webp",
  "./welcome-nutrition.webp",
  "./foods.js?v=5",
  "./nutrition-model.js?v=6",
  "./barcode.js?v=12",
  "./nutrition.js?v=25",
  "./muscles.js?v=21",
  "./app.js?v=82",
  "./progress-card.js?v=2",
  "./firebase-client.js?v=10",
  "./friends.js?v=5",
  "./timer.js?v=3",
  "./round-bell.wav",
  "./tab-timer.svg",
  "./tab-gems.svg",
  "./tab-friends.svg",
  "./backgrounds/Red-Clean.webp",
  "./backgrounds/Sapphire-Clean.webp",
  "./backgrounds/Gold-Clean.webp",
  "./backgrounds/Violet-Clean.webp",
  "./backgrounds/Emerald-Clean.webp",
  "./backgrounds/Cyan-Clean.webp",
  "./backgrounds/Fuchsia-Clean.webp",
  "./Wolf2UP.ico?v=13",
  "./manifest.webmanifest?v=13",
  "./icon-192.png?v=13",
  "./icon-512.png?v=13",
  "./icon-180.png?v=13",
  "./icon-maskable.png?v=13",
  "./avatars.webp",
  "./avatars-2.webp",
  "./shop/avatars-3.webp",
  "./shop/avatars-4.webp",
  "./shop/avatars-5.webp",
  "./shop/medals.webp",
  "./shop/marks.webp",
  "./shop/badges-2.webp",
  "./shop/portraits-7.webp",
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
  );
});

self.addEventListener("message", event => {
  if (event.data?.type === "APPLY_UPDATE") event.waitUntil(self.skipWaiting());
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

// Optional shop art is cached only on use. The app can install without it.
const wallpaperUrls = new Set([
  "./shop/highveld.webp",
  "./shop/redline.webp",
  "./shop/undertow.webp",
  "./shop/afterhours.webp",
  "./shop/moonrise.webp",
  "./shop/fynbos.webp",
  "./shop/circuit.webp",
  "./shop/polar.webp",
  "./shop/grove.webp",
  "./shop/eclipse.webp",
  "./shop/savanna.webp",
  "./shop/ripple.webp",
  "./shop/pagoda.webp",
  "./shop/nighttrain.webp",
  "./shop/quartz.webp",
  "./shop/dunes.webp",
  "./shop/medusa.webp",
  "./shop/alpine.webp",
  "./shop/neon.webp",
  "./shop/contour.webp",
  "./shop/caldera.webp",
  "./shop/skyrealm.webp",
  "./shop/mainspring.webp",
  "./shop/lanes.webp",
  "./shop/kelp.webp",
  "./shop/thunder.webp",
  "./shop/swell.webp",
  "./shop/form.webp",
  "./shop/bamboo.webp",
  "./shop/cederberg.webp",
  "./shop/atlantic.webp",
  "./shop/carbon.webp",
  "./shop/drivetrain.webp",
  "./shop/beacon.webp",
  "./shop/courtside.webp",
  "./shop/glacial.webp",
  "./shop/berg.webp",
  "./shop/nightrail.webp",
  "./shop/saturn.webp",
  "./shop/moonlit.webp",
].map(path=>new URL(path,self.registration.scope).href));
const shellUrls = new Set(APP_SHELL.map(path => new URL(path,self.registration.scope).href));
const entryPages = new Set(["./","./index.html"].map(path => new URL(path,self.registration.scope).pathname));

self.addEventListener("fetch", (event) => {
  const request = event.request;
  const url = new URL(request.url);
  if (request.method !== "GET" || url.origin !== self.location.origin) return;
  // Only allowlisted static assets. Account and auth traffic never enters this cache.
  if (wallpaperUrls.has(url.href) && request.destination==="image") {
    event.respondWith((async()=>{
      const cache=await caches.open(CACHE_NAME);
      const cached=await cache.match(request);
      if(cached) return cached;
      const response=await fetch(request);
      if (response.ok && response.headers.get("content-type")?.startsWith("image/")) {
        try { await cache.put(request,response.clone()); } catch {} // Full storage must not block display.
      }
      return response;
    })());
    return;
  }
  const entry = request.mode === "navigate" && entryPages.has(url.pathname);
  if (!entry && !shellUrls.has(url.href)) return;
  event.respondWith((async () => {
    const cache = await caches.open(CACHE_NAME);
    const cached = await cache.match(entry ? "./index.html" : request);
    return cached || fetch(request);
  })());
});
