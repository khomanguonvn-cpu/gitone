import Link from 'next/link';
import { redirect } from 'next/navigation';
import { requireUser } from '@/lib/auth';
import Nav from '@/components/Nav';

export default async function ProfilePage() {
  const user = await requireUser();
  if (!user) redirect('/login');

  return (
    <div className="page-bg">
      <img className="bg-img" src="/ui/bg-heaven.png" alt="" aria-hidden />
      <div className="bg-overlay" aria-hidden />

      <Nav />

      <main className="container section">
        <div className="section-head">
          <img className="glow-anim" src="/ui/logo-wordmark.png" alt="MU Thiên Thần" style={{ width: 'min(520px, 100%)' }} />
          <h1 className="gradient-text cinzel">CẬP NHẬT HỒ SƠ</h1>
          <p>Chỉnh sửa tài khoản game và số điện thoại để đồng bộ thông tin hỗ trợ, giao dịch và nhận thông báo.</p>
        </div>

        <div className="auth-row-2col" style={{ gap: 32, alignItems: 'start' }}>
          
          <section className="img-frame" style={{ minHeight: 480 }}>
            <img className="f-img" src="/ui/panel-dark.png" alt="" aria-hidden />
            <div className="f-body" style={{ padding: '42px 48px' }}>
              <div className="eyebrow mb-12" style={{ color: 'var(--blue)' }}>CHỈNH SỬA THÔNG TIN</div>
              <h2 className="cinzel gradient-text mb-24" style={{ fontSize: 24 }}>CẬP NHẬT</h2>

              <form className="auth-form-inner mt-24" method="post" action="/api/me/profile">
                
                <div className="auth-row-2col">
                  <div className="auth-slot">
                    <label className="auth-label">Username</label>
                    <div className="auth-input-row">
                      <img className="auth-inp-img" src="/ui/input-frame.png" alt="" aria-hidden />
                      <input className="auth-input" value={user.username} disabled readOnly style={{ opacity: 0.7 }} />
                    </div>
                  </div>
                  <div className="auth-slot">
                    <label className="auth-label">Email</label>
                    <div className="auth-input-row">
                      <img className="auth-inp-img" src="/ui/input-frame.png" alt="" aria-hidden />
                      <input className="auth-input" value={user.email} disabled readOnly style={{ opacity: 0.7 }} />
                    </div>
                  </div>
                </div>

                <div className="auth-row-2col">
                  <div className="auth-slot">
                    <label className="auth-label" htmlFor="gameAccount">Tài khoản game</label>
                    <div className="auth-input-row">
                      <img className="auth-inp-img" src="/ui/input-frame.png" alt="" aria-hidden />
                      <input
                        id="gameAccount"
                        className="auth-input"
                        name="gameAccount"
                        defaultValue={user.gameAccount || ''}
                        placeholder="ID đăng nhập game"
                      />
                    </div>
                  </div>
                  <div className="auth-slot">
                    <label className="auth-label" htmlFor="phone">Số điện thoại</label>
                    <div className="auth-input-row">
                      <img className="auth-inp-img" src="/ui/input-frame.png" alt="" aria-hidden />
                      <input
                        id="phone"
                        className="auth-input"
                        name="phone"
                        defaultValue={user.phone || ''}
                        placeholder="SĐT liên lạc"
                      />
                    </div>
                  </div>
                </div>

                <div className="flex gap-16 mt-24" style={{ flexWrap: 'wrap' }}>
                  <button className="angel-btn sm" type="submit">
                    <img className="btn-bg" src="/ui/button-primary.png" alt="" aria-hidden />
                    <span>LƯU THAY ĐỔI</span>
                  </button>
                  <Link href="/account" className="angel-btn sm">
                    <img className="btn-bg" src="/ui/input-frame.png" alt="" aria-hidden />
                    <span>VỀ TÀI KHOẢN</span>
                  </Link>
                </div>
              </form>
            </div>
          </section>

          <aside className="img-frame" style={{ minHeight: 480 }}>
            <img className="f-img" src="/ui/panel-dark.png" alt="" aria-hidden />
            <div className="f-body" style={{ padding: '42px 48px' }}>
              <div className="eyebrow" style={{ color: 'var(--blue)' }}>Thông tin hiện tại</div>
              <h2 className="gradient-text cinzel" style={{ fontSize: 28, margin: '6px 0 24px' }}>
                {user.username}
              </h2>
              
              <div className="flex flex-col gap-16">
                <div className="img-frame info-card" style={{ minHeight: 80 }}>
                  <img className="f-img" src="/ui/input-frame.png" alt="" aria-hidden />
                  <div className="f-body flex items-center gap-16" style={{ padding: '0 24px' }}>
                    <div>
                      <b className="cinzel" style={{ color: 'var(--gold)' }}>EMAIL BẢO MẬT</b>
                      <span className="block" style={{ color: '#fff', fontSize: 16 }}>{user.email}</span>
                    </div>
                  </div>
                </div>
                
                <div className="img-frame info-card" style={{ minHeight: 80 }}>
                  <img className="f-img" src="/ui/input-frame.png" alt="" aria-hidden />
                  <div className="f-body flex items-center gap-16" style={{ padding: '0 24px' }}>
                    <div>
                      <b className="cinzel" style={{ color: 'var(--blue)' }}>TÀI KHOẢN GAME</b>
                      <span className="block" style={{ color: '#fff', fontSize: 16 }}>{user.gameAccount || 'Chưa cập nhật'}</span>
                    </div>
                  </div>
                </div>

                <div className="img-frame info-card" style={{ minHeight: 80 }}>
                  <img className="f-img" src="/ui/input-frame.png" alt="" aria-hidden />
                  <div className="f-body flex items-center gap-16" style={{ padding: '0 24px' }}>
                    <div>
                      <b className="cinzel" style={{ color: 'var(--gold)' }}>SỐ DƯ KHẢ DỤNG</b>
                      <span className="block balance-num" style={{ fontSize: 24, margin: 0 }}>{user.balance.toLocaleString('vi-VN')} xu</span>
                    </div>
                  </div>
                </div>
              </div>
              
            </div>
          </aside>
        </div>
      </main>
    </div>
  );
}
