import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcryptjs';

const prisma = new PrismaClient();

const defaultConfig = {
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

async function main() {
  const adminEmail = process.env.ADMIN_EMAIL || 'admin@muangel.local';
  const adminPassword = process.env.ADMIN_PASSWORD || 'Admin@123456';
  const passwordHash = await bcrypt.hash(adminPassword, 12);

  await prisma.user.upsert({
    where: { email: adminEmail },
    update: { role: 'ADMIN', passwordHash, isActive: true },
    create: {
      email: adminEmail,
      username: 'admin',
      passwordHash,
      role: 'ADMIN',
      isActive: true
    }
  });

  await prisma.siteSetting.upsert({
    where: { key: 'site_config' },
    update: { value: JSON.stringify(defaultConfig) },
    create: { key: 'site_config', value: JSON.stringify(defaultConfig) }
  });
}

main().finally(async () => prisma.$disconnect());
