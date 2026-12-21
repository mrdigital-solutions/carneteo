// L'application est partie sur app.carneteo.mrdigitalsolutions.fr. Il ne reste ici que les notifications déjà activées.
const APP='https://app.carneteo.mrdigitalsolutions.fr'
self.addEventListener('install',()=>self.skipWaiting())
self.addEventListener('activate',e=>e.waitUntil((async()=>{for(const k of await caches.keys())if(k.startsWith('carneteo-'))await caches.delete(k);await self.clients.claim()})()))
self.addEventListener('push',e=>{let d={};try{d=e.data.json()}catch{}
 e.waitUntil(self.registration.showNotification(d.title||'Carnetéo',{body:d.body||'',icon:'/192.png',badge:'/192.png',tag:d.tag||'carneteo',data:{url:d.url||'/'}}))})
self.addEventListener('notificationclick',e=>{e.notification.close();const p=String(e.notification.data?.url||'/');e.waitUntil(clients.openWindow(new URL(p.startsWith('/')?p:'/',APP).href))})
