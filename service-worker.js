const CACHE_NAME = 'namaz-vakitleri-v1';
const urlsToCache = [
  '/',
  '/index.html',
  '/manifest.json'
];

// Kurulum - dosyaları önbelleğe al
self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then(cache => {
        console.log('Önbellek açıldı');
        return cache.addAll(urlsToCache);
      })
  );
});

// Aktivasyon - eski önbellekleri temizle
self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys().then(cacheNames => {
      return Promise.all(
        cacheNames.map(cacheName => {
          if (cacheName !== CACHE_NAME) {
            console.log('Eski önbellek siliniyor:', cacheName);
            return caches.delete(cacheName);
          }
        })
      );
    })
  );
});

// Fetch - önce önbellekten, sonra networkten
self.addEventListener('fetch', event => {
  event.respondWith(
    caches.match(event.request)
      .then(response => {
        // Önbellekte varsa onu döndür
        if (response) {
          return response;
        }
        
        // Yoksa networkten al
        return fetch(event.request).then(response => {
          // Geçerli bir response değilse direkt döndür
          if (!response || response.status !== 200 || response.type !== 'basic') {
            return response;
          }
          
          // Response'u klonla (bir kere okunabiliyor)
          const responseToCache = response.clone();
          
          // Önbelleğe ekle
          caches.open(CACHE_NAME).then(cache => {
            cache.put(event.request, responseToCache);
          });
          
          return response;
        });
      })
      .catch(() => {
        // Network hatası - offline mesajı göster
        return new Response('Offline - İnternet bağlantısı yok', {
          status: 503,
          statusText: 'Service Unavailable',
          headers: new Headers({
            'Content-Type': 'text/plain'
          })
        });
      })
  );
});
