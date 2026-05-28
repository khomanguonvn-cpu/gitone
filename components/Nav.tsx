import Link from 'next/link';
import { requireUser } from '@/lib/auth';
import Icon from '@/components/Icon';

export default async function Nav() {
  const user = await requireUser();

  return (
    <header className="nav-shell">
      <div className="nav-shell-bg" aria-hidden />
      <div className="container nav-bar">
        <Link href="/" className="nav-logo" aria-label="MU Thiên Thần">
          <img src="/ui/logo-wordmark.png" alt="MU Thiên Thần" />
        </Link>

        <nav className="nav-menu" aria-label="Điều hướng chính">
          <a href="/#lich-mo" className="nav-link">
            <Icon name="calendar" size={17} />
            <span>Lịch mở</span>
          </a>
          <a href="/#tinh-nang" className="nav-link">
            <Icon name="sparkles" size={17} />
            <span>Tính năng</span>
          </a>
          <a href="/#nap-the" className="nav-link">
            <Icon name="wallet" size={17} />
            <span>Nạp thẻ</span>
          </a>
          <Link href="/download" className="nav-link">
            <Icon name="download" size={17} />
            <span>Tải game</span>
          </Link>
          <Link href="/account" className="nav-link">
            <Icon name="user" size={17} />
            <span>Tài khoản</span>
          </Link>
        </nav>

        <div className="nav-actions">
          {user ? (
            <>
              <Link href={user.role === 'ADMIN' ? '/admin' : '/account'} className="angel-btn sm">
                <img className="btn-bg" src="/ui/button-primary.png" alt="" aria-hidden />
                <Icon name="shield" size={17} />
                <span>{user.username}</span>
              </Link>
              <form method="post" action="/api/auth/logout">
                <button className="angel-btn sm" type="submit">
                  <img className="btn-bg" src="/ui/input-frame.png" alt="" aria-hidden />
                  <Icon name="logout" size={17} />
                  <span>Đăng xuất</span>
                </button>
              </form>
            </>
          ) : (
            <>
              <Link href="/login" className="angel-btn sm">
                <img className="btn-bg" src="/ui/input-frame.png" alt="" aria-hidden />
                <Icon name="login" size={17} />
                <span>Đăng nhập</span>
              </Link>
              <Link href="/register" className="angel-btn sm">
                <img className="btn-bg" src="/ui/button-primary.png" alt="" aria-hidden />
                <Icon name="user" size={17} />
                <span>Đăng ký</span>
              </Link>
            </>
          )}
        </div>
      </div>
    </header>
  );
}
