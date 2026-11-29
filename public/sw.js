self.addEventListener('install',event=>{self.skipWaiting()});
self.addEventListener('activate',event=>{event.waitUntil(self.clients.claim())});
self.addEventListener('push',event=>{
  let data={title:'Nhắc việc xử lý công văn',body:'Bạn có công văn hoặc công việc sắp đến hạn xử lý.',url:'/'};
  try{if(event.data)data={...data,...event.data.json()}}catch{}
  event.waitUntil(self.registration.showNotification(data.title,{body:data.body,icon:'/icon-192.png',badge:'/icon-192.png',tag:data.tag||'van-ban-reminder',renotify:true,requireInteraction:true,data:{url:data.url||'/'}}));
});
self.addEventListener('notificationclick',event=>{event.notification.close();event.waitUntil((async()=>{const url=event.notification.data?.url||'/';const list=await clients.matchAll({type:'window',includeUncontrolled:true});for(const client of list){if('focus'in client){await client.focus();return}}if(clients.openWindow)await clients.openWindow(url)})())});
