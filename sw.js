self.addEventListener('fetch',()=>{});
self.addEventListener('push',e=>{e.waitUntil(self.registration.showNotification('🏡 بيت الحكّاء: حدوتة الليلة وصلت',{body:'افتح التطبيق واسمع الحدوتة قبل النوم',dir:'rtl',lang:'ar'}))});
self.addEventListener('notificationclick',e=>{e.notification.close();e.waitUntil(clients.matchAll({type:'window',includeUncontrolled:true}).then(l=>{if(l.length)return l[0].focus();return clients.openWindow('./')}))});
