import { NextResponse } from 'next/server';
import { prisma } from '@/lib/db';
import { getSessionUser } from '@/lib/auth';
import { deliverableSchema } from '@/lib/validations';

export async function GET() {
  const user = await getSessionUser();
  if (!user) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

  if (user.role === 'INFLUENCER') {
    const influencer = await prisma.influencer.findUnique({ where: { userId: user.id } });
    if (!influencer) return NextResponse.json({ error: 'No creator profile' }, { status: 404 });
    const items = await prisma.campaignDeliverable.findMany({
      where: { influencerId: influencer.id },
      include: { campaign: { include: { brand: true } } },
      orderBy: { dueDate: 'asc' },
    });
    return NextResponse.json(items);
  }

  if (user.role === 'BRAND') {
    const brand = await prisma.brand.findUnique({ where: { userId: user.id } });
    if (!brand) return NextResponse.json({ error: 'No brand profile' }, { status: 404 });
    const items = await prisma.campaignDeliverable.findMany({
      where: { campaign: { brandId: brand.id } },
      include: { campaign: true, influencer: true },
      orderBy: { dueDate: 'asc' },
    });
    return NextResponse.json(items);
  }

  const items = await prisma.campaignDeliverable.findMany({
    include: { campaign: { include: { brand: true } }, influencer: true },
    orderBy: { createdAt: 'desc' },
  });
  return NextResponse.json(items);
}

export async function POST(req: Request) {
  const user = await getSessionUser();
  if (!user || (user.role !== 'BRAND' && user.role !== 'ADMIN')) {
    return NextResponse.json({ error: 'Forbidden' }, { status: 403 });
  }

  const body = await req.json().catch(() => null);
  const parsed = deliverableSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: parsed.error.errors[0]?.message ?? 'Invalid deliverable' }, { status: 400 });
  }

  const d = parsed.data;
  const deliverable = await prisma.campaignDeliverable.create({
    data: {
      campaignId: d.campaignId,
      influencerId: d.influencerId,
      platform: d.platform,
      type: d.type,
      description: d.description,
      dueDate: d.dueDate,
    },
  });

  return NextResponse.json(deliverable, { status: 201 });
}
