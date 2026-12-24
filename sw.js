// My APP service worker — cache my-app-v11
// Nguyên tắc: danh sách app KHÔNG BAO GIỜ lấy từ cache cũ.
// - api.github.com: luôn mạng, không cache (repo đã xoá phải biến mất ngay).
// - index.html / apps.js: network-first, cache chỉ dự phòng khi mất mạng.
// - icon/manifest: cache-first.
const CACHE = "my-app-v11";
const CORE = ["./icon-192.png", "./icon-512.png", "./manifest.json"];
self.addEventListener("install", e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(CORE)).then(() => self.skipWaiting()));
});
self.addEventListener("activate", e => {
  e.waitUntil(caches.keys()
    .then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});
self.addEventListener("fetch", e => {
  if (e.request.method !== "GET") return;
  const url = new URL(e.request.url);
  if (url.hostname === "api.github.com") return; // đồng bộ GitHub: luôn tươi
  const isDoc = url.pathname.endsWith("/") || url.pathname.endsWith("index.html") || url.pathname.endsWith("apps.js");
  if (isDoc) {
    e.respondWith(fetch(e.request, {cache: "no-store"}).then(res => {
      const copy = res.clone();
      caches.open(CACHE).then(c => c.put(e.request, copy));
      return res;
    }).catch(() => caches.match(e.request)));
    return;
  }
  e.respondWith(caches.match(e.request).then(hit => hit || fetch(e.request).then(res => {
    const copy = res.clone();
    caches.open(CACHE).then(c => c.put(e.request, copy));
    return res;
  })));
});
