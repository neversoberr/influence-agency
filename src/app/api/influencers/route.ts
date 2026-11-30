import { NextResponse } from 'next/server';
import { prisma } from '@/lib/db';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';

export async function GET() {
  const session = await getServerSession(authOptions);
  if (!session) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  const influencers = await prisma.influencer.findMany({
    where: { availability: true },
    include: {
      platforms: {
        orderBy: { isPrimary: 'desc' },
      },
    },
    orderBy: { totalFollowers: 'desc' },
  });

  return NextResponse.json(influencers);
}

export async function POST(req: Request) {
  const session = await getServerSession(authOptions);
  if (!session || (session.user as any).role !== 'INFLUENCER') {
    return NextResponse.json({ error: 'Forbidden' }, { status: 403 });
  }

  const body = await req.json();
  const influencer = await prisma.influencer.create({
    data: {
      userId: (session.user as any).id,
      stageName: body.stageName,
      bio: body.bio,
      location: body.location,
      headline: body.headline,
      categories: body.categories,
      minRate: body.minRate,
      maxRate: body.maxRate,
      totalFollowers: body.totalFollowers || 0,
    },
  });

  return NextResponse.json(influencer, { status: 201 });
}