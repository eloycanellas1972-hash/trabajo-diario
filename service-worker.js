const CACHE_NAME = 'furgonetas-cache-v1';
const URLS_TO_CACHE = [
  './',
  './index.html',
  './manifest.json',
  // Añade aquí más archivos si tienes CSS, JS externos o imágenes
];

self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then(cache => cache.addAll(URLS_TO_CACHE))
  );
});

self.addEventListener('fetch', event => {
  event.respondWith(
    caches.match(event.request)
      .then(response => {
        if(response) {
          return response; // Devuelve recurso cacheado si existe
        }
        return fetch(event.request); // Si no, lo descarga de internet
      })
  );
});

self.addEventListener('activate', event => {
  // Limpia caches antiguas si las hubiera
  event.waitUntil(
    caches.keys().then(keys => Promise.all(
      keys.filter(key => key !== CACHE_NAME)
          .map(key => caches.delete(key))
    ))
  );
});
