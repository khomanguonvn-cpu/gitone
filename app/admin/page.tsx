import AdminShell from '@/components/AdminShell';
import Icon from '@/components/Icon';
import { requireAdmin } from '@/lib/auth';
import { prisma } from '@/lib/db';
import { redirect } from 'next/navigation';

export default async function AdminPage() {
  const admin = await requireAdmin();
  if (!admin) redirect('/login');

  const [users, payments, paid, pending] = await Promise.all([
    prisma.user.count(),
    prisma.payment.count(),
    prisma.payment.aggregate({ where: { status: 'PAID' }, _sum: { amount: true } }),
    prisma.payment.count({ where: { status: 'PENDING' } })
  ]);

  return (
    <AdminShell>
      <div className="section-title text-center">
        <div className="title-banner" style={{ margin: '0 auto 16px' }}>
          <img src="/ui/title-banner.png" alt="" aria-hidden />
          <span className="banner-text">Dashboard Quản Trị</span>
        </div>
        <h1 className="gradient-text cinzel" style={{ fontSize: 32 }}>HỆ THỐNG ĐỒNG BỘ DỮ LIỆU</h1>
        <p className="muted" style={{ maxWidth: 600, margin: '12px auto' }}>Quản lý tài khoản, gói nạp, doanh thu PayOS và cấu hình hiển thị của website từ một khu vực thống nhất.</p>
      </div>

      <section className="metrics" aria-label="Chỉ số quản trị">
        <article className="img-frame metric-card">
          <img className="f-img" src="/ui/input-frame.png" alt="" aria-hidden />
          <div className="f-body flex items-center gap-16">
            <span className="metric-icon" style={{ color: 'var(--blue)' }}>
              <Icon name="users" size={36} />
            </span>
            <div>
              <strong>Tài Khoản</strong>
              <span style={{ fontSize: 24, color: '#f0f8ff' }}>{users}</span>
            </div>
          </div>
        </article>

        <article className="img-frame metric-card">
          <img className="f-img" src="/ui/input-frame.png" alt="" aria-hidden />
          <div className="f-body flex items-center gap-16">
            <span className="metric-icon" style={{ color: 'var(--blue)' }}>
              <Icon name="receipt" size={36} />
            </span>
            <div>
              <strong>Đơn Nạp</strong>
              <span style={{ fontSize: 24, color: '#f0f8ff' }}>{payments}</span>
            </div>
          </div>
        </article>

        <article className="img-frame metric-card">
          <img className="f-img" src="/ui/input-frame.png" alt="" aria-hidden />
          <div className="f-body flex items-center gap-16">
            <span className="metric-icon" style={{ color: 'var(--gold)' }}>
              <Icon name="coin" size={36} />
            </span>
            <div>
              <strong>Doanh Thu PAID</strong>
              <span style={{ fontSize: 24, color: 'var(--gold)' }}>{(paid._sum.amount || 0).toLocaleString('vi-VN')}đ</span>
            </div>
          </div>
        </article>

        <article className="img-frame metric-card">
          <img className="f-img" src="/ui/input-frame.png" alt="" aria-hidden />
          <div className="f-body flex items-center gap-16">
            <span className="metric-icon" style={{ color: 'var(--gold)' }}>
              <Icon name="clock" size={36} />
            </span>
            <div>
              <strong>Chờ Xử Lý</strong>
              <span style={{ fontSize: 24, color: '#f0f8ff' }}>{pending}</span>
            </div>
          </div>
        </article>
      </section>

      <section className="img-frame mt-24" style={{ minHeight: 300 }}>
        <img className="f-img" src="/ui/panel-dark.png" alt="" aria-hidden />
        <div className="f-body" style={{ padding: '36px 40px' }}>
          <div className="eyebrow" style={{ color: 'var(--blue)' }}>Luồng Vận Hành</div>
          <h2 className="gradient-text cinzel" style={{ fontSize: 28, margin: '6px 0 24px' }}>
            Quy trình nạp và đồng bộ cấu hình
          </h2>
          <div className="dl-steps">
            <div className="dl-step">
              <span className="step-icon" style={{ color: 'var(--gold)' }}>
                <Icon name="settings" size={28} />
              </span>
              <div>
                <div className="dl-step-num" style={{ fontSize: 16 }}>Cấu Hình</div>
                <div className="dl-step-desc">Admin chỉnh lịch mở, thông báo, tính năng và gói nạp trong trang cài đặt.</div>
              </div>
            </div>
            <div className="dl-step">
              <span className="step-icon" style={{ color: 'var(--blue)' }}>
                <Icon name="database" size={28} />
              </span>
              <div>
                <div className="dl-step-num" style={{ fontSize: 16 }}>Lưu Trữ</div>
                <div className="dl-step-desc">Dữ liệu được lưu trong SiteSetting và được các page đọc lại theo thời gian thực.</div>
              </div>
            </div>
            <div className="dl-step">
              <span className="step-icon" style={{ color: 'var(--gold)' }}>
                <Icon name="wallet" size={28} />
              </span>
              <div>
                <div className="dl-step-num" style={{ fontSize: 16 }}>PayOS</div>
                <div className="dl-step-desc">Người chơi tạo đơn PENDING, thanh toán QR và webhook cộng xu khi trạng thái PAID.</div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </AdminShell>
  );
}
