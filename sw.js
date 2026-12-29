// Efface les fichiers gardés par l'ancien jeu sur les appareils, puis se désinstalle.
self.addEventListener("install",()=>self.skipWaiting());
self.addEventListener("activate",e=>e.waitUntil((async()=>{
  for(const k of await caches.keys())if(k.startsWith("memory-"))await caches.delete(k);
  await self.registration.unregister();
})()));
