import Nav from '@/components/Nav';

const assets = [
  ['logo-wordmark.png', 'Logo chữ dùng cho header, hero và trang tải game'],
  ['logo-round.png', 'Logo tròn dùng cho avatar, admin và tài khoản'],
  ['bg-heaven.png', 'Ảnh nền thiên đường dùng toàn site'],
  ['angel-knight.png', 'Nhân vật đặt ở hero và auth'],
  ['panel-light.png', 'Khung sáng dùng cho form và nội dung chính'],
  ['panel-dark.png', 'Khung tối dùng cho gói nạp, bảng và admin'],
  ['sidebar-panel.png', 'Khung sidebar tài khoản và admin'],
  ['button-primary.png', 'Nút fantasy dùng toàn website'],
  ['input-frame.png', 'Khung input thường'],
  ['password-frame.png', 'Khung input mật khẩu'],
  ['icon-frame.png', 'Khung trang trí icon'],
  ['title-banner.png', 'Banner tiêu đề section'],
  ['vertical-badge.png', 'Badge dọc trang trí']
];

export default function UiKitPage() {
  return (
    <div className="page-bg">
      <img className="bg-img" src="/ui/bg-heaven.png" alt="" aria-hidden />
      <div className="bg-overlay" aria-hidden />
      <Nav />

      <main className="container section">
        <div className="section-head">
          <img className="glow-anim" src="/ui/logo-wordmark.png" alt="MU Thiên Thần" style={{ width: 'min(620px, 100%)' }} />
          <h1 className="gradient-text">Bộ ảnh UI PNG</h1>
          <p>Trang kiểm tra nhanh toàn bộ asset giao diện đang được dùng trong website.</p>
        </div>

        <div className="ui-kit-grid">
          {assets.map(([file, desc]) => (
            <article className="ui-asset-card magic-sweep" key={file}>
              <img src={`/ui/${file}`} alt={file} />
              <div className="asset-name">{file}</div>
              <p className="muted">{desc}</p>
            </article>
          ))}
        </div>
      </main>
    </div>
  );
}
