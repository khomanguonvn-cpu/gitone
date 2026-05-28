import './globals.css';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'MU Thiên Thần - Máy Chủ Angel',
  description: 'Website MU Thiên Thần với đăng ký, tài khoản, tải game, nạp PayOS và quản trị cấu hình.'
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="vi">
      <body>{children}</body>
    </html>
  );
}
