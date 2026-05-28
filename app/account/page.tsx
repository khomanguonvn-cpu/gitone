import Link from 'next/link';
import { redirect } from 'next/navigation';
import { requireUser } from '@/lib/auth';
import { prisma } from '@/lib/db';
import Nav from '@/components/Nav';
import Icon from '@/components/Icon';

function statusClass(status: string) {
  if (status === 'PAID') return 'status-paid';
  if (status === 'PENDING') return 'status-pending';
  return 'status-failed';
}

function statusLabel(status: string) {
  if (status === 'PAID') return 'Thành công';
  if (status === 'PENDING') return 'Chờ nạp';
  return 'Thất bại';
}

export default async function AccountPage() {
  const user = await requireUser();
  if (!user) redirect('/login');

  const payments = await prisma.payment.findMany({
    where: { userId: user.id },
    orderBy: { createdAt: 'desc' },
    take: 10
  });

  return (
    <div className="page-bg">
      <img className="bg-img" src="/ui/bg-heaven.png" alt="" aria-hidden />
      <div className="bg-overlay" aria-hidden />

      <Nav />

      <main className="container section">
        <div className="section-head">
          <img className="hero-logo glow-anim" src="/ui/logo-wordmark.png" alt="MU Thiên Thần" style={{ width: 'min(500px, 100%)' }} />
          <h1 className="gradient-text cinzel">Quản Lý Tài Khoản</h1>
          <p>Hồ sơ người chơi, tài khoản game, số dư xu và lịch sử giao dịch PayOS được gom trong một bảng quản lý rõ ràng.</p>
        </div>

        <div className="account-layout">
          <aside className="img-frame acc-sidebar">
            <img className="f-img" src="/ui/panel-dark.png" alt="" aria-hidden />
            <div className="f-body">
              <img className="sidebar-round-logo glow-anim" src="/ui/logo-round.png" alt="Logo MU Thiên Thần" />

              <div className="text-center">
                <h2 className="gradient-text cinzel" style={{ fontSize: 24 }}>
                  {user.username}
                </h2>
                <p className="muted" style={{ fontSize: 14, wordBreak: 'break-word' }}>
                  {user.email}
                </p>
              </div>

              <div className="stat-stack mt-24">
                <div className="img-frame info-card">
                  <img className="f-img" src="/ui/input-frame.png" alt="" aria-hidden />
                  <div className="f-body">
                    <h3>Tài Khoản Game</h3>
                    <p style={{ color: '#fff', fontSize: 17, fontWeight: 900 }}>{user.gameAccount || 'Chưa cập nhật'}</p>
                  </div>
                </div>
                <div className="img-frame info-card">
                  <img className="f-img" src="/ui/input-frame.png" alt="" aria-hidden />
                  <div className="f-body">
                    <h3>Số Dư Hiện Tại</h3>
                    <div className="balance-num">{user.balance.toLocaleString('vi-VN')} xu</div>
                  </div>
                </div>
              </div>

              <div className="sidebar-nav mt-24">
                <Link href="/account/wallet" className="angel-btn">
                  <img className="btn-bg" src="/ui/button-primary.png" alt="" aria-hidden />
                  <span>Nạp xu PayOS</span>
                </Link>
                <Link href="/account/profile" className="angel-btn">
                  <img className="btn-bg" src="/ui/input-frame.png" alt="" aria-hidden />
                  <span>Cập nhật hồ sơ</span>
                </Link>
                <form method="post" action="/api/auth/logout">
                  <button className="angel-btn" type="submit" style={{ width: '100%' }}>
                    <img className="btn-bg" src="/ui/input-frame.png" alt="" aria-hidden />
                    <span>Đăng xuất</span>
                  </button>
                </form>
              </div>
            </div>
          </aside>

          <section className="stat-stack">
            <div className="metrics">
              <article className="img-frame metric-card" style={{ gridColumn: 'span 2' }}>
                <img className="f-img" src="/ui/input-frame.png" alt="" aria-hidden />
                <div className="f-body flex items-center gap-16">
                  <Icon name="shield" size={42} style={{ color: 'var(--gold)' }} />
                  <div>
                    <strong>Phân quyền</strong>
                    <span style={{ fontSize: 24 }}>{user.role}</span>
                  </div>
                </div>
              </article>

              <article className="img-frame metric-card" style={{ gridColumn: 'span 2' }}>
                <img className="f-img" src="/ui/input-frame.png" alt="" aria-hidden />
                <div className="f-body flex items-center gap-16">
                  <Icon name="activity" size={42} style={{ color: 'var(--blue)' }} />
                  <div>
                    <strong>Trạng thái</strong>
                    <span style={{ fontSize: 24, color: '#f0f8ff' }}>{user.isActive ? 'Hoạt Động' : 'Tạm Khóa'}</span>
                  </div>
                </div>
              </article>
            </div>

            <div className="img-frame mt-24" style={{ minHeight: 400 }}>
              <img className="f-img" src="/ui/panel-dark.png" alt="" aria-hidden />
              <div className="f-body" style={{ padding: '36px 40px' }}>
                <div className="flex between items-center gap-16" style={{ marginBottom: 24, flexWrap: 'wrap' }}>
                  <div>
                    <div className="eyebrow" style={{ color: 'var(--blue)' }}>Lịch sử giao dịch</div>
                    <h2 className="gradient-text cinzel" style={{ fontSize: 28, marginTop: 6 }}>
                      Nạp Xu Gần Đây
                    </h2>
                  </div>
                  <Link href="/account/wallet" className="angel-btn sm">
                    <img className="btn-bg" src="/ui/button-primary.png" alt="" aria-hidden />
                    <span>NẠP THÊM</span>
                  </Link>
                </div>

                <div className="table-shell">
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Mã đơn</th>
                        <th>Số tiền</th>
                        <th>Xu nhận</th>
                        <th>Trạng thái</th>
                        <th>Ngày tạo</th>
                      </tr>
                    </thead>
                    <tbody>
                      {payments.length ? (
                        payments.map((payment) => (
                          <tr key={payment.id}>
                            <td style={{ color: 'var(--blue)', fontWeight: 900 }}>{String(payment.orderCode)}</td>
                            <td style={{ fontWeight: 700 }}>{payment.amount.toLocaleString('vi-VN')}đ</td>
                            <td>
                              <span className="pkg-coins">
                                {payment.coins.toLocaleString('vi-VN')} xu
                              </span>
                            </td>
                            <td>
                              <span className={`chip ${statusClass(payment.status)}`}>
                                <img className="chip-bg" src="/ui/input-frame.png" alt="" aria-hidden style={{ opacity: 0.6 }} />
                                <span>{statusLabel(payment.status)}</span>
                              </span>
                            </td>
                            <td style={{ fontSize: 14, color: 'var(--muted)' }}>{payment.createdAt.toLocaleString('vi-VN')}</td>
                          </tr>
                        ))
                      ) : (
                        <tr>
                          <td colSpan={5} className="muted" style={{ textAlign: 'center', padding: 40, fontSize: 16 }}>
                            Chưa có giao dịch nạp xu nào.
                          </td>
                        </tr>
                      )}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          </section>
        </div>
      </main>
    </div>
  );
}
