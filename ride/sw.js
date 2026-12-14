// MIDNIGHT GHOST RIDE · offline cache
// The page and assets.json come fresh from the network when online and from the cache when offline;
// images and sounds come from the cache first. The leaderboard (/api/) is never cached.
const CACHE = "mgr-v1";
self.addEventListener("install", e => {
  e.waitUntil((async () => {
    const c = await caches.open(CACHE);
    await c.addAll(["./", "./manifest.webmanifest", "./icon-192.png", "./icon-512.png"]);
    try { const list = await (await fetch("assets.json", { cache: "no-store" })).json(); await c.addAll(list.map(f => "assets/" + f)); } catch (err) {}
    await self.skipWaiting();
  })());
});
self.addEventListener("activate", e => {
  e.waitUntil((async () => { for (const k of await caches.keys()) if (k !== CACHE) await caches.delete(k); await self.clients.claim(); })());
});
self.addEventListener("fetch", e => {
  const req = e.request, url = new URL(req.url);
  if (req.method !== "GET" || url.origin !== self.location.origin || url.pathname.includes("/api/")) return;
  const save = r => { if (r && r.ok) { const copy = r.clone(); caches.open(CACHE).then(c => c.put(req, copy)); } return r; };
  if (req.mode === "navigate" || url.pathname.endsWith("assets.json")) {
    e.respondWith(fetch(req).then(save).catch(() => caches.match(req, { ignoreSearch: true }).then(r => r || caches.match("./"))));
    return;
  }
  e.respondWith(caches.match(req).then(hit => hit || fetch(req).then(save)));
});
