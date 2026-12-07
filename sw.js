// Сайт переехал на https://crystalclean-bg.ru/ — удаляем старый кэш и отключаемся
self.addEventListener("install",function(){self.skipWaiting()});
self.addEventListener("activate",function(e){
  e.waitUntil((async function(){
    var ks=await caches.keys();await Promise.all(ks.map(function(k){return caches.delete(k)}));
    await self.registration.unregister();
    var cl=await self.clients.matchAll({type:"window"});
    cl.forEach(function(c){try{c.navigate("https://crystalclean-bg.ru/")}catch(x){}});
  })());
});
self.addEventListener("fetch",function(){});
