# Test Plan — Phase 6: Multi-User Auth + Settings

## API Tests (test-auth.js)
| ID | Test | Trạng thái | Ghi chú |
|----|------|-----------|---------|
| A1 | Register → 201 + JWT | ✅ PASS | User tạo mới thành công |
| A2 | Login đúng → 200 + JWT | ✅ PASS | Token hợp lệ 7 ngày |
| A3 | Login sai password → 401 | ✅ PASS | Trả "Invalid email or password" |
| A4 | Get /auth/me + JWT → 200 | ✅ PASS | Trả user info đầy đủ |
| A5 | GET /assets không JWT → 401 | ✅ PASS | Auth guard hoạt động |
| A6 | POST /assets + JWT → 201 | ✅ PASS | Asset gắn đúng userId |
| A7 | GET /settings + JWT → 200 | ✅ PASS | Trả profile + preferences |
| A8 | PUT /settings/profile → 200 | ✅ PASS | Đổi tên thành công |
| A9 | PUT /settings/password → 200 | ✅ PASS | Đổi mật khẩu thành công |
| A10 | Login mật khẩu mới → 200 | ✅ PASS | Mật khẩu mới hoạt động |
| A11 | User2 thấy 0 assets → 200 | ✅ PASS | Cách ly dữ liệu multi-user |

## Browser E2E Tests
| ID | Test | Trạng thái | Ghi chú |
|----|------|-----------|---------|
| E1 | Redirect → /login khi chưa auth | ✅ PASS | ProtectedRoute hoạt động |
| E2 | Link "Đăng ký ngay" → /register | ✅ PASS | Navigation đúng |
| E3 | Register form → auto login → Dashboard | ✅ PASS | JWT lưu localStorage |
| E4 | Sidebar hiện tên + email | ✅ PASS | User info render đúng |
| E5 | Settings page 3 tab | ✅ PASS | Hồ sơ, Cài đặt, Bảo mật |
| E6 | Logout → redirect /login | ✅ PASS | Token xóa, state reset |
| E7 | Re-login → Dashboard | ✅ PASS | Session phục hồi |
