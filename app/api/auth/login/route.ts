import { NextResponse } from 'next/server';
import { prisma } from '@/lib/db';
import { createSession, verifyPassword } from '@/lib/auth';

export async function POST(req: Request) {
  const form = await req.formData();
  const login = String(form.get('login') || '').trim();
  const password = String(form.get('password') || '');
  const user = await prisma.user.findFirst({ where: { OR: [{ email: login }, { username: login }] } });
  if (!user || !user.isActive) return NextResponse.json({ error: 'Tài khoản không tồn tại hoặc đã bị khóa' }, { status: 401 });
  const ok = await verifyPassword(password, user.passwordHash);
  if (!ok) return NextResponse.json({ error: 'Sai mật khẩu' }, { status: 401 });
  await createSession({ id: user.id, role: user.role, username: user.username });
  return NextResponse.redirect(new URL(user.role === 'ADMIN' ? '/admin' : '/account', req.url));
}
