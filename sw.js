const CACHE="visioncare-v1";
const FILES=["./","./index.html","./style.css","./app.js","./manifest.json","./icon.svg"];
self.addEventListener("install",event=>event.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES))));
self.addEventListener("activate",event=>event.waitUntil(self.clients.claim()));
self.addEventListener("fetch",event=>{
 if(event.request.method!=="GET")return;
 event.respondWith(caches.match(event.request).then(cached=>cached||fetch(event.request).then(response=>{
  const copy=response.clone();caches.open(CACHE).then(c=>c.put(event.request,copy));return response;
 }).catch(()=>caches.match("./index.html"))));
});
self.addEventListener("push",event=>{
 let data={title:"VisionCare AI",body:"तुमच्या routine ची वेळ झाली आहे."};
 try{data={...data,...event.data.json()}}catch(e){}
 event.waitUntil(self.registration.showNotification(data.title,{body:data.body,icon:"icon.svg",badge:"icon.svg",data:{url:"./"}}));
});
self.addEventListener("notificationclick",event=>{
 event.notification.close();
 event.waitUntil(clients.matchAll({type:"window",includeUncontrolled:true}).then(list=>{
  for(const client of list){if("focus" in client)return client.focus()}
  if(clients.openWindow)return clients.openWindow("./");
 }));
});
