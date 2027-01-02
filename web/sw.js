// Offline support: answer from the cache at once. The deploy workflow puts the commit
// into VERSION, so every deploy fills a new cache and all files change together; it
// shows up on the visit after the next one is loaded. Without a version (while
// developing) each file is refreshed in the background instead.
const VERSION = 'dev';
// github.io projects share one origin, so only touch caches with our prefix. It is the first name of
// the repository and stays, so that an update also finds the caches from before the game was renamed.
const PREFIX = 'dinosaurtutor-';
const CACHE = PREFIX + VERSION;
const SHELL = [
  './',
  'style.css',
  'fonts/fonts.css',
  'fonts/andika-400.woff2',
  'fonts/andika-400-ext.woff2',
  'fonts/andika-700.woff2',
  'fonts/andika-700-ext.woff2',
  'fonts/baloo2.woff2',
  'fonts/baloo2-ext.woff2',
  'fonts/lilita-one.woff2',
  'js/native.js',
  'js/state.js',
  'js/scenery.js',
  'js/dinos.js',
  'js/unicorn.js',
  'js/reading.js',
  'js/reading-de.js',
  'js/reading-en.js',
  'js/picture-games.js',
  'js/grammar-de.js',
  'js/grammar-en.js',
  'js/backup.js',
  'js/texts.js',
  'js/ages.js',
  'js/sound.js',
  'js/scene.js',
  'js/themes.js',
  'js/sums.js',
  'js/tasks.js',
  'js/round.js',
  'js/screens.js',
  'js/parents.js',
  'js/store.js',
  'js/input.js',
  'privacy.css',
  'privacy-de.html',
  'privacy-en.html',
  'arbeitsblaetter.pdf',
  'manifest-de.webmanifest',
  'manifest-en.webmanifest',
  'icons/icon.svg',
  'icons/icon-192.png',
  'icons/icon-512.png',
  'icons/apple-touch-icon.png',
  'manifest-unicorn-de.webmanifest',
  'manifest-unicorn-en.webmanifest',
  'icons/unicorn.svg',
  'icons/unicorn-192.png',
  'icons/unicorn-512.png',
  'icons/unicorn-touch-icon.png',
];
self.addEventListener('install', event => {
  event.waitUntil(
    (async () => {
      const cache = await caches.open(CACHE);
      await cache.addAll(SHELL.map(url => new Request(url, { cache: 'reload' })));
      await self.skipWaiting();
    })(),
  );
});

self.addEventListener('activate', event => {
  event.waitUntil(
    (async () => {
      for (const key of await caches.keys()) {
        if (key.startsWith(PREFIX) && key !== CACHE) await caches.delete(key);
      }
      await self.clients.claim();
    })(),
  );
});

self.addEventListener('fetch', event => {
  const { request } = event;
  if (request.method !== 'GET') return;
  const url = new URL(request.url);
  if (url.origin !== location.origin) return;

  // The game is a single page, kept as './'; the worksheets open as themselves.
  const page = request.mode === 'navigate' && /\/(index\.html)?$/.test(url.pathname);
  const key = page ? './' : request;
  const cached = caches.open(CACHE).then(cache => cache.match(key));
  const refresh = async () => {
    const res = await fetch(request, { cache: 'no-cache' });
    if (res.status === 200) await (await caches.open(CACHE)).put(key, res.clone());
    return res;
  };

  if (VERSION === 'dev') {
    const fresh = refresh();
    event.waitUntil(fresh.catch(() => {}));
    event.respondWith(cached.then(hit => hit || fresh));
  } else {
    event.respondWith(cached.then(hit => hit || refresh()));
  }
});
