import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

export async function GET() {
  const enquiries = await prisma.enquiry.findMany({ orderBy: { createdAt: 'desc' } });
  return NextResponse.json(enquiries);
}

export async function POST(req: Request) {
  const data = await req.json();
  const created = await prisma.enquiry.create({ data });
  return NextResponse.json(created, { status: 201 });
}
