import { prisma } from './db';

export type SiteConfig = {
  brand: string;
  serverName: string;
  slogan: string;
  alphaDate: string;
  alphaTime: string;
  betaDate: string;
  betaTime: string;
  downloadUrl: string;
  fanpageUrl: string;
  zaloUrl: string;
  discordUrl: string;
  notice: string;
  features: string[];
  packages: Array<{ name: string; amount: number; coins: number; bonus: string }>;
};

export const fallbackConfig: SiteConfig = {
  brand: 'MU Thiên Thần',
  serverName: 'Máy Chủ Angel',
  slogan: 'Huyền Thoại Trở Lại - Thiên Thần Giáng Thế',
  alphaDate: 'Đang cập nhật',
  alphaTime: '19:00',
  betaDate: 'Đang cập nhật',
  betaTime: '19:00',
  downloadUrl: '#',
  fanpageUrl: '#',
  zaloUrl: '#',
  discordUrl: '#',
  notice: 'Alpha Test nhận giftcode, Open Beta đua top săn boss nhận thưởng cực khủng.',
  features: [
    'Phiên bản chuẩn WebZen',
    'Ổn định lâu dài',
    'Bot tâm huyết',
    'Cộng đồng văn minh',
    'EXP x1000 - Drop x1000',
    'Không item ảo',
    'Cân bằng class',
    'Hỗ trợ nhiệt tình'
  ],
  packages: [
    { name: 'Gói Thiên Sứ', amount: 50000, coins: 50000, bonus: 'Giftcode tân thủ' },
    { name: 'Gói Đại Thiên Thần', amount: 100000, coins: 110000, bonus: '+10% xu' },
    { name: 'Gói Tổng Lãnh Thiên Thần', amount: 200000, coins: 240000, bonus: '+20% xu' }
  ]
};

const mojibakePattern = /[\u00c2-\u00c6]|\u00e1[\u00ba-\u00bb]/g;

function repairText(value: string) {
  if (!mojibakePattern.test(value)) return value;
  mojibakePattern.lastIndex = 0;

  try {
    const repaired = Buffer.from(value, 'latin1').toString('utf8');
    const before = (value.match(mojibakePattern) || []).length;
    mojibakePattern.lastIndex = 0;
    const after = (repaired.match(mojibakePattern) || []).length;
    mojibakePattern.lastIndex = 0;
    return after < before ? repaired : value;
  } catch {
    return value;
  }
}

function repairConfig(config: SiteConfig): SiteConfig {
  return {
    ...config,
    brand: repairText(config.brand),
    serverName: repairText(config.serverName),
    slogan: repairText(config.slogan),
    alphaDate: repairText(config.alphaDate),
    betaDate: repairText(config.betaDate),
    notice: repairText(config.notice),
    features: config.features.map(repairText),
    packages: config.packages.map((pkg) => ({
      ...pkg,
      name: repairText(pkg.name),
      bonus: repairText(pkg.bonus)
    }))
  };
}

export async function getSiteConfig(): Promise<SiteConfig> {
  const row = await prisma.siteSetting.findUnique({ where: { key: 'site_config' } }).catch(() => null);
  if (!row) return fallbackConfig;
  try {
    return repairConfig({ ...fallbackConfig, ...JSON.parse(row.value) });
  } catch {
    return fallbackConfig;
  }
}

export async function saveSiteConfig(config: SiteConfig) {
  return prisma.siteSetting.upsert({
    where: { key: 'site_config' },
    update: { value: JSON.stringify(config) },
    create: { key: 'site_config', value: JSON.stringify(config) }
  });
}
