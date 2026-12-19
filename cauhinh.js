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
    apiKey: '',
    authDomain: '',
    projectId: '',
    storageBucket: '',
    messagingSenderId: '',
    appId: ''
  },

  // 3) Khoá Web Push (Firebase → Cài đặt dự án → Cloud Messaging → Web Push certificates)
  vapidKey: ''
};
