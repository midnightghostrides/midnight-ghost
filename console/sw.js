// Ghostdesk service worker: keeps the app shell available offline. API calls are never cached.
// Served as /console/sw.js on midnightghost.shop and as /sw.js on panel.midnightghost.shop.
const CACHE = "ghostdesk-shell-cf4ae0a94a";
const ROOT = self.location.pathname.startsWith("/console/") ? "/console/" : "/";
const SHELL = [ROOT, "/favicon.svg"];
self.addEventListener("install", e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(SHELL)).then(() => self.skipWaiting())); });
self.addEventListener("activate", e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener("fetch", e => {
  const req = e.request, url = new URL(req.url);
  if (req.method !== "GET" || url.origin !== location.origin) return;
  if (ROOT === "/console/" && !(url.pathname.startsWith("/console") || url.pathname === "/favicon.svg")) return;
  if (url.pathname.startsWith("/console/v1")) return;
  e.respondWith(fetch(req).then(res => { if (res.ok && res.type === "basic") { const copy = res.clone(); caches.open(CACHE).then(c => c.put(req.mode === "navigate" ? ROOT : req, copy)); } return res; })
    .catch(() => caches.match(req.mode === "navigate" ? ROOT : req, { ignoreSearch: true }).then(r => r || caches.match(ROOT))));
});
