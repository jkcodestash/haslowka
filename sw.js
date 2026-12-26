// Tryb offline. Sieć ma pierwszeństwo, więc poprawki (także w words.js) trafiają do graczy
// przy następnym uruchomieniu z internetem. Po dodaniu nowego pliku dopisz go do FILES i podbij VERSION.
const VERSION = "1";
const PREFIX = "haslowka-";
const CACHE = PREFIX + VERSION;
const FILES = [
  "./", "index.html", "style.css", "words.js", "game.js", "app.js", "manifest.webmanifest",
  "icons/apple-touch-icon.png", "icons/icon-192.png", "icons/icon-512.png"
];
const TIMEOUT_MS = 3000;

self.addEventListener("install", (e) => {
  e.waitUntil(
    caches.open(CACHE)
      .then((c) => c.addAll(FILES.map((f) => new Request(f, { cache: "reload" }))))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener("activate", (e) => {
  e.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k.startsWith(PREFIX) && k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", (e) => {
  const url = new URL(e.request.url);
  if (e.request.method !== "GET" || url.origin !== location.origin || !url.href.startsWith(self.registration.scope)) return;

  const fromNet = fetch(url.href, { cache: "no-cache" }).then(async (res) => {
    if (res.ok) await caches.open(CACHE).then((c) => c.put(url.origin + url.pathname, res.clone())).catch(() => {});
    return res;
  });
  e.waitUntil(fromNet.catch(() => {}));

  e.respondWith((async () => {
    const slow = new Promise((r) => setTimeout(r, TIMEOUT_MS));
    const res = await Promise.race([fromNet.catch(() => null), slow]);
    if (res && res.ok) return res;
    const hit = await (await caches.open(CACHE)).match(url.origin + url.pathname);
    return hit || res || fromNet;
  })());
});
