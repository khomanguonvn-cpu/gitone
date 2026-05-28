import { NextResponse } from 'next/server';
import { requireAdmin } from '@/lib/auth';
import { saveSiteConfig } from '@/lib/settings';

export async function POST(req: Request) {
  const admin = await requireAdmin();
  if (!admin) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  const form = await req.formData();
  let packages = [] as any[];
  try { packages = JSON.parse(String(form.get('packages') || '[]')); } catch { return NextResponse.json({ error: 'JSON gói nạp không hợp lệ' }, { status: 400 }); }
  const config = {
    brand: String(form.get('brand') || ''),
    serverName: String(form.get('serverName') || ''),
    slogan: String(form.get('slogan') || ''),
    alphaDate: String(form.get('alphaDate') || ''),
    alphaTime: String(form.get('alphaTime') || ''),
    betaDate: String(form.get('betaDate') || ''),
    betaTime: String(form.get('betaTime') || ''),
    downloadUrl: String(form.get('downloadUrl') || '#'),
    fanpageUrl: String(form.get('fanpageUrl') || '#'),
    zaloUrl: String(form.get('zaloUrl') || '#'),
    discordUrl: String(form.get('discordUrl') || '#'),
    notice: String(form.get('notice') || ''),
    features: String(form.get('features') || '').split('\n').map(x => x.trim()).filter(Boolean),
    packages: packages.map(p => ({ name: String(p.name), amount: Number(p.amount), coins: Number(p.coins), bonus: String(p.bonus || '') }))
  };
  await saveSiteConfig(config);
  return NextResponse.redirect(new URL('/admin/settings?saved=1', req.url));
}
