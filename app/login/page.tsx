'use client';
import Link from 'next/link';

export default function LoginPage() {
  return (
    <div className="auth-page">
      <img className="auth-bg-img" src="/ui/bg-heaven.png" alt="" aria-hidden />
      <div className="auth-bg-ov" aria-hidden />

      <a href="/" className="auth-logo-badge">
        <img src="/ui/logo-round.png" alt="MU Thiên Thần" />
      </a>

      <div className="auth-center-wrap">
        <div className="auth-frame-wrap">
          <img className="auth-frame-img" src="/ui/sidebar-panel.png" alt="" aria-hidden />

          <div className="auth-frame-body-reg">
            <div className="auth-head">
              <div className="eyebrow" style={{ color: 'var(--blue)' }}>Hệ Thống Thành Viên</div>
              <h1 className="auth-title">ĐĂNG NHẬP</h1>
              <p className="auth-sub">Tài khoản và mật khẩu của bạn được mã hóa an toàn.</p>
            </div>

            <form className="auth-form-inner" method="post" action="/api/auth/login">
              <div className="auth-slot">
                <label className="auth-label">Tài khoản</label>
                <div className="auth-input-row">
                  <img className="auth-inp-img" src="/ui/input-frame.png" alt="" aria-hidden />
                  <input
                    name="login"
                    required
                    autoComplete="username"
                    placeholder="Email hoặc Tên tài khoản"
                    className="auth-input"
                  />
                </div>
              </div>

              <div className="auth-slot">
                <label className="auth-label">Mật khẩu</label>
                <div className="auth-input-row">
                  <img className="auth-inp-img" src="/ui/input-frame.png" alt="" aria-hidden />
                  <input
                    type="password"
                    name="password"
                    required
                    autoComplete="current-password"
                    placeholder="Mật khẩu của bạn"
                    className="auth-input"
                  />
                </div>
              </div>

              <div className="auth-actions-slot">
                <button className="angel-btn lg" type="submit" style={{ width: '100%' }}>
                  <img className="btn-bg" src="/ui/button-primary.png" alt="" aria-hidden />
                  <span>VÀO TÀI KHOẢN</span>
                </button>
                <Link href="/register" className="angel-btn sm" style={{ width: '100%' }}>
                  <img className="btn-bg" src="/ui/input-frame.png" alt="" aria-hidden />
                  <span>ĐĂNG KÝ MỚI</span>
                </Link>
              </div>
            </form>

            <Link href="/" className="auth-back-link">Quay lại trang chủ</Link>
          </div>
        </div>

        <div className="auth-char-side">
          <img className="auth-wordmark glow-anim" src="/ui/logo-wordmark.png" alt="MU Thiên Thần" />
          <img className="auth-char float-anim" src="/ui/angel-knight.png" alt="Thiên Thần Chiến Binh" />
        </div>
      </div>
    </div>
  );
}
