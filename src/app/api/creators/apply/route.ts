import { NextResponse } from 'next/server';
import { applySchema } from '@/lib/validations';
import { hasDatabase, prisma } from '@/lib/db';
import bcrypt from 'bcryptjs';

const inbox = process.env.LEADS_WEBHOOK_URL;

export async function POST(req: Request) {
  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: 'Invalid JSON body' }, { status: 400 });
  }

  const parsed = applySchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: parsed.error.errors[0]?.message ?? 'Invalid application' }, { status: 400 });
  }

  const data = parsed.data;

  if (hasDatabase) {
    try {
      const password = await bcrypt.hash(crypto.randomUUID(), 10);
      const existing = await prisma.user.findUnique({ where: { email: data.email.toLowerCase() } });

      if (!existing) {
        await prisma.user.create({
          data: {
            email: data.email.toLowerCase(),
            name: data.name,
            role: 'INFLUENCER',
            password,
            profile: {
              create: {
                headline: data.headline,
                bio: data.bio,
                niche: data.niche,
                audienceSize: data.audienceSize,
                avgEngagement: data.avgEngagement,
                country: data.country,
                website: data.website,
                platforms: data.platforms,
                rateMin: data.rateMin,
                rateMax: data.rateMax,
                status: 'PENDING',
              },
            },
          },
        });
      }
    } catch (error) {
      console.error('[creators/apply] persist failed', (error as Error).message);
    }
  }

  if (inbox) {
    try {
      await fetch(inbox, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ type: 'creator-application', ...data, receivedAt: new Date().toISOString() }),
      });
    } catch (error) {
      console.error('[creators/apply] webhook failed', (error as Error).message);
    }
  }

  return NextResponse.json({ ok: true }, { status: 201 });
}
