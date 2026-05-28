import { NextResponse } from 'next/server';
import { requireAdmin } from '@/lib/auth';
import { prisma } from '@/lib/db';
export async function GET() { const admin = await requireAdmin(); if (!admin) return NextResponse.json({error:'Unauthorized'},{status:401}); const payments = await prisma.payment.findMany({ include:{user:true}, orderBy:{createdAt:'desc'} }); return NextResponse.json({payments}); }
