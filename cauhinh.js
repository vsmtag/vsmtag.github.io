// =============================================================
//  CẤU HÌNH TRANG VỎ "CHẤM CÔNG AG"
//  Chỉ cần sửa file này. Giữ nguyên dấu nháy ' ' và dấu phẩy.
// =============================================================
self.VSMT = {

  // 1) Link app chấm công (link có đuôi /exec trong Apps Script → Triển khai)
  appUrl: 'https://script.google.com/macros/s/AKfycbzTPtWH3DcxsxuKW6TgmKNPIZOOT7099_S7PhZyya2JdSv7i_CgvrkRrbqjHZNKkXdC/exec',

  // 2) Firebase: dán các giá trị trong "firebaseConfig" (Firebase → Cài đặt dự án → Ứng dụng web)
  //    Để trống nếu chưa làm phần thông báo, trang vẫn chạy bình thường.
  firebase: {
    apiKey: 'AIzaSyDoVtwDUZR4UoplaVMh0zfQjYF6TLIUVdU',
    authDomain: 'chamcong-ag.firebaseapp.com',
    projectId: 'chamcong-ag',
    storageBucket: 'chamcong-ag.firebasestorage.app',
    messagingSenderId: '204243716830',
    appId: '1:204243716830:web:e5d49db8b7fc2af2dc904f'
  },

  // 3) Khoá Web Push (Firebase → Cài đặt dự án → Cloud Messaging → Web Push certificates)
  vapidKey: 'BBrD4exB2xH6LueXp752C2iWolllfKTtKcOjWbUAj7sSUoCvfDAUbClmIx6lhtkYjuPf_-qr-C9Oe5QLWCoH_yA'
};
};
if(self.document){const l=document.createElement('link');l.rel='stylesheet';l.href='maytinh.css';l.media='(min-width:1024px) and (any-pointer:fine)';document.head.appendChild(l)} // GIAO DIỆN MÁY TÍNH, KHÔNG XOÁ
