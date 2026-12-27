const CACHE='fuel-v149.1';self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(['./','./index.html','./heading-log.svg?v=130','./heading-eat.svg','./heading-fit.svg','./heading-sleep.svg?v=128','./heading-calories.svg','./manifest.json','./icon.svg','./manifest.json?v=68','./icon.svg?v=40','./wordmark.png?v=1','./privacy.html?v=119','./app-icon-180.png?v=1','./app-icon-192.png?v=1','./app-icon-512.png?v=1'])).then(()=>self.skipWaiting())));self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k.startsWith('fuel-')&&k!==CACHE).map(k=>caches.delete(k))))));self.addEventListener('fetch',event=>{
 const req=event.request,url=new URL(req.url),scope=new URL(self.registration.scope);
 if(req.method!=='GET'||url.origin!==scope.origin)return;
 const privacyPage=url.pathname===new URL('privacy.html',scope).pathname;
 const appNavigation=req.mode==='navigate'&&(url.pathname===scope.pathname||url.pathname===new URL('index.html',scope).pathname);
 event.respondWith((async()=>{
  try{
   const response=await fetch(req,(appNavigation||privacyPage)?{cache:'no-cache'}:undefined);
   if(appNavigation&&response.ok&&response.headers.get('content-type')?.includes('text/html')){
    try{
     const cache=await caches.open(CACHE);
     await cache.put(new URL('index.html',scope).href,response.clone());
     await cache.put(scope.href,response.clone());
    }catch{}
   }
   return response;
  }catch{
   const cache=await caches.open(CACHE);
   return (await cache.match(req))||(appNavigation?await cache.match(new URL('index.html',scope).href):null)||Response.error();
  }
 })());
});
self.addEventListener('push',event=>{event.waitUntil((async()=>{let data={};try{data=event.data?.json()||{}}catch{}const title='Eat Fit Sleep Log',body=typeof data.body==='string'?data.body:'Your diary has an update.';await self.registration.showNotification(title,{body,icon:'./icon.svg',badge:'./icon.svg',silent:data.sound===false,tag:'appitite-'+(data.kind||'update'),data:{url:self.registration.scope}});if(data.badge!==false&&typeof self.navigator.setAppBadge==='function')try{await self.navigator.setAppBadge()}catch{}})())});
self.addEventListener('notificationclick',event=>{event.notification.close();event.waitUntil((async()=>{const url=self.registration.scope;const windows=await self.clients.matchAll({type:'window',includeUncontrolled:true});for(const client of windows){if(client.url.startsWith(url)){await client.focus();return}}await self.clients.openWindow(url)})())});
