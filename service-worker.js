// Service Worker para PIGE - Funcionamiento Offline
const CACHE_NAME = 'pige-platform-v2';
const urlsToCache = [
  './',
  './index.html',
  './login.html', 
  './registro.html',
  './css/style.css',
  './js/script.js',
  './js/database.js',
  './data/usuario.json',
  'https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&display=swap'
];

// Instalación del Service Worker
self.addEventListener('install', function(event) {
  console.log('🛠️ Service Worker: Instalando...');
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then(function(cache) {
        console.log('📦 Service Worker: Almacenando en caché');
        return cache.addAll(urlsToCache);
      })
      .then(() => {
        console.log('✅ Service Worker: Instalación completada');
        return self.skipWaiting();
      })
  );
});

// Activación del Service Worker
self.addEventListener('activate', function(event) {
  console.log('🚀 Service Worker: Activando...');
  event.waitUntil(
    caches.keys().then(function(cacheNames) {
      return Promise.all(
        cacheNames.map(function(cacheName) {
          if (cacheName !== CACHE_NAME) {
            console.log('🗑️ Service Worker: Eliminando caché antigua', cacheName);
            return caches.delete(cacheName);
          }
        })
      );
    }).then(() => {
      console.log('✅ Service Worker: Activación completada');
      return self.clients.claim();
    })
  );
});

// Interceptar solicitudes
self.addEventListener('fetch', function(event) {
  event.respondWith(
    caches.match(event.request)
      .then(function(response) {
        // Devuelve la respuesta en caché o busca en la red
        if (response) {
          console.log('📨 Service Worker: Sirviendo desde caché', event.request.url);
          return response;
        }
        
        console.log('🌐 Service Worker: Buscando en red', event.request.url);
        return fetch(event.request).then(function(response) {
          // Verifica si recibimos una respuesta válida
          if(!response || response.status !== 200 || response.type !== 'basic') {
            return response;
          }

          // Clona la respuesta para almacenarla en caché
          var responseToCache = response.clone();

          caches.open(CACHE_NAME)
            .then(function(cache) {
              cache.put(event.request, responseToCache);
            });

          return response;
        });
      })
      .catch(function() {
        // Fallback para cuando no hay conexión
        console.log('❌ Service Worker: Error de conexión');
        return new Response('PIGE - Modo Offline', {
          status: 503,
          statusText: 'Service Unavailable',
          headers: new Headers({
            'Content-Type': 'text/html'
          })
        });
      })
  );
});

console.log('✅ Service Worker cargado correctamente');