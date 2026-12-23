// Offline support: answer from the cache at once. The deploy workflow puts the commit
// into VERSION, so every deploy fills a new cache and all files change together; it
// shows up on the visit after the next one is loaded. Without a version (while
// developing) each file is refreshed in the background instead.
const VERSION = 'dev';
// github.io projects share one origin, so only touch caches with our prefix.
const PREFIX = 'dinosaurtutor-';
const CACHE = PREFIX + VERSION;
const SHELL = [
  './',
  'style.css',
  'js/state.js',
  'js/scenery.js',
  'js/dinos.js',
  'js/unicorn.js',
  'js/reading.js',
  'js/picture-games.js',
  'js/grammar.js',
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
  'js/input.js',
  'arbeitsblaetter.pdf',
  'manifest.webmanifest',
  'icons/icon.svg',
  'icons/icon-192.png',
  'icons/icon-512.png',
  'icons/apple-touch-icon.png',
  'manifest-unicorn.webmanifest',
  'icons/unicorn.svg',
  'icons/unicorn-192.png',
  'icons/unicorn-512.png',
  'icons/unicorn-touch-icon.png',
];
// Must match the stylesheet link in index.html.
const FONT_CSS =
  'https://fonts.googleapis.com/css2?family=Andika:wght@400;700&family=Baloo+2:wght@600;800&family=Lilita+One&display=swap';
const FONT_HOSTS = ['fonts.googleapis.com', 'fonts.gstatic.com'];

async function cacheFonts(cache) {
  const res = await fetch(FONT_CSS);
  if (!res.ok) return;
  const css = await res.clone().text();
  await cache.put(FONT_CSS, res);
  const urls = [...css.matchAll(/url\((https:[^)]+)\)/g)].map(m => m[1]);
  await cache.addAll([...new Set(urls)]);
}

self.addEventListener('install', event => {
  event.waitUntil(
    (async () => {
      const cache = await caches.open(CACHE);
      await cache.addAll(SHELL.map(url => new Request(url, { cache: 'reload' })));
      await cacheFonts(cache).catch(() => {}); // the game works with fallback fonts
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
  const own = url.origin === location.origin;
  if (!own && !FONT_HOSTS.includes(url.hostname)) return;

  // The game is a single page, kept as './'; the worksheets open as themselves.
  const page = request.mode === 'navigate' && /\/(index\.html)?$/.test(url.pathname);
  const key = page ? './' : request;
  const cached = caches.open(CACHE).then(cache => cache.match(key));
  const refresh = async () => {
    const res = await fetch(request, own ? { cache: 'no-cache' } : {});
    if (res.status === 200) await (await caches.open(CACHE)).put(key, res.clone());
    return res;
  };

  if (own && VERSION === 'dev') {
    const fresh = refresh();
    event.waitUntil(fresh.catch(() => {}));
    event.respondWith(cached.then(hit => hit || fresh));
  } else {
    event.respondWith(cached.then(hit => hit || refresh()));
  }
});
