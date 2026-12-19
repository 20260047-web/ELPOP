// غيّر رقم النسخة (v1 -> v2 ...) كل ما تعدّل في الموقع عشان التحديث يوصل للناس
const CACHE = "elpop-v1";
const FONTS = "elpop-fonts-v1";

// ملفات الموقع نفسه
const FILES = [
  "./",
  "./index.html",
  "./style.css",
  "./script.js",
  "./manifest.json",
  "./icon-192.png",
  "./icon-512.png",
  "./icon-maskable-512.png",
  "./apple-touch-icon.png"
];

self.addEventListener("install", (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(FILES)));
  self.skipWaiting();
});

self.addEventListener("activate", (e) => {
  e.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(
        keys.filter((k) => k !== CACHE && k !== FONTS).map((k) => caches.delete(k))
      )
    )
  );
  self.clients.claim();
});

self.addEventListener("fetch", (e) => {
  const req = e.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);

  // خطوط جوجل (Lalezar + Tajawal): تتخزّن أول مرة بنت وتشتغل بعدها أوفلاين
  if (url.hostname === "fonts.googleapis.com" || url.hostname === "fonts.gstatic.com") {
    e.respondWith(
      caches.open(FONTS).then((cache) =>
        cache.match(req).then((cached) => {
          const network = fetch(req)
            .then((res) => {
              cache.put(req, res.clone());
              return res;
            })
            .catch(() => cached);
          return cached || network;
        })
      )
    );
    return;
  }

  // باقي الموقع: من الكاش الأول، وإلا من النت
  e.respondWith(
    caches.match(req).then(
      (cached) =>
        cached ||
        fetch(req).catch(() => caches.match("./index.html"))
    )
  );
});
