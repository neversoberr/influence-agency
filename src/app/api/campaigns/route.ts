import { NextResponse } from 'next/server';
import { prisma } from '@/lib/db';
import { getSessionUser } from '@/lib/auth';
import { campaignSchema } from '@/lib/validations';

export async function GET() {
  const user = await getSessionUser();
  if (!user) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

  if (user.role === 'ADMIN') {
    const campaigns = await prisma.campaign.findMany({
      include: { brand: true, deliverables: true },
      orderBy: { createdAt: 'desc' },
    });
    return NextResponse.json(campaigns);
  }

  if (user.role === 'BRAND') {
    const brand = await prisma.brand.findUnique({ where: { userId: user.id } });
    if (!brand) return NextResponse.json({ error: 'No brand profile' }, { status: 404 });
    const campaigns = await prisma.campaign.findMany({
      where: { brandId: brand.id },
      include: { deliverables: { include: { influencer: true } } },
      orderBy: { createdAt: 'desc' },
    });
    return NextResponse.json(campaigns);
  }

  return NextResponse.json({ error: 'Forbidden' }, { status: 403 });
}

export async function POST(req: Request) {
  const user = await getSessionUser();
  if (!user || (user.role !== 'BRAND' && user.role !== 'ADMIN')) {
    return NextResponse.json({ error: 'Forbidden' }, { status: 403 });
  }

  const body = await req.json().catch(() => null);
  const validated = campaignSchema.safeParse(body);
  if (!validated.success) {
    return NextResponse.json({ error: validated.error.errors[0]?.message ?? 'Invalid campaign' }, { status: 400 });
  }

  const brand =
    user.role === 'BRAND'
      ? await prisma.brand.findUnique({ where: { userId: user.id } })
      : await prisma.brand.findFirst();

  if (!brand) return NextResponse.json({ error: 'Brand profile not found' }, { status: 404 });

  const d = validated.data;
  const campaign = await prisma.campaign.create({
    data: {
      brandId: brand.id,
      title: d.title,
      description: d.description,
      brief: d.brief,
      status: d.status,
      budget: d.budget,
      currency: d.currency,
      startDate: d.startDate,
      endDate: d.endDate,
      deliverablesDue: d.deliverablesDue,
    },
    include: { brand: true, deliverables: true },
  });

  return NextResponse.json(campaign, { status: 201 });
}
