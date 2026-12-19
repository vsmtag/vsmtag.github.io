// Nhận thông báo đẩy khi app đang đóng (chạy nền)
importScripts('cauhinh.js');
const FB_VER = '10.14.1';
const cfg = self.VSMT || {};
const ready = cfg.firebase && cfg.firebase.apiKey && cfg.firebase.messagingSenderId;

if (ready) {
  importScripts(
    'https://www.gstatic.com/firebasejs/' + FB_VER + '/firebase-app-compat.js',
    'https://www.gstatic.com/firebasejs/' + FB_VER + '/firebase-messaging-compat.js'
  );
  firebase.initializeApp(cfg.firebase);
  firebase.messaging(); // thông báo có tiêu đề + nội dung sẽ tự hiện
}

self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));

// Bấm vào thông báo: mở (hoặc chuyển tới) app
self.addEventListener('notificationclick', e => {
  if (e.notification.data && e.notification.data.FCM_MSG) return; // Firebase tự mở link
  e.notification.close();
  const url = new URL('./', self.registration.scope).href;
  e.waitUntil(self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then(list => {
    for (const c of list) if (c.url.startsWith(url) && 'focus' in c) return c.focus();
    return self.clients.openWindow(url);
  }));
});

// Cần có để điện thoại coi trang là ứng dụng cài được
self.addEventListener('fetch', () => {});
