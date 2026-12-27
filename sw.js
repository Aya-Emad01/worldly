/* WORLD LY service worker.
   The build stamp in this worker's own URL (sw.js?v=<stamp>) names the cache,
   so a new deploy installs a new worker, fills a new cache and drops the old
   ones. Every asset is requested with the stamped URL from index.html, so an
   old cached entry can never answer a new build. */
const VERSION = new URL(self.location.href).searchParams.get('v') || 'dev';
const CACHE = 'worldly-' + VERSION;
const SHELL = [
  './',
  './index.html',
  './offline.html',
  './manifest.webmanifest',
  './assets/icons/icon-192.png',
  './assets/icons/icon-512.png',
  './assets/icons/maskable-512.png',
  './assets/icons/apple-touch-icon.png'
];

async function addAll(cache, urls, batch = 8) {
  // Add what exists and keep going: one missing file must never fail the install.
  for (let i = 0; i < urls.length; i += batch) {
    await Promise.all(urls.slice(i, i + batch).map((u) => cache.add(new Request(u, { cache: 'reload' })).catch(() => {})));
  }
}

async function precache() {
  const cache = await caches.open(CACHE);
  await addAll(cache, SHELL);
  // Flags and font files are requested at runtime, not from index.html, so the
  // build writes them into a manifest and the worker takes the whole set.
  try {
    const mres = await fetch('./precache-manifest.json', { cache: 'no-store' });
    if (mres && mres.ok) {
      const list = await mres.json();
      if (Array.isArray(list) && list.length) await addAll(cache, list, 10);
    }
  } catch (e) {}
  // The shell's stamped script/style URLs come straight from the live HTML.
  try {
    const res = await fetch('./index.html', { cache: 'no-store' });
    if (res && res.ok) {
      const html = await res.clone().text();
      await cache.put('./index.html', res);
      const urls = new Set();
      const re = /(?:src|href)="([^"]+?\.(?:js|css))(\?[^"]*)?"/g;
      let m;
      while ((m = re.exec(html))) urls.add(m[1] + (m[2] || ''));
      await addAll(cache, [...urls]);
    }
  } catch (e) {}
}

self.addEventListener('install', (event) => {
  event.waitUntil(precache().then(() => self.skipWaiting()));
});

self.addEventListener('activate', (event) => {
  event.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k)));
    await self.clients.claim();
  })());
});

self.addEventListener('message', (event) => {
  if (event.data === 'skip-waiting') self.skipWaiting();
});

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;

  if (req.mode === 'navigate') {
    event.respondWith((async () => {
      try {
        const res = await fetch(req);
        const cache = await caches.open(CACHE);
        cache.put('./index.html', res.clone());
        return res;
      } catch (e) {
        const cache = await caches.open(CACHE);
        return (await cache.match('./index.html')) || (await cache.match('./offline.html')) || Response.error();
      }
    })());
    return;
  }

  event.respondWith((async () => {
    const cache = await caches.open(CACHE);
    const hit = await cache.match(req, { ignoreSearch: false });
    if (hit) return hit;
    try {
      const res = await fetch(req);
      if (res && res.ok && res.type === 'basic') cache.put(req, res.clone());
      return res;
    } catch (e) {
      return (await cache.match('./offline.html')) || Response.error();
    }
  })());
});
