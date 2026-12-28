/* Keeps a copy of the page so it opens without a connection. Online, the newest version wins. */
const CACHE = 'ffx-card-editor';
const FILES = ['./', 'index.html', 'manifest.webmanifest', 'icon-192.png', 'icon-512.png'];
self.addEventListener('install', e => e.waitUntil(
  caches.open(CACHE).then(c => c.addAll(FILES.map(f => new Request(f, { cache: 'reload' })))).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', e => {
  const url = new URL(e.request.url);
  if (e.request.method !== 'GET' || url.origin !== location.origin) return;
  const fresh = fetch(e.request.url, { cache: 'no-cache' }).then(async r => {
    if (r.ok) await (await caches.open(CACHE)).put(url.origin + url.pathname, r.clone());
    return r;
  });
  const saved = () => caches.open(CACHE).then(c => c.match(url.origin + url.pathname));
  /* A slow connection gets the saved copy after 3 seconds. */
  const slow = new Promise(r => setTimeout(r, 3000)).then(saved).then(r => r || fresh);
  e.respondWith(Promise.race([fresh.catch(async x => await saved() || Promise.reject(x)), slow]));
  e.waitUntil(fresh.catch(() => {}));
});
