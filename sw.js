/* Practice Deck offline cache — Hobartics FTC 37028
   Caches only the Practice Deck app files. Other site requests go to the network. */
var CACHE = 'practicedeck-v23';
var ASSETS = [
  './practicedeck.html',
  './practicedeck.css?v=12',
  './practicedeck.js?v=19',
  './practicedeck.webmanifest',
  './styles.css?v=11',
  './main.js?v=6',
  './i18n.js?v=2',
  './assets/fonts/fonts.css',
  './assets/fonts/instrument-serif.css',
  './assets/fonts/2ddf82-WnznHAc5bAfYB2QRah7pcpNvOx-pjSx6eIWpYQ.woff2',
  './assets/fonts/ca0ae6-qkB9XvYC6trAT55ZBi1ueQVIjQTD-JrIH2G7nytkHRyQ8p4wUje6bg.woff2',
  './assets/fonts/is-jizBRFtNs2ka5fXjeivQ4LroWlx-6zUTjg.woff2',
  './assets/fonts/is-jizHRFtNs2ka5fXjeivQ4LroWlx-6zAjjH7M.woff2',
  './assets/hobartics-logo.webp'
];

self.addEventListener('install', function (event) {
  event.waitUntil(
    caches.open(CACHE)
      .then(function (cache) { return cache.addAll(ASSETS); })
      .then(function () { return self.skipWaiting(); })
  );
});

self.addEventListener('activate', function (event) {
  event.waitUntil(
    caches.keys()
      .then(function (keys) {
        return Promise.all(keys.filter(function (k) { return k.indexOf('practicedeck-') === 0 && k !== CACHE; }).map(function (k) { return caches.delete(k); }));
      })
      .then(function () { return self.clients.claim(); })
  );
});

self.addEventListener('fetch', function (event) {
  var req = event.request;
  if (req.method !== 'GET') return;
  var url = new URL(req.url);
  if (url.origin !== self.location.origin) return;
  event.respondWith(
    caches.match(req).then(function (hit) {
      if (hit) return hit;
      // Pretty URL /practicedeck works offline too.
      if (req.mode === 'navigate' && (url.pathname === '/practicedeck' || url.pathname === '/practicedeck/')) {
        return caches.match(new URL('./practicedeck.html', self.location).href).then(function (page) {
          return page || fetch(req);
        });
      }
      return fetch(req);
    })
  );
});
