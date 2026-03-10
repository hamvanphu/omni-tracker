# Kế hoạch Triển khai (Implementation Plan): Omni-Tracker

## Giai đoạn 1: Khởi tạo Dư án (Phase 1: Project Setup)
- [x] Khởi tạo dự án frontend (React + TypeScript + Vite) trong thư mục `frontend/`
- [x] Khởi tạo dự án backend (Node.js + Express + TypeScript) trong thư mục `backend/`
- [x] Tạo file `docker-compose.yml` định nghĩa PostgreSQL & Redis cho môi trường dev tại máy
- [x] Cấu hình ESLint/Prettier trên cả 2 thư mục
- [x] Cài đặt Tailwind CSS, Lucide React, và các dependency giao diện cơ bản cho frontend

## Giai đoạn 2: Cơ sở Hạ tầng Lõi (Phase 2: Core Infrastructure)
- [x] Thiết lập Kết nối Database (Sử dụng Sequelize / Prisma ORM)
- [x] Tạo Data Migrations cho các bảng `Assets`, `Vehicles`, `Subscriptions`, `Reminders`
- [x] Dựng khung xương cho Express REST API (Controllers, Routes, Middlewares)
- [x] Thiết lập Kết nối Redis và background job worker (dùng agenda hoặc bullmq)
- [x] Thiết lập React Router và các file bọc Layout cơ bản trên Frontend

## Giai đoạn 3: Hiện thực hóa Tính năng (Phase 3: Feature Implementation)
- [x] Xây dựng API Tạo Tài sản (POST /assets xử lý payload đa dạng)
- [x] Xây dựng API Lấy Danh sách Tài sản (GET /assets)
- [x] Xây dựng Giao diện Bảng điều khiển (Unified Dashboard) ở Frontend (gọi API lấy assets)
- [x] Tích hợp Form Thêm mới Tài sản với Các trường Động (Xe cộ vs Subs vs SIM)
- [x] Viết logic Node Cron Job / Worker để query các tài sản sắp hết hạn và tạo Reminders
- [x] Xây dựng Trung tâm Thông báo Frontend / Badges Cảnh báo hiển thị các Reminder Tới hạn
- [x] Xây dựng các API cho Hành động "Báo lại (Snooze) / Bỏ qua (Dismiss) / Gia hạn (Renew)"

## Giai đoạn 4: Đánh bóng UI/UX (Phase 4: UI/UX Polish)
- [x] Áp dụng Theme giao diện Tối cao cấp (Premium Dark Mode) & Glassmorphism (theo PRD)
- [x] Căn chỉnh Phân cấp Trực quan cho các mức độ Cảnh báo (Đỏ = Khẩn Cấp, Cam = Cảnh báo)
- [x] Responsive Bảng điều khiển cho trình duyệt trên Thiết bị Di động
- [x] Đảm bảo các Vi tương tác (micro-interactions) chạy mượt trên các thẻ bài (asset cards)

## Giai đoạn 5: Tích hợp & Kiểm thử (Phase 5: Integration & Testing)
- [x] Cấu hình khoảng thời gian scheduler để Test vòng lặp cron job (bằng cách giả lập ngày giờ)
- [x] Xử lý Lỗi đối với việc thiếu các trường thông tin bắt buộc (như chỉ nhập mã VIN nhưng lại truyền nhầm tên gói, v.v.)
- [x] Kiểm thử Tích hợp: Luồng hoàn chỉnh từ Tạo tài sản -> Kích hoạt Reminder -> Người dùng Bỏ qua cảnh báo

## Giai đoạn 6: Multi-User Auth + Settings (Phase 6)
- [x] Cài đặt bcryptjs + jsonwebtoken
- [x] Thêm password, defaultReminderDays, notificationEnabled vào User model
- [x] Tạo auth middleware (JWT verify, getUserId helper)
- [x] Tạo auth controller (register, login, getMe)
- [x] Tạo settings controller (getSettings, updateProfile, updatePreferences, changePassword)
- [x] Cập nhật routes: public (auth) + protected (assets, reminders, settings)
- [x] Cập nhật assets/reminders controllers: filter by userId
- [x] Tạo AuthContext (login, register, logout, refreshUser)
- [x] Tạo LoginPage + RegisterPage
- [x] Tạo SettingsPage (3 tab: Hồ sơ, Cài đặt, Bảo mật)
- [x] Cập nhật App.tsx: ProtectedRoute, AuthProvider, user info in sidebar
- [x] Cập nhật api.ts: JWT interceptor + 401 handler

---

## Nhật ký Tiến độ (Progress Log)
| Ngày       | Giai đoạn    | Trạng thái      | Ghi chú                |
| ---------- | -------- | ----------- | -------------------- |
| 2026-03-09 | Lên KH   | ✅ Hoàn thành | Đã tạo PRD, IMPLEMENTATION_PLAN |
| 2026-03-09 | Phase 1-4| ✅ Hoàn thành | Setup, infra, code, UI |
| 2026-03-09 | Phase 5  | ✅ Hoàn thành | Fix Express v5→v4, delete/snooze, validation, responsive |
| 2026-03-10 | Phase 6  | ✅ Hoàn thành | JWT auth, Settings page, multi-user isolation |
