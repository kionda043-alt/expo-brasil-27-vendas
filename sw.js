// Remove o service worker da versão anterior e limpa o cache antigo.
self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil((async()=>{
  const keys=await caches.keys();await Promise.all(keys.map(k=>caches.delete(k)));
  await self.registration.unregister();
  const cl=await self.clients.matchAll({type:'window'});cl.forEach(c=>{try{c.navigate(c.url)}catch(err){}});
})()));
