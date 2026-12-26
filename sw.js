// O InvesteAI mudou para https://investeai.github.io. Este service worker substitui o antigo,
// apaga as cópias guardadas, se desliga e leva as telas abertas para o endereço novo.
self.addEventListener('install', function () { self.skipWaiting(); });
self.addEventListener('activate', function (event) {
  event.waitUntil((async function () {
    var keys = await caches.keys();
    await Promise.all(keys.map(function (k) { return caches.delete(k); }));
    await self.registration.unregister();
    var list = await self.clients.matchAll({ type: 'window' });
    list.forEach(function (c) {
      var path = new URL(c.url).pathname.replace(/^\/investeai(\/|$)/, '/');
      c.navigate('https://investeai.github.io' + path);
    });
  })());
});
