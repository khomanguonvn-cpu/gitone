import Link from 'next/link';
import Nav from '@/components/Nav';
import { getSiteConfig } from '@/lib/settings';

const files = [
  {
    title: 'Bản Cài Đặt Đầy Đủ',
    desc: 'Bao gồm đầy đủ âm thanh, hình ảnh và patch mới nhất. Tải về giải nén rồi chơi ngay — không cần cài thêm gì.',
    size: '1.2 GB',
    tag: 'Khuyên Dùng',
    icon: '📦'
  },
  {
    title: 'Bản Patch Cập Nhật',
    desc: 'Dành cho người chơi đã có Client cũ. Sao chép đè file vào thư mục game hiện tại để cập nhật nhanh.',
    size: '45 MB',
    tag: 'Cập Nhật Nhanh',
    icon: '⚡'
  },
  {
    title: 'Hướng Dẫn Cài Đặt',
    desc: 'Tài liệu chi tiết: giải nén, cấp quyền admin, cách khắc phục các lỗi phổ biến khi khởi động game.',
    size: 'Xem Online',
    tag: 'Hỗ Trợ',
    icon: '📖'
  }
];

export default async function DownloadPage() {
  const cfg = await getSiteConfig();

  return (
    <div className="page-bg">
      <img className="bg-img" src="/ui/bg-heaven.png" alt="" aria-hidden />
      <div className="bg-overlay" aria-hidden />

      <Nav />

      <main className="container section">
        <div className="section-head">
          <img
            className="glow-anim"
            src="/ui/logo-wordmark.png"
            alt="MU Thiên Thần"
            style={{ width: 'min(560px,92%)', margin: '0 auto' }}
          />
          <h1 className="gradient-text cinzel" style={{ fontSize: 'clamp(24px,3vw,40px)', marginTop: 12 }}>
            TẢI GAME MU THIÊN THẦN
          </h1>
          <p>Tải bộ cài đặt Client chính thức, patch cập nhật và xem hướng dẫn cài đặt chi tiết để tham gia Máy Chủ Angel.</p>
        </div>

        <div className="img-frame dl-hero">
          <img className="f-img" src="/ui/panel-dark.png" alt="" aria-hidden />
          <div className="f-body dl-hero-body">
            <div className="dl-hero-text">
              <div className="eyebrow" style={{ color: 'var(--blue)', marginBottom: 8 }}>Client Chính Thức Máy Chủ Angel</div>
              <h2 className="gradient-text cinzel" style={{ fontSize: 28, marginBottom: 10 }}>SẴN SÀNG CHINH PHỤC?</h2>
              <p className="muted" style={{ fontSize: 14, maxWidth: 420, lineHeight: 1.7 }}>
                Nhấn tải ngay để nhận bộ cài đặt đầy đủ tốc độ cao.
                Sau khi tải, chạy <strong style={{ color: '#c8e4ff' }}>Main.exe</strong> với quyền admin để vào game.
              </p>
            </div>
            <div className="dl-hero-btns">
              <a
                className="angel-btn lg"
                href={cfg.downloadUrl || '#'}
                target="_blank"
                rel="noopener noreferrer"
              >
                <img className="btn-bg" src="/ui/button-primary.png" alt="" aria-hidden />
                <span>⬇ TẢI GAME NGAY</span>
              </a>
              <Link href="/register" className="angel-btn lg">
                <img className="btn-bg" src="/ui/input-frame.png" alt="" aria-hidden />
                <span>ĐĂNG KÝ TK</span>
              </Link>
            </div>
          </div>
        </div>

        <div className="pkg-grid mt-24">
          {files.map((item) => (
            <div className="img-frame pkg-panel magic-sweep" key={item.title}>
              <img className="f-img" src="/ui/vertical-badge.png" alt="" aria-hidden />
              <div className="f-body">
                <div style={{ fontSize: 36, lineHeight: 1 }}>{item.icon}</div>
                <div className="eyebrow" style={{ color: 'var(--blue)', textAlign: 'center', marginTop: 16 }}>{item.tag}</div>
                
                <h3 className="cinzel" style={{ fontSize: 18, fontWeight: 900, color: '#f0f8ff', textAlign: 'center', textTransform: 'uppercase', marginTop: 8 }}>
                  {item.title}
                </h3>
                
                <p className="muted" style={{ fontSize: 14, lineHeight: 1.65, textAlign: 'center', flex: 1, marginTop: 12 }}>
                  {item.desc}
                </p>

                <div className="pkg-bonus" style={{ color: 'var(--gold)', marginTop: 12, width: '100%' }}>
                  <img className="btn-bg" src="/ui/input-frame.png" alt="" aria-hidden style={{position:'absolute',inset:0,width:'100%',height:'100%',pointerEvents:'none',opacity:0.6}} />
                  <span>Dung lượng: <strong>{item.size}</strong></span>
                </div>

                <a
                  className="angel-btn sm"
                  href={cfg.downloadUrl || '#'}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{ marginTop: 24 }}
                >
                  <img className="btn-bg" src="/ui/button-primary.png" alt="" aria-hidden />
                  <span>Tải Ngay</span>
                </a>
              </div>
            </div>
          ))}
        </div>

        <div className="img-frame mt-24">
          <img className="f-img" src="/ui/panel-dark.png" alt="" aria-hidden />
          <div className="f-body" style={{ padding: '38px 40px' }}>
            <div className="title-banner" style={{ marginBottom: 20 }}>
              <img src="/ui/title-banner.png" alt="" aria-hidden />
              <span className="banner-text">Hướng Dẫn Cài Đặt</span>
            </div>
            <div className="dl-steps">
              {[
                ['Bước 1', 'Tải Bản Cài Đặt Đầy Đủ (Client Full) hoặc Bản Patch Update về máy tính.'],
                ['Bước 2', 'Giải nén file tải về bằng WinRAR hoặc 7-Zip. Click chuột phải → Extract Here.'],
                ['Bước 3', 'Vào thư mục giải nén, click chuột phải vào Main.exe hoặc Launcher.exe → Run as Administrator.'],
                ['Bước 4', 'Nhập tên tài khoản và mật khẩu đã đăng ký tại trang web này để bắt đầu chinh phục.']
              ].map(([step, desc]) => (
                <div className="dl-step" key={step}>
                  <div className="dl-step-num cinzel">{step}</div>
                  <div className="dl-step-desc">{desc}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
