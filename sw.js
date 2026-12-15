// Service worker mínimo: solo sirve para que la app sea "instalable".
self.addEventListener('install', function(e){ self.skipWaiting(); });
self.addEventListener('activate', function(e){ self.clients.claim(); });
self.addEventListener('fetch', function(e){ /* sin caché: pasa directo a la red */ });
