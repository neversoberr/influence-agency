import { NextResponse } from 'next/server';
import { prisma } from '@/lib/db';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';

export async function PATCH(
  req: Request,
  { params }: { params: { id: string } }
) {
  const session = await getServerSession(authOptions);
  if (!session) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  const body = await req.json();
  const { status, submissionUrl, submissionNote, feedback, approvedAt } = body;

  const deliverable = await prisma.campaignDeliverable.update({
    where: { id: params.id },
    data: {
      ...(status && { status }),
      ...(submissionUrl && { submissionUrl }),
      ...(submissionNote && { submissionNote }),
      ...(feedback && { feedback }),
      ...(approvedAt && { approvedAt: new Date(approvedAt) }),
    },
    include: {
      campaign: { include: { brand: true } },
      influencer: true,
    },
  });

  return NextResponse.json(deliverable);
}