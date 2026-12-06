import { NextResponse } from 'next/server';
import { prisma } from '@/lib/db';
import { getSessionUser } from '@/lib/auth';
import { deliverableUpdateSchema } from '@/lib/validations';

export async function PATCH(req: Request, { params }: { params: { id: string } }) {
  const user = await getSessionUser();
  if (!user) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

  const body = await req.json().catch(() => null);
  const parsed = deliverableUpdateSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: parsed.error.errors[0]?.message ?? 'Invalid update' }, { status: 400 });
  }

  const existing = await prisma.campaignDeliverable.findUnique({
    where: { id: params.id },
    include: { influencer: true, campaign: { include: { brand: true } } },
  });
  if (!existing) return NextResponse.json({ error: 'Not found' }, { status: 404 });

  // Creators may submit their own work; brands and admins may approve or request revisions.
  if (user.role === 'INFLUENCER' && existing.influencer.userId !== user.id) {
    return NextResponse.json({ error: 'Forbidden' }, { status: 403 });
  }
  if (user.role === 'BRAND' && existing.campaign.brand.userId !== user.id) {
    return NextResponse.json({ error: 'Forbidden' }, { status: 403 });
  }

  const d = parsed.data;
  const deliverable = await prisma.campaignDeliverable.update({
    where: { id: params.id },
    data: {
      ...(d.status ? { status: d.status } : {}),
      ...(d.submissionUrl !== undefined ? { submissionUrl: d.submissionUrl } : {}),
      ...(d.submissionNote !== undefined ? { submissionNote: d.submissionNote } : {}),
      ...(d.feedback !== undefined ? { feedback: d.feedback } : {}),
      ...(d.approvedAt !== undefined ? { approvedAt: d.approvedAt } : {}),
    },
    include: { campaign: { include: { brand: true } }, influencer: true },
  });

  return NextResponse.json(deliverable);
}
