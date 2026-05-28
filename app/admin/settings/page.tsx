import AdminShell from '@/components/AdminShell';
import Icon from '@/components/Icon';
import { requireAdmin } from '@/lib/auth';
import { getSiteConfig } from '@/lib/settings';
import { redirect } from 'next/navigation';

function InputField({
  label,
  name,
  defaultValue,
  type = 'text'
}: {
  label: string;
  name: string;
  defaultValue: string;
  type?: string;
}) {
  return (
    <div className="angel-field">
      <label htmlFor={name}>{label}</label>
      <div className="angel-input-wrap">
        <img src="/ui/input-frame.png" alt="" aria-hidden />
        <input id={name} className="angel-input" type={type} name={name} defaultValue={defaultValue} />
      </div>
    </div>
  );
}

function TextareaField({
  label,
  name,
  defaultValue,
  rows = 5
}: {
  label: string;
  name: string;
  defaultValue: string;
  rows?: number;
}) {
  return (
    <div className="angel-field">
      <label htmlFor={name}>{label}</label>
      <div className="angel-textarea-wrap">
        <textarea id={name} className="angel-textarea" name={name} defaultValue={defaultValue} rows={rows} />
      </div>
    </div>
  );
}

export default async function SettingsPage() {
  const admin = await requireAdmin();
  if (!admin) redirect('/login');

  const cfg = await getSiteConfig();

  return (
    <AdminShell>
      <div className="section-title">
        <div className="title-banner">
          <img src="/ui/title-banner.png" alt="" aria-hidden />
          <span className="banner-text">Cấu hình trang</span>
        </div>
        <h1 className="gradient-text">Cấu hình toàn bộ website</h1>
        <p>Thay đổi thương hiệu, lịch Alpha, Open Beta, liên kết tải game và dữ liệu gói nạp trực tiếp từ admin.</p>
      </div>

      <form className="frame-panel" method="post" action="/api/admin/settings">
        <img className="f-img" src="/ui/panel-light.png" alt="" aria-hidden />
        <div className="f-body form-grid">
          <div className="form-grid cols-3">
            <InputField label="Brand" name="brand" defaultValue={cfg.brand} />
            <InputField label="Tên máy chủ" name="serverName" defaultValue={cfg.serverName} />
            <InputField label="Slogan" name="slogan" defaultValue={cfg.slogan} />
            <InputField label="Alpha date" name="alphaDate" defaultValue={cfg.alphaDate} />
            <InputField label="Alpha time" name="alphaTime" defaultValue={cfg.alphaTime} />
            <InputField label="Beta date" name="betaDate" defaultValue={cfg.betaDate} />
            <InputField label="Beta time" name="betaTime" defaultValue={cfg.betaTime} />
            <InputField label="Download URL" name="downloadUrl" defaultValue={cfg.downloadUrl} />
            <InputField label="Fanpage URL" name="fanpageUrl" defaultValue={cfg.fanpageUrl} />
          </div>

          <div className="form-grid cols-2">
            <InputField label="Zalo URL" name="zaloUrl" defaultValue={cfg.zaloUrl} />
            <InputField label="Discord URL" name="discordUrl" defaultValue={cfg.discordUrl} />
          </div>

          <TextareaField label="Thông báo" name="notice" defaultValue={cfg.notice} />
          <TextareaField label="Tính năng, mỗi dòng một mục" name="features" defaultValue={cfg.features.join('\n')} rows={8} />
          <TextareaField label="Gói nạp JSON" name="packages" defaultValue={JSON.stringify(cfg.packages, null, 2)} rows={10} />

          <div className="hero-btns mt-12">
            <button className="angel-btn lg" type="submit">
              <img className="btn-bg" src="/ui/button-primary.png" alt="" aria-hidden />
              <Icon name="check" size={18} />
              <span>Lưu cấu hình</span>
            </button>
          </div>
        </div>
      </form>
    </AdminShell>
  );
}
