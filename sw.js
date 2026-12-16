/* ĐENIS Label Generator — offline support and update control.
   The installed app always opens the version it has stored (works offline).
   A new version published on GitHub is downloaded in the background and waits;
   the app then asks the user to update (Update now / Later). Nothing changes until they agree. */
const VERSION = 'v1.50';
const CACHE = 'denis-labels-' + VERSION;
const FILES = ['./', './index.html', './manifest.webmanifest', './README.md',
  './icons/icon-192.png', './icons/icon-512.png', './icons/icon-maskable-512.png', './icons/apple-touch-icon.png'];

self.addEventListener('install', e => {
  // fetch fresh copies (bypass the HTTP cache) so the stored version is exactly the published one
  e.waitUntil(caches.open(CACHE).then(c => Promise.all(FILES.map(f =>
    fetch(new Request(f, { cache: 'reload' })).then(res => { if (res.ok) return c.put(f, res); })
  ))));
  // no skipWaiting(): the new version waits until the user agrees
});

self.addEventListener('message', e => {
  if (e.data === 'SKIP_WAITING') self.skipWaiting();
  if (e.data === 'VERSION' && e.source) e.source.postMessage({ type: 'VERSION', version: VERSION });
});

self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith('denis-labels-') && k !== CACHE).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});

self.addEventListener('fetch', e => {
  const r = e.request;
  if (r.method !== 'GET' || new URL(r.url).origin !== location.origin) return;
  const url = new URL(r.url);
  // the update check reads sw.js and README.md straight from the network
  if (url.pathname.endsWith('/sw.js') || url.searchParams.has('fresh')) return;
  e.respondWith(
    caches.open(CACHE).then(c => c.match(r, { ignoreSearch: r.mode === 'navigate' })
      .then(m => m || (r.mode === 'navigate' ? c.match('./index.html') : undefined))
      .then(m => m || fetch(r).then(res => { if (res.ok) c.put(r, res.clone()); return res; })))
      .catch(() => caches.match('./index.html'))
  );
});
