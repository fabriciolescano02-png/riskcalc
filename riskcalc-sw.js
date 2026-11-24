// Modo sin internet de riskcalc: primero intenta la red (así llegan los cambios)
// y, si no hay conexión, sirve la última copia guardada.
var CACHE = "riskcalc-v1";
var FILES = ["riskcalc.html", "riskcalc.webmanifest", "riskcalc-192.png", "riskcalc-512.png"];
self.addEventListener("install", function(e){
  e.waitUntil(caches.open(CACHE).then(function(c){ return c.addAll(FILES); }));
  self.skipWaiting();
});
self.addEventListener("activate", function(e){ e.waitUntil(self.clients.claim()); });
self.addEventListener("fetch", function(e){
  if(e.request.method !== "GET") return;
  e.respondWith(fetch(e.request).then(function(r){
    var copy = r.clone();
    caches.open(CACHE).then(function(c){ c.put(e.request, copy); });
    return r;
  }).catch(function(){ return caches.match(e.request, {ignoreSearch:true}); }));
});
