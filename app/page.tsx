import Link from 'next/link';
import Nav from '@/components/Nav';
import { getSiteConfig } from '@/lib/settings';

const iconMap = ['⚔️','🪽','💎','👑','🔥','🛡️','⚖️','🎁'];

export default async function Home() {
  const cfg = await getSiteConfig();
  return (
    <div className="page-bg">
      <img className="bg-img" src="/ui/bg-heaven.png" alt="" aria-hidden />
      <div className="bg-overlay" aria-hidden />

      <Nav />

      {/* ═══ HERO ═══ */}
      <main className="container hero">
        <div className="hero-grid">

          {/* Cột trái */}
          <section className="hero-copy">
            <div className="eyebrow">Phiên Bản Chuẩn WebZen • Ra Mắt 2026</div>

            <img
              className="hero-logo glow-anim"
              src="/ui/logo-wordmark.png"
              alt="MU Thiên Thần - Máy Chủ Angel"
            />

            <h1 className="hero-slogan gradient-text cinzel">{cfg.slogan}</h1>

            <p className="hero-desc">
              Thế giới MU huyền thoại trở lại với phiên bản chuẩn WebZen — Gameplay cân bằng, kinh tế
              minh bạch, cộng đồng văn minh. Trải nghiệm hành trình chinh phục đỉnh cao cùng
              hàng nghìn chiến binh dũng mãnh trên Máy Chủ Angel.
            </p>

            <div className="img-frame notice-box">
              <img className="f-img" src="/ui/panel-dark.png" alt="" aria-hidden />
              <div className="f-body" style={{ padding: '24px 32px' }}>
                <strong style={{ color: 'var(--gold)', fontFamily: 'Cinzel, serif', display: 'block', marginBottom: '8px' }}>📢 THÔNG BÁO TỪ BAN QUẢN TRỊ</strong>
                <p style={{ color: '#b0cce8', fontSize: '15px' }}>{cfg.notice}</p>
              </div>
            </div>

            <div className="hero-btns">
              <Link href="/register" className="angel-btn lg">
                <img className="btn-bg" src="/ui/button-primary.png" alt="" aria-hidden />
                <span>ĐĂNG KÝ NGAY</span>
              </Link>
              <Link href="/download" className="angel-btn">
                <img className="btn-bg" src="/ui/input-frame.png" alt="" aria-hidden />
                <span>TẢI GAME</span>
              </Link>
              <Link href="/login" className="angel-btn">
                <img className="btn-bg" src="/ui/input-frame.png" alt="" aria-hidden />
                <span>ĐĂNG NHẬP</span>
              </Link>
            </div>
          </section>

          {/* Cột phải */}
          <section className="hero-right">
            <div className="img-frame schedule-panel">
              <img className="f-img" src="/ui/sidebar-panel.png" alt="" aria-hidden />
              <div className="f-body panel-body">
                <img className="panel-logo glow-anim" src="/ui/logo-round.png" alt="Logo MU Thiên Thần" />
                
                <h3 className="cinzel" style={{ fontSize: 18, color: '#f0f8ff', margin: '4px 0', textTransform: 'uppercase' }}>Thông Tin</h3>
                
                <div className="meta-grid">
                  <div className="img-frame meta-card">
                    <img className="f-img" src="/ui/input-frame.png" alt="" aria-hidden />
                    <b>Máy Chủ Chính</b>
                    <span className="val">{cfg.serverName}</span>
                  </div>
                  <div className="img-frame meta-card">
                    <img className="f-img" src="/ui/input-frame.png" alt="" aria-hidden />
                    <b>Hệ Thống Nạp</b>
                    <span className="val">PayOS Tự Động</span>
                    <span className="sub">Tích hợp giao dịch 24/7</span>
                  </div>
                </div>

                <div style={{ width: '100%', borderTop: '1px solid rgba(103,215,255,.15)', margin: '10px 0' }} />

                <div className="meta-grid">
                  <div className="img-frame meta-card">
                    <img className="f-img" src="/ui/input-frame.png" alt="" aria-hidden />
                    <b>Alpha Test</b>
                    <span className="val">{cfg.alphaTime}</span>
                    <span className="sub">{cfg.alphaDate}</span>
                  </div>
                  <div className="img-frame meta-card">
                    <img className="f-img" src="/ui/input-frame.png" alt="" aria-hidden />
                    <b>Open Beta</b>
                    <span className="val">{cfg.betaTime}</span>
                    <span className="sub">{cfg.betaDate}</span>
                  </div>
                </div>
              </div>
            </div>

            <img
              className="hero-char"
              src="/ui/angel-knight.png"
              alt="Thiên Thần Chiến Binh"
            />
          </section>
        </div>
      </main>

      {/* ═══ LỊCH KHAI MỞ ═══ */}
      <section id="lich-mo" className="section">
        <div className="container">
          <div className="section-head">
            <div className="title-banner">
              <img src="/ui/title-banner.png" alt="" aria-hidden />
              <span className="banner-text">Lộ Trình Khai Mở</span>
            </div>
            <h2 className="gradient-text cinzel">Lịch Khai Mở &amp; Thông Số</h2>
            <p>Hành trình xây dựng cộng đồng MU vững mạnh và thông số cấu hình máy chủ chi tiết được đồng bộ.</p>
          </div>

          <div className="sched-grid">
            {/* Cột 1 */}
            <div className="img-frame sched-card magic-sweep">
              <img className="f-img" src="/ui/vertical-badge.png" alt="" aria-hidden />
              <div className="f-body">
                <div>
                  <div className="eyebrow" style={{ color: 'var(--blue)' }}>Giai Đoạn 01</div>
                  <h3 className="cinzel" style={{ fontSize: 20, color: '#f0f8ff', marginTop: 6 }}>ALPHA TEST</h3>
                </div>
                <div>
                  <div className="date-big">{cfg.alphaTime}</div>
                  <div className="date-label">{cfg.alphaDate}</div>
                </div>
                <p className="muted" style={{ fontSize: 13, lineHeight: 1.6 }}>
                  Trải nghiệm sớm hệ thống class, tính năng ép đồ, săn boss hoàng kim và nhận hàng loạt mã quà tặng Giftcode tri ân ngày Open Beta.
                </p>
                <div style={{ marginTop: 10 }}>
                  <Link href="/register" className="angel-btn sm">
                    <img className="btn-bg" src="/ui/button-primary.png" alt="" aria-hidden />
                    <span>Tham Gia</span>
                  </Link>
                </div>
              </div>
            </div>

            {/* Cột 2 */}
            <div className="img-frame sched-card magic-sweep">
              <img className="f-img" src="/ui/vertical-badge.png" alt="" aria-hidden />
              <div className="f-body">
                <div>
                  <div className="eyebrow">Giai Đoạn 02</div>
                  <h3 className="cinzel" style={{ fontSize: 20, color: '#f0f8ff', marginTop: 6 }}>OPEN BETA</h3>
                </div>
                <div>
                  <div className="date-big">{cfg.betaTime}</div>
                  <div className="date-label">{cfg.betaDate}</div>
                </div>
                <p className="muted" style={{ fontSize: 13, lineHeight: 1.6 }}>
                  Đua top cấp độ nhận giải thưởng giá trị lớn. Khai mở chiến trường Công Thành Chiến rực lửa cùng hệ thống bang hội liên minh.
                </p>
                <div style={{ marginTop: 10 }}>
                  <Link href="/download" className="angel-btn sm">
                    <img className="btn-bg" src="/ui/button-primary.png" alt="" aria-hidden />
                    <span>Tải Game</span>
                  </Link>
                </div>
              </div>
            </div>

            {/* Cột 3 */}
            <div className="img-frame sched-card magic-sweep">
              <img className="f-img" src="/ui/vertical-badge.png" alt="" aria-hidden />
              <div className="spec-panel-body">
                <div className="text-center">
                  <div className="eyebrow" style={{ color: 'var(--blue)' }}>Thông Số</div>
                  <h3 className="cinzel" style={{ fontSize: 18, color: '#f0f8ff', marginTop: 4 }}>MÁY CHỦ ANGEL</h3>
                </div>

                <div className="spec-slot-container">
                  <div className="spec-slot-item">
                    <span className="label">PHIÊN BẢN SE6.3</span>
                    <span className="val">Lối chơi Classic Hoài Niệm</span>
                  </div>
                  <div className="spec-slot-item">
                    <span className="label">KINH NGHIỆM EXP</span>
                    <span className="val">EXP x100 • Drop Ngọc 10%</span>
                  </div>
                  <div className="spec-slot-item">
                    <span className="label">GIỚI HẠN RESET</span>
                    <span className="val">Reset Giới Hạn Theo Ngày</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ═══ TÍNH NĂNG ═══ */}
      <section id="tinh-nang" className="section">
        <div className="container">
          <div className="section-head">
            <div className="title-banner">
              <img src="/ui/title-banner.png" alt="" aria-hidden />
              <span className="banner-text">Hệ Thống Tính Năng</span>
            </div>
            <h2 className="gradient-text cinzel">Vì Sao Chọn MU Thiên Thần?</h2>
            <p>Hệ thống gameplay được thiết kế chỉn chu, tối ưu hóa tối đa cho trải nghiệm chơi game bền vững lâu dài.</p>
          </div>

          <div className="feat-grid">
            {cfg.features.map((f, i) => (
              <div className="img-frame feat-card" key={f}>
                <img className="f-img" src="/ui/vertical-badge.png" alt="" aria-hidden />
                <div className="f-body">
                  <div className="feat-icon">
                    <img src="/ui/icon-frame.png" alt="" aria-hidden />
                    <span>{iconMap[i % iconMap.length]}</span>
                  </div>
                  <div className="feat-name">{f}</div>
                  <div className="feat-desc">Được xây dựng tối ưu, mang lại sự cân bằng hoàn hảo cho toàn bộ người chơi.</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══ GÓI NẠP XU ═══ */}
      <section id="nap-the" className="section">
        <div className="container">
          <div className="section-head">
            <div className="title-banner">
              <img src="/ui/title-banner.png" alt="" aria-hidden />
              <span className="banner-text">Mệnh Giá Gói Nạp</span>
            </div>
            <h2 className="gradient-text cinzel">Gói Nạp Xu Ưu Đãi</h2>
            <p>Nạp xu tự động thông qua PayOS — thanh toán QR ngân hàng lập tức, tiền vào ví tài khoản sau 3 giây.</p>
          </div>

          <div className="pkg-grid">
            {cfg.packages.map((pkg) => (
              <div className="img-frame pkg-card magic-sweep" key={pkg.name}>
                <img className="f-img" src="/ui/vertical-badge.png" alt="" aria-hidden />
                <div className="f-body">
                  <div className="eyebrow" style={{ color: 'var(--blue)' }}>Gói Ưu Đãi</div>
                  <div className="pkg-name">{pkg.name}</div>
                  
                  <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                    <div className="pkg-price">{pkg.amount.toLocaleString('vi-VN')}đ</div>
                    <div className="pkg-coins">🪙 {pkg.coins.toLocaleString('vi-VN')} xu</div>
                  </div>

                  <div className="pkg-bonus">
                    <img className="btn-bg" src="/ui/input-frame.png" alt="" aria-hidden style={{position:'absolute',inset:0,width:'100%',height:'100%',pointerEvents:'none',opacity:0.6}} />
                    <span>{pkg.bonus}</span>
                  </div>

                  <div style={{ marginTop: 12 }}>
                    <Link href={`/account/wallet?amount=${pkg.amount}`} className="angel-btn sm">
                      <img className="btn-bg" src="/ui/button-primary.png" alt="" aria-hidden />
                      <span>NẠP XU</span>
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══ CTA ═══ */}
      <section className="section">
        <div className="container">
          <div className="img-frame cta-wrap">
            <img className="f-img" src="/ui/panel-dark.png" alt="" aria-hidden />
            <div className="f-body">
              <div>
                <strong className="gradient-text cinzel">Khởi Đầu Hành Trình Chinh Phục Ngay!</strong>
                <p>Hàng ngàn chiến binh kỳ cựu đã sẵn sàng tham chiến. Đăng ký tài khoản miễn phí và tải bộ cài game ngay hôm nay.</p>
              </div>
              <div className="cta-btns">
                <Link href="/register" className="angel-btn lg">
                  <img className="btn-bg" src="/ui/button-primary.png" alt="" aria-hidden />
                  <span>TẠO TÀI KHOẢN</span>
                </Link>
                <Link href="/download" className="angel-btn">
                  <img className="btn-bg" src="/ui/input-frame.png" alt="" aria-hidden />
                  <span>TẢI CLIENT GAME</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
