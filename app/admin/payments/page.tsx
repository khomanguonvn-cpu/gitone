import AdminShell from '@/components/AdminShell';
import Icon from '@/components/Icon';
import { requireAdmin } from '@/lib/auth';
import { prisma } from '@/lib/db';
import { redirect } from 'next/navigation';

function statusClass(status: string) {
  if (status === 'PAID') return 'status-paid';
  if (status === 'PENDING') return 'status-pending';
  return 'status-failed';
}

function statusLabel(status: string) {
  if (status === 'PAID') return 'Thành công';
  if (status === 'PENDING') return 'Chờ xử lý';
  return 'Thất bại';
}

export default async function PaymentsPage() {
  const admin = await requireAdmin();
  if (!admin) redirect('/login');

  const payments = await prisma.payment.findMany({
    include: { user: true },
    orderBy: { createdAt: 'desc' },
    take: 100
  });

  return (
    <AdminShell>
      <div className="section-title">
        <div className="title-banner">
          <img src="/ui/title-banner.png" alt="" aria-hidden />
          <span className="banner-text">Quản lý nạp tiền</span>
        </div>
        <h1 className="gradient-text">Theo dõi PayOS</h1>
        <p>Theo dõi orderCode, tài khoản phát sinh, số tiền, số xu và trạng thái xử lý webhook.</p>
      </div>

      <section className="frame-panel">
        <img className="f-img" src="/ui/panel-light.png" alt="" aria-hidden />
        <div className="f-body">
          <div className="table-shell">
            <table className="table">
              <thead>
                <tr>
                  <th>Order</th>
                  <th>User</th>
                  <th>Số tiền</th>
                  <th>Xu</th>
                  <th>Trạng thái</th>
                  <th>Ngày tạo</th>
                </tr>
              </thead>
              <tbody>
                {payments.map((payment) => (
                  <tr key={payment.id}>
                    <td style={{ color: 'var(--cyan)', fontWeight: 900 }}>{String(payment.orderCode)}</td>
                    <td>{payment.user.username}</td>
                    <td>{payment.amount.toLocaleString('vi-VN')}đ</td>
                    <td>
                      <span className="pkg-coins">
                        <Icon name="coin" size={16} />
                        <span>{payment.coins.toLocaleString('vi-VN')} xu</span>
                      </span>
                    </td>
                    <td>
                      <span className={`chip ${statusClass(payment.status)}`}>{statusLabel(payment.status)}</span>
                    </td>
                    <td>{payment.createdAt.toLocaleString('vi-VN')}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>
    </AdminShell>
  );
}
