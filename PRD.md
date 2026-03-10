# Tài liệu Yêu cầu Sản phẩm (PRD): OMNI-TRACKER (Quản lý Tài sản Cá nhân & Gói đăng ký)

## 1. Tổng quan Sản phẩm
Omni-Tracker là một ứng dụng web quản lý tài sản đa danh mục, trực quan và dễ sử dụng, được thiết kế cho mục đích cá nhân. Nó tập trung quản lý các tài sản vật lý (như xe cộ, thẻ SIM) và các gói đăng ký kỹ thuật số (như YouTube Premium, gói cước data), đồng thời cung cấp hệ thống nhắc nhở cảnh báo sớm thông minh để thông báo cho người dùng trước khi các mục này hết hạn hoặc cần bảo trì.

## 2. Mục tiêu & Định hướng
- **Mục tiêu chính:** Ngăn chặn việc quên gia hạn, lỡ lịch bảo trì và tài sản hết hạn bằng cách cung cấp các cảnh báo chính xác, kịp thời và có thể hành động ngay.
- **Chỉ số Thành công:** Số người dùng hoạt động hàng ngày, số lượng tài sản được theo dõi trên mỗi người dùng, tỷ lệ cảnh báo được xử lý (xác nhận) thành công so với việc bị trễ hạn.
- **Điểm khác biệt chính:** Khác với các ứng dụng ngách chỉ theo dõi ô tô HOẶC chỉ theo dõi gói đăng ký, ứng dụng này sử dụng cấu trúc dữ liệu linh hoạt (schema) có khả năng bao bọc bất kỳ loại "tài sản hỗn hợp" nào vào một bảng điều khiển (dashboard) duy nhất, thống nhất.

## 3. Đối tượng Người dùng
- **Người Thích Sắp xếp (The Organizer):** Một cá nhân quản lý các gói đăng ký của gia đình, nhiều gói data di động và xe cộ trong nhà, người thường gặp khó khăn trong việc nhớ các ngày quan trọng. Nỗi đau (Pain points): Bị trừ tiền gia hạn tự động bất ngờ, quên thay nhớt xe.
- **Chuyên gia / Freelancer:** Cần theo dõi bản quyền phần mềm, web hosting, tên miền và các thiết bị phục vụ công việc cá nhân. Nỗi đau: Quên mất thẻ credit nào đang bị trừ tiền và khi nào tên miền hết hạn.

## 4. Tính năng & Yêu cầu

### Tính năng Cốt lõi (MVP)
- [ ] **Bảng điều khiển Thống nhất (Unified Dashboard):** Một trang tổng quan (single-page) hiển thị nhanh trạng thái của toàn bộ tài sản và gói đăng ký. Có một khu vực "Khẩn cấp" do AI phân loại dành cho các mục sẽ hết hạn trong < 14 ngày.
- [ ] **Form Tạo Tài sản Hỗn hợp:** Một form động nơi người dùng có thể chọn danh mục (Xe cộ, Thuê bao số, Phần cứng/SIM) và các trường thông tin cụ thể sẽ tự động thay đổi theo.
- [ ] **Hệ thống Nhắc nhở Tự động:** Một tiến trình ngầm (background worker/cron scheduler) so sánh ngày hiện tại với ngày mục tiêu (VD: ngày hết hạn hoặc kỳ bảo dưỡng tiếp theo) và kích hoạt thông báo trong ứng dụng (và sau này là qua email/push).
- [ ] **Cấu hình Khoảng thời gian Linh hoạt:** Khả năng cấu hình thời gian báo trước (Ví dụ: "Nhắc tôi trước 30 ngày", "Nhắc tôi trước 7 ngày").

### Tính năng Nâng cao (Post-MVP)
- [ ] **Thông báo Email/Telegram:** Gửi cảnh báo đến các nền tảng bên ngoài.
- [ ] **Phân tích Chi phí:** Biểu đồ thể hiện chi phí định kỳ đang được chi tiêu như thế nào.
- [ ] **Lưu trữ Hóa đơn & Tài liệu:** Tải lên thông tin bảo hành hoặc hợp đồng.

## 5. Luồng Người dùng (User Flows)

### Luồng Tạo Tài sản & Cảnh báo Chính
```mermaid
graph TD
    A[Người dùng truy cập Dashboard] --> B{Chọn Hành động}
    B -->|Bấm 'Thêm Mới'| C[Chọn Loại Tài sản]
    C -->|Xe cộ| D[Nhập Biển số, ODO, Ngày bảo dưỡng tới]
    C -->|Gói đăng ký| E[Nhập Nền tảng, Chu kỳ, Ngày hết hạn]
    C -->|Viễn thông| F[Nhập Số SIM, Gói Data, Hết hạn]
    D --> G[Thiết lập Thời gian báo trước]
    E --> G
    F --> G
    G --> H[Lưu Tài sản]
    H --> I((Cron Job Ngầm))
    I -->|Thời gian tới hạn báo trước| J[Kích hoạt Cảnh báo]
    J --> K[Người dùng thấy chấm Đỏ/Cam trên Dashboard]
    K --> L[Người dùng cập nhật/gia hạn tài sản]
```

## 6. Giao diện Phác thảo (Wireframes)

### Màn hình 1: Bảng điều khiển Thống nhất
```text
┌────────────────────────────────────────────────────────────┐
│  [Logo] OmniTracker           [Tìm kiếm] [🔔 2]  [User]    │
├────────────────────────────────────────────────────────────┤
│                                                            │
│  ⚠️ CẦN XỬ LÝ NGAY (Alarms)                                │
│  ┌──────────────────────────────────────────────────────┐  │
│  │ 🔴 [SIM 4G] Gói Data Viettel sẽ hết hạn sau 2 Ngày!  │  │
│  │    [Gia hạn Ngay] [Bỏ qua]                           │  │
│  ├──────────────────────────────────────────────────────┤  │
│  │ 🟠 [Xe cộ] Honda Civic - Tới hạn thay nhớt (còn 500km│  │
│  │    [Lưu Bảo dưỡng] [Nhắc lại sau 1 Tuần]             │  │
│  └──────────────────────────────────────────────────────┘  │
│                                                            │
│  📁 TÀI SẢN CỦA BẠN (Danh mục)                             │
│  [ Xe cộ 🚗 (2)]        [ Gói đăng ký 📱 (5)] [ Công N.💻] │
│                                                            │
│  ┌───────────────┐ ┌───────────────┐ ┌───────────────┐     │
│  │ YouTube Premium│ │ SIM Vinaphone │ │ Tên miền      │     │
│  │ 250k/tháng     │ │ Hết hạn: 12/26│ │ Hết hạn: 05/27│     │
│  │ Tới: 14/04     │ │ Trạng thái: Tốt││ Trạng thái: Tốt│     │
│  └───────────────┘ └───────────────┘ └───────────────┘     │
└────────────────────────────────────────────────────────────┘
```

## 7. Mô hình Dữ liệu (Data Models)

Chúng ta sử dụng pattern "Bảng kế thừa lớp" (Class Table Inheritance) / Bảng cơ sở (Base table) để xử lý gọn gàng các loại tài sản cực kỳ đa dạng.

### Sơ đồ Quan hệ Thực thể (ERD)
```mermaid
erDiagram
    USERS ||--o{ ASSETS : owns
    ASSETS ||--o{ REMINDERS : generates
    ASSETS ||--|| VEHICLE_DETAILS : has_optional
    ASSETS ||--|| SUB_DETAILS : has_optional
    
    ASSETS {
        uuid id PK
        uuid user_id FK
        string name
        string category "VEHICLE, SUBSCRIPTION, SIM, OTHER"
        date root_expiry_date "Base expiry/deadline"
        string status "ACTIVE, EXPIRING, EXPIRED"
    }
    
    VEHICLE_DETAILS {
        uuid asset_id FK
        string license_plate
        int current_odometer
        int maintenance_interval_km
    }
    
    SUB_DETAILS {
        uuid asset_id FK
        string billing_cycle "MONTHLY, YEARLY"
        decimal cost
    }
    
    REMINDERS {
        uuid id PK
        uuid asset_id FK
        int days_before "VD: 7 nghĩa là báo trước 7 ngày"
        boolean is_sent
        date scheduled_date
    }
```

## 8. Kiến trúc Kỹ thuật

### Sơ đồ Hệ thống
```mermaid
graph LR
    C[React SPA Vite] <-->|REST / JSON| A[Node.js Express API]
    A <-->|Queries| DB[(PostgreSQL)]
    CRON[Redis / Node Cron Job] -->|Check ngày hết hạn| DB
    CRON -->|Đẩy thông báo| A
```

### Công nghệ Sử dụng (Tech Stack)
- **Frontend**: React.js kết hợp TypeScript (Vite). Sử dụng TailwindCSS để stlye nhanh, giao diện cao cấp. Dùng Lucide React để đồng nhất bộ icon.
- **Backend API**: Node.js + Express (TypeScript).
- **Cơ sở Dữ liệu**: PostgreSQL (qua Docker). Được chọn vì tính toàn vẹn quan hệ mạnh mẽ trên các bảng hỗn hợp.
- **Job Queue**: node-cron hoặc Agenda + Redis để kích hoạt lời nhắc một cách đáng tin cậy.

### Hạ tầng Docker (các service trong docker-compose.yml)
| Service | Image | Mục đích | Port |
| --- | --- | --- | --- |
| postgres_db | postgres:15-alpine | CSDL Quan hệ chính | 5432 |
| redis_cache | redis:7-alpine | Queue & Cache Session | 6379 |
| backend_api | node:20 | Server Express & Cron jobs | 3000 |
| frontend_web| node:20 | React Vite client | 5173 |

## 9. Thiết kế API (Cơ bản)

| Endpoint | Method | Trình bày |
| --- | --- | --- |
| `/api/assets` | GET | Lấy danh sách tài sản (Có thể filter ?category) |
| `/api/assets` | POST | Tạo một tài sản mới (Body linh hoạt thao loại danh mục) |
| `/api/assets/:id` | PUT | Cập nhật chi tiết tài sản hoặc lưu lịch bảo trì |
| `/api/reminders/due`| GET | Lấy danh sách các cảnh báo nhở đang được kích hoạt |
| `/api/reminders/:id/dismiss`| POST | Bấm xác nhận/bỏ qua một lời nhắc |

## 10. Nguyên tắc UI/UX
- **Bảng Màu**: Phong cách Glassmorphism hiện đại (kính mờ). Giao diện tối (Dark mode) làm chủ đạo. Các cảnh báo tới hạn sẽ dùng các màu nổi bật (`#ef4444` cho màu đỏ/hết hạn, `#f59e0b` cho cảnh báo cam/sắp hết).
- **Kiểu Chữ (Typography)**: Inter / Roboto.
- **Thư viện Component**: Theo nguyên tắc của Radix UI / shadcn/ui (Sạch sẽ, tuân thủ accessibility).
- **Chống Mệt mỏi Cảnh báo (Alert Fatigue)**: Phân biệt rõ Ràng giữa Báo động (Alarms) và Bất thường (Anomalies). Cho phép người dùng trực tiếp "Bỏ qua" hoặc "Báo lại" (Snooze) ngay trên trang chủ mà không cần phải chuyển trang.

## 11. Các Nguồn Nghiên cứu
- Dựa trên các nghiên cứu chuyên sâu về thiết kế CSDL cho các đối tượng không đồng nhất (Class Table Inheritance).
- Tài liệu UX tập trung vào tính năng ngăn ngừa mệt mỏi do cảnh báo (Bằng cách gộp nhóm cảnh báo, tô màu theo mức độ ưu tiên).
- Việc gửi lời nhắc dựa theo Pattern Kiến trúc Hướng Sự kiện (Event-Driven) sử dụng background job (cron intervals + Redis queuing).
