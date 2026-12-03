const cacheName = 'lockin-pwa-v9';
const files = ['./', './index.html', './manifest.webmanifest', './lockin-logo-180.png', './lockin-logo-192.png', './lockin-logo-512.png'];

self.addEventListener('install', event => {
  event.waitUntil(caches.open(cacheName).then(cache => cache.addAll(files)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', event => {
  event.waitUntil(caches.keys().then(keys => Promise.all(
    keys.filter(key => key.startsWith('lockin-pwa-') && key !== cacheName)
      .map(key => caches.delete(key))
  )).then(() => self.clients.claim()));
});

self.addEventListener('fetch', event => {
  const { request } = event;
  if (new URL(request.url).pathname.startsWith('/.netlify/')) return;
  if (request.method !== 'GET' || new URL(request.url).origin !== self.location.origin) return;

  if (request.mode === 'navigate') {
    event.respondWith(fetch(request).then(async response => {
      if (response && response.ok) {
        const cache = await caches.open(cacheName);
        cache.put('./index.html', response.clone());
      }
      return response;
    }).catch(async () => {
      const cache = await caches.open(cacheName);
      return cache.match('./index.html');
    }));
    return;
  }

  event.respondWith(caches.open(cacheName).then(async cache =>
    (await cache.match(request)) || fetch(request)
  ));
});
self.addEventListener('push',event=>{
 let data={};try{data=event.data.json()}catch(e){}
 event.waitUntil(self.registration.showNotification(data.title||'LockIn',{body:data.body||'Ton minuteur est terminé.',icon:'./lockin-logo-192.png',tag:'lockin-timer',data:{url:'./#timer'}}));
});
self.addEventListener('notificationclick',event=>{event.notification.close();event.waitUntil(self.clients.matchAll({type:'window',includeUncontrolled:true}).then(async clients=>{for(const c of clients){if(new URL(c.url).origin===self.location.origin){await c.focus();return c.navigate('./#timer');}}return self.clients.openWindow('./#timer');}));});
