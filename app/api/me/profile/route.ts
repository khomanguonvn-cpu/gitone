import { NextResponse } from 'next/server';
import { requireUser } from '@/lib/auth';
import { prisma } from '@/lib/db';

export async function POST(req: Request) {
  const user = await requireUser();
  if (!user) return NextResponse.redirect(new URL('/login', req.url));
  const form = await req.formData();
  await prisma.user.update({
    where: { id: user.id },
    data: {
      gameAccount: String(form.get('gameAccount') || '').slice(0, 32),
      phone: String(form.get('phone') || '').slice(0, 20)
    }
  });
  return NextResponse.redirect(new URL('/account', req.url));
}
