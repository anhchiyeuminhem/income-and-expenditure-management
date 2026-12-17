# Income and Expenditure Management System

Đồ án cá nhân cuối kỳ môn **Phát triển và thiết kế web** — Hệ thống quản lý thu chi cá nhân theo kiến trúc **Client–Server (CSR + RESTful API)**.

## Tính năng chính
- **Tổng quan dòng tiền:** Tự động tính **Current Balance**, **Total Income**, **Total Expenses** theo đơn vị `VND`.
- **Quản lý giao dịch:** Thêm khoản thu/chi mới, xóa giao dịch theo ID, lưu trữ bền vững vào `transactions.json`.
- **Tra cứu & Lọc tức thì:** Tìm kiếm theo mô tả/danh mục và lọc theo loại `Income` / `Expense`.
- **Responsive UI:** Giao diện tự động co giãn trên cả máy tính và điện thoại.

## Cấu trúc thư mục
```text
├── index.html          # Giao diện chính (HTML5)
├── stylesheet.css      # Định dạng & Responsive (CSS3)
├── app.js              # Xử lý DOM, sự kiện & Fetch API (JavaScript ES6)
├── server.js           # Máy chủ Node.js + Express RESTful API
├── transactions.json   # Tệp lưu trữ dữ liệu JSON
├── package.json        # Khai báo dự án & thư viện Express
└── Do_An_Web1_Quan_Ly_Thu_Chi.pptx  # Slide báo cáo đồ án
```

## Cài đặt và chạy dự án
```bash
npm install
npm start
```
Mở trình duyệt tại: **http://localhost:3000**

## RESTful API Endpoints
- `GET /api/transactions` — Lấy danh sách giao dịch
- `POST /api/transactions` — Thêm giao dịch mới
- `DELETE /api/transactions/:id` — Xóa giao dịch theo ID

Trường Đại học Công nghệ thông tin-ĐHQG TP.HCM |
Họ và tên: Lê Hoàng Nguyên |
MSSV: 26560041

Giảng viên hướng dẫn: TS. Nguyễn Thanh Bình
