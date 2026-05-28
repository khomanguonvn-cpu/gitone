import { NextResponse } from 'next/server';
import { z } from 'zod';
import { prisma } from '@/lib/db';
import { createSession, hashPassword } from '@/lib/auth';

const schema = z.object({
  username: z.string().min(4).max(32).regex(/^[a-zA-Z0-9_]+$/),
  email: z.string().email(),
  gameAccount: z.string().min(4).max(32),
  phone: z.string().max(20).optional(),
  password: z.string().min(8).max(100)
});

export async function POST(req: Request) {
  const form = Object.fromEntries(await req.formData());
  const parsed = schema.safeParse(form);
  if (!parsed.success) return NextResponse.json({ error: 'Dữ liệu đăng ký không hợp lệ' }, { status: 400 });
  const data = parsed.data;
  const exists = await prisma.user.findFirst({ where: { OR: [{ email: data.email }, { username: data.username }] } });
  if (exists) return NextResponse.json({ error: 'Email hoặc username đã tồn tại' }, { status: 409 });
  const user = await prisma.user.create({ data: { ...data, passwordHash: await hashPassword(data.password) } });
  await createSession({ id: user.id, role: user.role, username: user.username });
  return NextResponse.redirect(new URL('/account', req.url));
}
