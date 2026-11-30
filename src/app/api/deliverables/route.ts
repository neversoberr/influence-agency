import { NextResponse } from 'next/server';
import { prisma } from '@/lib/db';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';
import { deliverableSchema } from '@/lib/validations';

export async function GET() {
  const session = await getServerSession(authOptions);
  if (!session) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  const deliverables = await prisma.campaignDeliverable.findMany({
    include: {
      campaign: { include: { brand: true } },
      influencer: true,
    },
    orderBy: { createdAt: 'desc' },
  });

  return NextResponse.json(deliverables);
}

export async function POST(req: Request) {
  const session = await getServerSession(authOptions);
  if (!session) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  const body = await req.json();
  const validated = deliverableSchema.safeParse(body);

  if (!validated.success) {
    return NextResponse.json({ error: validated.error.errors }, { status: 400 });
  }

  const deliverable = await prisma.campaignDeliverable.create({
    data: {
      campaignId: validated.data.campaignId,
      influencerId: validated.data.influencerId,
      platform: validated.data.platform,
      type: validated.data.type,
      description: validated.data.description,
      dueDate: validated.data.dueDate,
    },
    include: {
      campaign: true,
      influencer: true,
    },
  });

  return NextResponse.json(deliverable, { status: 201 });
}