self.addEventListener('install', e => {
  e.waitUntil(caches.open('freedom-runner').then(cache => {
    return cache.addAll([
      './',
      './index.html',
      './manifest.json',
      './flap.wav',
      './point.wav',
      './crash.wav'
    ]);
  }));
});
self.addEventListener('fetch', e => {
  e.respondWith(caches.match(e.request).then(resp => resp || fetch(e.request)));
});