self.addEventListener('install',event=>{self.skipWaiting()});
self.addEventListener('activate',event=>{event.waitUntil(self.clients.claim())});
self.addEventListener('push',event=>{
  let data={title:'CẢNH BÁO QUÁ HẠN',body:'Bạn có công văn hoặc công việc đã quá hạn xử lý. Vui lòng mở phần mềm để kiểm tra.',url:'/'};
  try{if(event.data)data={...data,...event.data.json()}}catch{}
  event.waitUntil(self.registration.showNotification(data.title,{body:data.body,icon:'/icon-192.png',badge:'/icon-192.png',tag:data.tag||('nhac-viec-'+Date.now()),renotify:true,requireInteraction:true,data:{url:data.url||'/'}}));
});
self.addEventListener('notificationclick',event=>{event.notification.close();event.waitUntil((async()=>{const url=event.notification.data?.url||'/';const list=await clients.matchAll({type:'window',includeUncontrolled:true});for(const client of list){if('focus'in client){await client.focus();return}}if(clients.openWindow)await clients.openWindow(url)})())});
