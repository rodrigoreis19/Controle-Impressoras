self.addEventListener('install', function() {
  self.skipWaiting();
});

self.addEventListener('activate', function(event) {
  event.waitUntil(self.clients.claim());
});
```[cite: 7]

Qual é o próximo ficheiro do repositório que pretende enviar para análise?
