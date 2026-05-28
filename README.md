# MU Thiên Thần - Next.js UI hoàn chỉnh

Bản này đã sắp xếp lại toàn bộ ảnh UI PNG vào website Next.js theo đúng bố cục landing page, trang tải game, đăng ký, đăng nhập, tài khoản, nạp PayOS và admin.

## Bố cục đã gắn ảnh UI

### Landing page `/`
- `bg-heaven.png`: nền toàn trang.
- `logo-wordmark.png`: logo lớn ở hero.
- `angel-knight.png`: nhân vật thiên thần bên phải hero.
- `logo-round.png`: logo tròn trong khung lịch mở.
- `panel-dark.png`: khung tối cho lịch mở, gói nạp.
- `panel-light.png`: khung sáng cho Alpha Test.
- `title-banner.png`: tiêu đề section.
- `icon-frame.png`: khung icon tính năng.
- `button-primary.png`: tất cả nút chính.

### Trang tải game `/download`
- Logo lớn phía trên.
- CTA tải game dùng nút PNG.
- Các box tải client/patch/hướng dẫn dùng khung tối.
- Hướng dẫn dùng khung sáng.

### Trang đăng ký `/register` và đăng nhập `/login`
- Form dùng `panel-light.png` hoặc `panel-dark.png`.
- Input dùng `input-frame.png`.
- Input mật khẩu dùng `password-frame.png`.
- Nút form dùng `button-primary.png`.
- Nhân vật thiên thần đặt bên phải.

### Trang tài khoản `/account`
- Sidebar tài khoản dùng `sidebar-panel.png`.
- Logo tròn dùng trong sidebar.
- Khung thống kê dùng `panel-light.png` và `panel-dark.png`.
- Bảng lịch sử nạp tiền nằm trong panel tối.

### Trang nạp PayOS `/account/wallet`
- Gói nạp dùng `panel-dark.png`.
- Nút tạo thanh toán dùng `button-primary.png`.
- Dữ liệu gói nạp lấy từ admin settings.

### Admin `/admin`
- Sidebar admin dùng `sidebar-panel.png`.
- Dashboard metric dùng khung sáng/tối.
- Trang cấu hình dùng input PNG và textarea trong panel.
- Trang user/payments dùng bảng đồng bộ UI.

### Bộ UI `/ui-kit`
- Tổng hợp toàn bộ ảnh UI PNG để kiểm tra nhanh.

## Chức năng chính

- Next.js App Router + TypeScript.
- SQL Server qua Prisma.
- Đăng ký / đăng nhập bằng JWT cookie.
- Quản lý tài khoản người chơi.
- Nạp tiền PayOS, tạo checkout URL.
- Webhook PayOS tự cộng xu khi đơn PAID.
- Admin cấu hình landing page, lịch Alpha/Open Beta, gói nạp, tính năng.

## Chạy dự án

```bash
npm install
cp .env.example .env
npm run db:generate
npm run db:push
npm run db:seed
npm run dev
```

## ENV cần điền

```env
DATABASE_URL="sqlserver://localhost:1433;database=muangel;user=sa;password=YourStrongPassword;encrypt=true;trustServerCertificate=true"
JWT_SECRET="change-this-secret"
NEXT_PUBLIC_SITE_URL="http://localhost:3000"
PAYOS_CLIENT_ID=""
PAYOS_API_KEY=""
PAYOS_CHECKSUM_KEY=""
PAYOS_RETURN_URL="http://localhost:3000/account/wallet?success=1"
PAYOS_CANCEL_URL="http://localhost:3000/account/wallet?cancel=1"
ADMIN_EMAIL="admin@muangel.local"
ADMIN_PASSWORD="Admin@123456"
```

## Thư mục quan trọng

- `app/`: toàn bộ trang và API.
- `components/`: navigation và admin shell.
- `lib/`: auth, db, PayOS, settings.
- `prisma/`: schema và seed.
- `public/ui/`: toàn bộ ảnh UI PNG đã dùng trên web.
- `scripts/schema.sql`: SQL Server script tham khảo.
