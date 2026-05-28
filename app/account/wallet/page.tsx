import Link from 'next/link';
import { redirect } from 'next/navigation';
import { requireUser } from '@/lib/auth';
import { getSiteConfig } from '@/lib/settings';
import Nav from '@/components/Nav';
import Icon from '@/components/Icon';

export default async function WalletPage() {
  const user = await requireUser();
  if (!user) redirect('/login');
  const cfg = await getSiteConfig();

  return (
    <div className="page-bg">
      <img className="bg-img" src="/ui/bg-heaven.png" alt="" aria-hidden />
      <div className="bg-overlay" aria-hidden />

      <Nav />

      <main className="container section">
        <div className="section-head">
          <img className="glow-anim" src="/ui/logo-wordmark.png" alt="MU Thiên Thần" style={{ width: 'min(560px, 100%)' }} />
          <h1 className="gradient-text cinzel">NẠP XU PAYOS</h1>
          <p>Chọn gói nạp, tạo link thanh toán và hệ thống sẽ cộng xu tự động sau khi PayOS xác nhận giao dịch thành công.</p>
        </div>

        <div className="img-frame notice-box" style={{ marginBottom: 32 }}>
          <img className="f-img" src="/ui/input-frame.png" alt="" aria-hidden />
          <div className="flex items-center gap-12" style={{ position: 'relative', zIndex: 1 }}>
            <span className="notice-icon" style={{ color: 'var(--gold)' }}>
              <Icon name="user" size={32} />
            </span>
            <div>
              <strong className="cinzel">TÀI KHOẢN ĐANG THAO TÁC</strong>
              <p>
                <span style={{ color: '#fff', fontSize: 16 }}>{user.username}</span> — Số dư hiện tại: <b style={{ color: 'var(--gold)', fontSize: 16 }}>{user.balance.toLocaleString('vi-VN')} xu</b>
              </p>
            </div>
          </div>
        </div>

        <section className="pkg-grid">
          {cfg.packages.map((pkg) => (
            <form key={pkg.name} className="img-frame pkg-card magic-sweep" method="post" action="/api/payment/payos/create">
              <img className="f-img" src="/ui/vertical-badge.png" alt="" aria-hidden />
              <div className="f-body flex" style={{ flexDirection: 'column', alignItems: 'center', justifyContent: 'space-between', height: '100%', padding: '54px 26px' }}>
                <span className="feature-icon" style={{ color: 'var(--blue)' }}>
                  <Icon name="wallet" size={42} />
                </span>
                <div className="text-center mt-12">
                  <div className="eyebrow">PayOS Tự Động</div>
                  <h2 className="pkg-name cinzel" style={{ marginTop: 4 }}>{pkg.name}</h2>
                </div>
                <div className="text-center mt-12">
                  <div className="pkg-price">{pkg.amount.toLocaleString('vi-VN')}đ</div>
                  <p className="pkg-coins mt-8" style={{ fontSize: 18 }}>
                    <span>{pkg.coins.toLocaleString('vi-VN')} xu</span>
                  </p>
                </div>
                
                <div className="pkg-bonus mt-12 w-full text-center">
                  <img className="btn-bg" src="/ui/input-frame.png" alt="" aria-hidden style={{position:'absolute',inset:0,width:'100%',height:'100%',pointerEvents:'none',opacity:0.6}} />
                  <span style={{ fontSize: 14 }}>{pkg.bonus}</span>
                </div>

                <input type="hidden" name="amount" value={pkg.amount} />
                <input type="hidden" name="coins" value={pkg.coins} />
                <button className="angel-btn sm mt-24" type="submit">
                  <img className="btn-bg" src="/ui/button-primary.png" alt="" aria-hidden />
                  <span>TẠO THANH TOÁN</span>
                </button>
              </div>
            </form>
          ))}
        </section>

        <div className="flex justify-center mt-24">
          <Link href="/account" className="angel-btn">
            <img className="btn-bg" src="/ui/input-frame.png" alt="" aria-hidden />
            <span>QUAY LẠI TÀI KHOẢN</span>
          </Link>
        </div>
      </main>
    </div>
  );
}
