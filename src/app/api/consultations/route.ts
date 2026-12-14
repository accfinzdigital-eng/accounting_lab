import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

export async function POST(req: Request) {
  const data = await req.json();
  const created = await prisma.consultationRequest.create({ data });
  return NextResponse.json(created, { status: 201 });
}
