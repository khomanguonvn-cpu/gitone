import AdminShell from '@/components/AdminShell';
import Icon from '@/components/Icon';
import { requireAdmin } from '@/lib/auth';
import { prisma } from '@/lib/db';
import { redirect } from 'next/navigation';

export default async function UsersPage() {
  const admin = await requireAdmin();
  if (!admin) redirect('/login');

  const users = await prisma.user.findMany({ orderBy: { createdAt: 'desc' }, take: 100 });

  return (
    <AdminShell>
      <div className="section-title">
        <div className="title-banner">
          <img src="/ui/title-banner.png" alt="" aria-hidden />
          <span className="banner-text">Quản lý tài khoản</span>
        </div>
        <h1 className="gradient-text">Danh sách người dùng</h1>
        <p>Xem nhanh username, email, role, số dư và trạng thái hoạt động của tài khoản trong hệ thống.</p>
      </div>

      <section className="frame-panel">
        <img className="f-img" src="/ui/panel-dark.png" alt="" aria-hidden />
        <div className="f-body">
          <div className="table-shell">
            <table className="table">
              <thead>
                <tr>
                  <th>ID</th>
                  <th>Username</th>
                  <th>Email</th>
                  <th>Role</th>
                  <th>Số dư</th>
                  <th>Trạng thái</th>
                  <th>Ngày tạo</th>
                </tr>
              </thead>
              <tbody>
                {users.map((user) => (
                  <tr key={user.id}>
                    <td>{user.id}</td>
                    <td style={{ fontWeight: 900 }}>{user.username}</td>
                    <td>{user.email}</td>
                    <td>
                      <span className="chip">
                        <Icon name={user.role === 'ADMIN' ? 'shield' : 'user'} size={15} />
                        {user.role}
                      </span>
                    </td>
                    <td>
                      <span className="pkg-coins">
                        <Icon name="coin" size={16} />
                        <span>{user.balance.toLocaleString('vi-VN')} xu</span>
                      </span>
                    </td>
                    <td>
                      <span className={`chip ${user.isActive ? 'status-paid' : 'status-failed'}`}>
                        {user.isActive ? 'Hoạt động' : 'Đang khóa'}
                      </span>
                    </td>
                    <td>{user.createdAt.toLocaleString('vi-VN')}</td>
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
