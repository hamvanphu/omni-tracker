# 🛡️ OmniTracker — Quản lý Tài sản Thông minh

> Ứng dụng web quản lý tài sản cá nhân (xe cộ, gói đăng ký, SIM) với hệ thống cảnh báo sớm khi sắp hết hạn.

## ✨ Tính năng chính

- 🚗 **Quản lý đa loại tài sản**: Xe cộ, Gói đăng ký (Netflix, YouTube...), SIM/Data, và Khác
- ⏰ **Cảnh báo sớm**: Tự động nhắc nhở trước khi tài sản hết hạn (7/14/30 ngày)
- 🔐 **Multi-user**: Đăng ký/Đăng nhập JWT, mỗi user quản lý tài sản riêng
- ⚙️ **Settings**: Hồ sơ, cài đặt nhắc nhở, đổi mật khẩu
- 🌙 **Dark Mode Premium**: Giao diện tối glassmorphism hiện đại
- 📱 **Responsive**: Sidebar thu gọn trên mobile

## 🏗️ Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | React + TypeScript + Vite + Tailwind CSS |
| Backend | Node.js + Express v4 + TypeScript |
| Database | SQLite + Prisma ORM |
| Auth | JWT + bcryptjs |
| Scheduler | node-cron (kiểm tra hết hạn mỗi giờ) |

## 🚀 Cài đặt & Chạy

### Yêu cầu
- Node.js >= 18

### Backend
```bash
cd backend
npm install
cp .env.example .env          # Tạo file .env
npx prisma migrate dev        # Tạo database
npm run dev                   # http://localhost:3000
```

### Frontend
```bash
cd frontend
npm install
npm run dev                   # http://localhost:5173
```

## 📁 Cấu trúc dự án

```
├── backend/
│   ├── prisma/schema.prisma     # Data models
│   ├── src/
│   │   ├── controllers/         # auth, assets, reminders, settings
│   │   ├── middleware/auth.ts   # JWT guard
│   │   ├── services/cron.ts     # Expiry checker
│   │   ├── routes/index.ts      # API routes
│   │   └── index.ts             # Express server
│   └── package.json
├── frontend/
│   ├── src/
│   │   ├── App.tsx              # Main app with routing
│   │   ├── AuthContext.tsx      # Auth state management
│   │   ├── LoginPage.tsx
│   │   ├── RegisterPage.tsx
│   │   ├── SettingsPage.tsx
│   │   └── api.ts               # Axios + JWT interceptor
│   └── package.json
├── PRD.md
├── IMPLEMENTATION_PLAN.md
└── TEST_PLAN.md
```

## 📋 API Endpoints

| Method | Endpoint | Auth | Mô tả |
|--------|----------|------|-------|
| POST | `/api/auth/register` | ❌ | Đăng ký |
| POST | `/api/auth/login` | ❌ | Đăng nhập |
| GET | `/api/auth/me` | ✅ | Thông tin user |
| GET | `/api/assets` | ✅ | Danh sách tài sản |
| POST | `/api/assets` | ✅ | Tạo tài sản mới |
| DELETE | `/api/assets/:id` | ✅ | Xóa tài sản |
| GET | `/api/reminders/due` | ✅ | Cảnh báo tới hạn |
| POST | `/api/reminders/:id/dismiss` | ✅ | Bỏ qua cảnh báo |
| POST | `/api/reminders/:id/snooze` | ✅ | Nhắc lại N ngày |
| GET | `/api/settings` | ✅ | Lấy cài đặt |
| PUT | `/api/settings/profile` | ✅ | Cập nhật hồ sơ |
| PUT | `/api/settings/password` | ✅ | Đổi mật khẩu |

## 📄 License

MIT
