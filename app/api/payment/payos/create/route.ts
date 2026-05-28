import { NextResponse } from 'next/server';
import { requireUser } from '@/lib/auth';
import { prisma } from '@/lib/db';
import { createPayosLink } from '@/lib/payos';

export async function POST(req: Request) {
  const user = await requireUser();
  if (!user) return NextResponse.redirect(new URL('/login', req.url));
  const form = await req.formData();
  const amount = Number(form.get('amount'));
  const coins = Number(form.get('coins'));
  if (!Number.isFinite(amount) || amount < 10000 || !Number.isFinite(coins) || coins <= 0) return NextResponse.json({ error: 'Gói nạp không hợp lệ' }, { status: 400 });
  const orderCodeNumber = Number(`${Date.now()}${user.id}`.slice(-15));
  const orderCode = BigInt(orderCodeNumber);
  const payment = await prisma.payment.create({ data: { userId: user.id, orderCode, amount, coins, description: `MUANGEL ${user.id}` } });
  try {
    const result = await createPayosLink({
      orderCode: orderCodeNumber,
      amount,
      description: `MUANGEL ${user.id}`,
      returnUrl: process.env.PAYOS_RETURN_URL || `${process.env.NEXT_PUBLIC_SITE_URL}/account/wallet?success=1`,
      cancelUrl: process.env.PAYOS_CANCEL_URL || `${process.env.NEXT_PUBLIC_SITE_URL}/account/wallet?cancel=1`
    });
    const checkoutUrl = result?.data?.checkoutUrl;
    await prisma.payment.update({ where: { id: payment.id }, data: { payosUrl: checkoutUrl || null, rawPayload: JSON.stringify(result) } });
    if (checkoutUrl) return NextResponse.redirect(checkoutUrl);
    return NextResponse.json(result);
  } catch (e: any) {
    await prisma.payment.update({ where: { id: payment.id }, data: { status: 'FAILED', rawPayload: e?.message || 'PayOS error' } });
    return NextResponse.json({ error: 'Không tạo được thanh toán PayOS. Kiểm tra ENV PayOS.' }, { status: 500 });
  }
}
