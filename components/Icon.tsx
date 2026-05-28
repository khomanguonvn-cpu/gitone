import type { ReactNode, SVGProps } from 'react';

export type IconName =
  | 'activity'
  | 'arrow-left'
  | 'book'
  | 'box'
  | 'calendar'
  | 'check'
  | 'clock'
  | 'coin'
  | 'crown'
  | 'database'
  | 'download'
  | 'external'
  | 'file'
  | 'flame'
  | 'gamepad'
  | 'gem'
  | 'gift'
  | 'home'
  | 'lock'
  | 'login'
  | 'logout'
  | 'mail'
  | 'megaphone'
  | 'phone'
  | 'receipt'
  | 'scale'
  | 'server'
  | 'settings'
  | 'shield'
  | 'sparkles'
  | 'sword'
  | 'user'
  | 'users'
  | 'wallet'
  | 'wing'
  | 'zap';

type IconProps = SVGProps<SVGSVGElement> & {
  name: IconName;
  size?: number;
};

const paths: Record<IconName, ReactNode> = {
  activity: (
    <>
      <path d="M22 12h-4l-3 7-6-14-3 7H2" />
      <path d="M18 12h4" />
    </>
  ),
  'arrow-left': (
    <>
      <path d="m12 19-7-7 7-7" />
      <path d="M19 12H5" />
    </>
  ),
  book: (
    <>
      <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" />
      <path d="M4 4.5A2.5 2.5 0 0 1 6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5z" />
      <path d="M8 6h8" />
    </>
  ),
  box: (
    <>
      <path d="m21 8-9-5-9 5 9 5 9-5z" />
      <path d="M3 8v8l9 5 9-5V8" />
      <path d="M12 13v8" />
    </>
  ),
  calendar: (
    <>
      <path d="M8 2v4" />
      <path d="M16 2v4" />
      <rect x="3" y="4" width="18" height="18" rx="2" />
      <path d="M3 10h18" />
      <path d="M8 14h.01" />
      <path d="M12 14h.01" />
      <path d="M16 14h.01" />
    </>
  ),
  check: (
    <>
      <path d="M20 6 9 17l-5-5" />
    </>
  ),
  clock: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7v6l4 2" />
    </>
  ),
  coin: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M8 12h8" />
      <path d="M12 7v10" />
      <path d="M15.5 8.5A5 5 0 1 0 15.5 15.5" />
    </>
  ),
  crown: (
    <>
      <path d="m3 8 4 4 5-7 5 7 4-4-2 10H5L3 8z" />
      <path d="M5 21h14" />
    </>
  ),
  database: (
    <>
      <ellipse cx="12" cy="5" rx="8" ry="3" />
      <path d="M4 5v6c0 1.7 3.6 3 8 3s8-1.3 8-3V5" />
      <path d="M4 11v6c0 1.7 3.6 3 8 3s8-1.3 8-3v-6" />
    </>
  ),
  download: (
    <>
      <path d="M12 3v12" />
      <path d="m7 10 5 5 5-5" />
      <path d="M5 21h14" />
    </>
  ),
  external: (
    <>
      <path d="M14 3h7v7" />
      <path d="m10 14 11-11" />
      <path d="M21 14v5a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5" />
    </>
  ),
  file: (
    <>
      <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
      <path d="M14 2v6h6" />
      <path d="M8 13h8" />
      <path d="M8 17h5" />
    </>
  ),
  flame: (
    <>
      <path d="M8.5 14.5A4.5 4.5 0 0 0 17 12c0-4-4-5-4-9-2 2-2.5 4-1.5 6C9 8 6 10 6 14a6 6 0 0 0 12 0" />
      <path d="M12 22a3 3 0 0 0 3-3c0-2-2-2.5-2-4-1 1-1.6 2-1 3-1.5-.4-3 .7-3 2a3 3 0 0 0 3 2z" />
    </>
  ),
  gamepad: (
    <>
      <path d="M7 8h10a5 5 0 0 1 4.8 6.4l-.7 2.4a3 3 0 0 1-5.3 1L14 15h-4l-1.8 2.8a3 3 0 0 1-5.3-1l-.7-2.4A5 5 0 0 1 7 8z" />
      <path d="M8 12h4" />
      <path d="M10 10v4" />
      <path d="M17 12h.01" />
      <path d="M19 14h.01" />
    </>
  ),
  gem: (
    <>
      <path d="M6 3h12l4 6-10 12L2 9l4-6z" />
      <path d="M2 9h20" />
      <path d="m8 9 4 12 4-12" />
      <path d="m6 3 2 6" />
      <path d="m18 3-2 6" />
    </>
  ),
  gift: (
    <>
      <rect x="3" y="8" width="18" height="4" rx="1" />
      <path d="M12 8v14" />
      <path d="M5 12v8a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-8" />
      <path d="M12 8H7.5A2.5 2.5 0 1 1 10 5.5L12 8z" />
      <path d="M12 8h4.5A2.5 2.5 0 1 0 14 5.5L12 8z" />
    </>
  ),
  home: (
    <>
      <path d="m3 11 9-8 9 8" />
      <path d="M5 10v10h14V10" />
      <path d="M9 20v-6h6v6" />
    </>
  ),
  lock: (
    <>
      <rect x="4" y="10" width="16" height="11" rx="2" />
      <path d="M8 10V7a4 4 0 0 1 8 0v3" />
      <path d="M12 15v2" />
    </>
  ),
  login: (
    <>
      <path d="M15 3h4a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-4" />
      <path d="m10 17 5-5-5-5" />
      <path d="M15 12H3" />
    </>
  ),
  logout: (
    <>
      <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
      <path d="m16 17 5-5-5-5" />
      <path d="M21 12H9" />
    </>
  ),
  mail: (
    <>
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="m3 7 9 6 9-6" />
    </>
  ),
  megaphone: (
    <>
      <path d="M3 11v2a2 2 0 0 0 2 2h2l4 5v-5l8-3V6l-8-3v5H5a2 2 0 0 0-2 2z" />
      <path d="M19 8a4 4 0 0 1 0 2" />
    </>
  ),
  phone: (
    <>
      <path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 2 .7 2.8a2 2 0 0 1-.5 2.1L8 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.5c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.8 2.1z" />
    </>
  ),
  receipt: (
    <>
      <path d="M5 2v20l3-2 2 2 2-2 2 2 2-2 3 2V2l-3 2-2-2-2 2-2-2-2 2-3-2z" />
      <path d="M8 8h8" />
      <path d="M8 12h8" />
      <path d="M8 16h5" />
    </>
  ),
  scale: (
    <>
      <path d="M12 3v18" />
      <path d="M5 6h14" />
      <path d="m6 6-3 7h6L6 6z" />
      <path d="m18 6-3 7h6l-3-7z" />
      <path d="M8 21h8" />
    </>
  ),
  server: (
    <>
      <rect x="3" y="4" width="18" height="6" rx="2" />
      <rect x="3" y="14" width="18" height="6" rx="2" />
      <path d="M7 7h.01" />
      <path d="M7 17h.01" />
      <path d="M11 7h6" />
      <path d="M11 17h6" />
    </>
  ),
  settings: (
    <>
      <path d="M12 15.5A3.5 3.5 0 1 0 12 8a3.5 3.5 0 0 0 0 7.5z" />
      <path d="M19.4 15a1.8 1.8 0 0 0 .4 2l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.8 1.8 0 0 0-2-.4 1.8 1.8 0 0 0-1 1.6V21a2 2 0 1 1-4 0v-.1a1.8 1.8 0 0 0-1-1.6 1.8 1.8 0 0 0-2 .4l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.8 1.8 0 0 0 .4-2 1.8 1.8 0 0 0-1.6-1H3a2 2 0 1 1 0-4h.1a1.8 1.8 0 0 0 1.6-1 1.8 1.8 0 0 0-.4-2l-.1-.1A2 2 0 1 1 7 4.1l.1.1a1.8 1.8 0 0 0 2 .4 1.8 1.8 0 0 0 1-1.6V3a2 2 0 1 1 4 0v.1a1.8 1.8 0 0 0 1 1.6 1.8 1.8 0 0 0 2-.4l.1-.1A2 2 0 1 1 20 7l-.1.1a1.8 1.8 0 0 0-.4 2 1.8 1.8 0 0 0 1.6 1H21a2 2 0 1 1 0 4h-.1a1.8 1.8 0 0 0-1.5 1z" />
    </>
  ),
  shield: (
    <>
      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
      <path d="m9 12 2 2 4-5" />
    </>
  ),
  sparkles: (
    <>
      <path d="M12 3 14.2 8.8 20 11l-5.8 2.2L12 19l-2.2-5.8L4 11l5.8-2.2L12 3z" />
      <path d="M19 3v4" />
      <path d="M21 5h-4" />
      <path d="M5 17v4" />
      <path d="M7 19H3" />
    </>
  ),
  sword: (
    <>
      <path d="m14.5 5.5 4-4 4 4-4 4" />
      <path d="m14.5 5.5-9 9" />
      <path d="m4 13 7 7" />
      <path d="m2 22 5-5" />
      <path d="m8 14 2 2" />
    </>
  ),
  user: (
    <>
      <circle cx="12" cy="8" r="4" />
      <path d="M4 21a8 8 0 0 1 16 0" />
    </>
  ),
  users: (
    <>
      <path d="M16 21a6 6 0 0 0-12 0" />
      <circle cx="10" cy="8" r="4" />
      <path d="M22 21a5 5 0 0 0-5-5" />
      <path d="M16 4a4 4 0 0 1 0 8" />
    </>
  ),
  wallet: (
    <>
      <path d="M3 7a2 2 0 0 1 2-2h14v14H5a2 2 0 0 1-2-2V7z" />
      <path d="M3 9h18" />
      <path d="M17 13h.01" />
    </>
  ),
  wing: (
    <>
      <path d="M21 4c-6 1-11 4-15 9" />
      <path d="M21 4c-1 8-6 14-15 17" />
      <path d="M6 13H2" />
      <path d="M8.5 10H4" />
      <path d="M11.5 7H7" />
      <path d="M14.5 5H10" />
    </>
  ),
  zap: (
    <>
      <path d="M13 2 3 14h8l-1 8 11-14h-8l1-6z" />
    </>
  )
};

export default function Icon({ name, size = 20, className = '', ...props }: IconProps) {
  return (
    <svg
      className={`svg-icon ${className}`.trim()}
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
      {...props}
    >
      {paths[name]}
    </svg>
  );
}
