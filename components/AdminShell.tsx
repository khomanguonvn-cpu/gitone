import Link from 'next/link';
import { redirect } from 'next/navigation';
import { requireAdmin } from '@/lib/auth';
import Icon from '@/components/Icon';

export default async function AdminShell({ children }: { children: React.ReactNode }) {
  const admin = await requireAdmin();
  if (!admin) redirect('/login');

  return (
    <div className="admin-layout page-bg">
      <img className="bg-img" src="/ui/bg-heaven.png" alt="" aria-hidden />
      <div className="bg-overlay" aria-hidden />

      <aside className="admin-side-wrap">
        <div className="img-frame admin-side-inner">
          <img className="f-img" src="/ui/panel-dark.png" alt="" aria-hidden />
          <div className="f-body">
            <div className="admin-brand">
              <img className="sidebar-round-logo" src="/ui/logo-round.png" alt="Logo MU Thiên Thần" style={{ margin: '0 auto 12px', width: 72 }} />
              <img
                className="glow-anim"
                src="/ui/logo-wordmark.png"
                alt="MU Thiên Thần"
                style={{ width: '100%', maxWidth: 160, margin: '0 auto' }}
              />
            </div>

            <div className="text-center" style={{ borderBottom: '1px solid rgba(146,218,255,.15)', paddingBottom: 16 }}>
              <div className="eyebrow" style={{ color: 'var(--blue)' }}>QUẢN TRỊ VIÊN</div>
              <h3 className="gradient-text cinzel" style={{ fontSize: 18, marginTop: 4 }}>
                {admin.username}
              </h3>
            </div>

            <nav className="admin-nav" aria-label="Điều hướng quản trị">
              <Link href="/admin" className="angel-btn">
                <img className="btn-bg" src="/ui/input-frame.png" alt="" aria-hidden />
                <span className="flex items-center gap-8 w-full"><Icon name="activity" size={18} /> Dashboard</span>
              </Link>
              <Link href="/admin/settings" className="angel-btn">
                <img className="btn-bg" src="/ui/input-frame.png" alt="" aria-hidden />
                <span className="flex items-center gap-8 w-full"><Icon name="settings" size={18} /> Cấu hình</span>
              </Link>
              <Link href="/admin/users" className="angel-btn">
                <img className="btn-bg" src="/ui/input-frame.png" alt="" aria-hidden />
                <span className="flex items-center gap-8 w-full"><Icon name="users" size={18} /> Tài khoản</span>
              </Link>
              <Link href="/admin/payments" className="angel-btn">
                <img className="btn-bg" src="/ui/input-frame.png" alt="" aria-hidden />
                <span className="flex items-center gap-8 w-full"><Icon name="receipt" size={18} /> Đơn nạp</span>
              </Link>
              <Link href="/" className="angel-btn mt-12">
                <img className="btn-bg" src="/ui/button-primary.png" alt="" aria-hidden />
                <span className="flex items-center gap-8 w-full"><Icon name="home" size={18} /> Web Chính</span>
              </Link>
            </nav>

            <form method="post" action="/api/auth/logout" className="mt-24">
              <button className="angel-btn w-full" type="submit">
                <img className="btn-bg" src="/ui/input-frame.png" alt="" aria-hidden />
                <span className="flex items-center gap-8 w-full justify-center"><Icon name="logout" size={18} /> ĐĂNG XUẤT</span>
              </button>
            </form>
          </div>
        </div>
      </aside>

      <main className="admin-main">{children}</main>
    </div>
  );
}
