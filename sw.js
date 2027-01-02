// 조각보: 한 번 열면 인터넷 없이도 켜지고(연습), 새 판은 뒤에서 받아 다음에 쓴다
const CACHE = 'jogakbo-d000aea38d', FONTS = 'jogakbo-fonts', CORE = ["./", "./index.html", "./manifest.webmanifest", "./icons/icon-192.png", "./icons/icon-512.png", "./icons/apple-touch-icon.png", "./icons/favicon-32.png"];
self.addEventListener('install', e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(CORE.map(u => new Request(u, { cache: 'reload' })))).then(() => self.skipWaiting())); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith('jogakbo-') && k !== CACHE && k !== FONTS).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', e => {
  const q = e.request; if (q.method !== 'GET') return; const u = new URL(q.url);
  if (u.origin === location.origin) { if (q.mode === 'navigate' && /(\/|index\.html)$/.test(u.pathname)) { e.respondWith(caches.open(CACHE).then(async c => (await c.match('./index.html')) || fetch(q))); return; } e.respondWith(caches.match(q).then(r => r || fetch(q))); return; }
  if (u.hostname === 'fonts.googleapis.com' || u.hostname === 'fonts.gstatic.com') e.respondWith(caches.open(FONTS).then(async c => { const h = await c.match(q); if (h) return h; try { const r = await fetch(q); c.put(q, r.clone()); return r; } catch (_) { return Response.error(); } }));
});
