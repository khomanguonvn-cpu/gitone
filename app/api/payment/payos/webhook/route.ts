import { NextResponse } from 'next/server';
import { prisma } from '@/lib/db';
import { verifyPayosWebhook } from '@/lib/payos';

export async function POST(req: Request) {
  const payload = await req.json();
  if (!verifyPayosWebhook(payload)) return NextResponse.json({ error: 'Invalid signature' }, { status: 401 });
  const data = payload.data;
  const orderCode = BigInt(data.orderCode);
  const code = String(data.code || '').toUpperCase();
  const payment = await prisma.payment.findUnique({ where: { orderCode } });
  if (!payment) return NextResponse.json({ error: 'Order not found' }, { status: 404 });
  if (payment.status === 'PAID') return NextResponse.json({ success: true, message: 'Already paid' });
  if (code === '00' || String(data.desc || '').toUpperCase().includes('THANH CONG')) {
    await prisma.$transaction([
      prisma.payment.update({ where: { id: payment.id }, data: { status: 'PAID', rawPayload: JSON.stringify(payload) } }),
      prisma.user.update({ where: { id: payment.userId }, data: { balance: { increment: payment.coins } } })
    ]);
  } else {
    await prisma.payment.update({ where: { id: payment.id }, data: { status: 'FAILED', rawPayload: JSON.stringify(payload) } });
  }
  return NextResponse.json({ success: true });
}
