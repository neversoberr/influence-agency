import { NextResponse } from 'next/server';
import { prisma } from '@/lib/db';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';
import { campaignSchema } from '@/lib/validations';

export async function GET() {
  const session = await getServerSession(authOptions);
  if (!session) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  const campaigns = await prisma.campaign.findMany({
    include: {
      brand: true,
      deliverables: {
        include: { influencer: true },
      },
    },
    orderBy: { createdAt: 'desc' },
  });

  return NextResponse.json(campaigns);
}

export async function POST(req: Request) {
  const session = await getServerSession(authOptions);
  if (!session || (session.user as any).role !== 'BRAND') {
    return NextResponse.json({ error: 'Forbidden' }, { status: 403 });
  }

  const body = await req.json();
  const validated = campaignSchema.safeParse(body);

  if (!validated.success) {
    return NextResponse.json({ error: validated.error.errors }, { status: 400 });
  }

  const brand = await prisma.brand.findUnique({
    where: { userId: (session.user as any).id },
  });

  if (!brand) {
    return NextResponse.json({ error: 'Brand profile not found' }, { status: 404 });
  }

  const campaign = await prisma.campaign.create({
    data: {
      brandId: brand.id,
      title: validated.data.title,
      description: validated.data.description,
      brief: validated.data.brief,
      status: validated.data.status,
      budget: validated.data.budget,
      currency: validated.data.currency,
      startDate: validated.data.startDate,
      endDate: validated.data.endDate,
      deliverablesDue: validated.data.deliverablesDue,
    },
    include: {
      brand: true,
      deliverables: true,
    },
  });

  return NextResponse.json(campaign, { status: 201 });
}