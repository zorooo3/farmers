/*
 * Makes FarmEazy open without internet after the first visit.
 *
 * WHEN YOU CHANGE ANY FILE AND DEPLOY AGAIN: raise the number in CACHE below.
 * Phones then download the whole new version together and show it on the next visit.
 * On localhost the newest files are always used first, so you can edit freely.
 */
var CACHE = 'farmeazy-5';
var FILES = [
  './',
  'css/style.css',
  'js/i18n.js', 'js/calc.js', 'js/data.js', 'js/needs.js', 'js/icons.js', 'js/core.js', 'js/pages.js', 'js/needs-pages.js', 'js/app.js',
  'fonts/noto-sans.woff2', 'fonts/noto-sans-rupee.woff2',
  'fonts/baloo-2-latin.woff2', 'fonts/baloo-2-rupee.woff2', 'fonts/baloo-2-devanagari.woff2', 'fonts/baloo-tamma-2-kannada.woff2',
  'fonts/noto-sans-devanagari.woff2', 'fonts/noto-sans-kannada.woff2',
  'assets/cold.webp', 'assets/crops/chilli.webp', 'assets/crops/maize.webp', 'assets/crops/onion.webp', 'assets/crops/paddy.webp', 'assets/crops/potato.webp', 'assets/crops/ragi.webp', 'assets/crops/tomato.webp', 'assets/crops/wheat.webp', 'assets/farmer.webp', 'assets/godown.webp', 'assets/group.webp', 'assets/hero-1600.webp', 'assets/hero-800.webp', 'assets/lorry.webp', 'assets/mandi.webp', 'assets/pickup.webp', 'assets/porters.webp', 'assets/shed.webp', 'assets/truck.webp',
  'CREDITS.md', 'manifest.json', 'icons/icon.svg', 'icons/icon-192.png', 'icons/icon-512.png'
];

self.addEventListener('install', function (e) {
  e.waitUntil(caches.open(CACHE).then(function (c) {
    return c.addAll(FILES.map(function (f) { return new Request(f, { cache: 'reload' }); }));
  }));
});

self.addEventListener('activate', function (e) {
  e.waitUntil(caches.keys().then(function (names) {
    return Promise.all(names.filter(function (n) { return n.indexOf('farmeazy-') === 0 && n !== CACHE; })
      .map(function (n) { return caches.delete(n); }));
  }).then(function () { return self.clients.claim(); }));
});

self.addEventListener('fetch', function (e) {
  var req = e.request;
  var root = self.registration.scope;
  var url = req.url.split(/[?#]/)[0];
  if (req.method !== 'GET' || url.indexOf(root) !== 0) return;
  var key = url === root + 'index.html' ? root : url;
  var local = /^(localhost|127\.0\.0\.1)$/.test(self.location.hostname);

  function saved() {
    return caches.open(CACHE).then(function (c) { return c.match(key); });
  }
  e.respondWith(local
    ? fetch(url, { cache: 'no-cache' }).catch(function (err) {
      return saved().then(function (hit) { if (hit) return hit; throw err; });
    })
    : saved().then(function (hit) { return hit || fetch(req); }));
});
