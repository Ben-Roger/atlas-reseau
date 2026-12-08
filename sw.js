// Atlas réseau & smartphone — always try the network (bypassing the HTTP cache), fall back to the cache offline
const C = 'atlas-v2';
const CORE = ['./', 'index.html', 'regions_stats.json', 'regions_geo.json', 'terrain.png', 'france_4g.png', 'germany_4g.png', 'canada_lte.png', 'usa_4g.png', 'manifest.webmanifest', 'icon-192.png', 'icon-180.png',
  'https://cdn.jsdelivr.net/npm/echarts@4.9.0/dist/echarts.min.js', 'https://cdn.jsdelivr.net/npm/echarts@4.9.0/map/js/world.js'];
self.addEventListener('install', e => { e.waitUntil(caches.open(C).then(c => Promise.all(CORE.map(u => c.add(u).catch(() => {}))))); self.skipWaiting(); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== C).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  const own = new URL(e.request.url).origin === location.origin;
  const req = own ? new Request(e.request, {cache: 'no-cache'}) : e.request;
  e.respondWith(fetch(req).then(r => { if (r.ok || r.type === 'opaque') { const cp = r.clone(); caches.open(C).then(c => c.put(e.request, cp)); } return r; }).catch(() => caches.match(e.request, {ignoreSearch: true})));
});
