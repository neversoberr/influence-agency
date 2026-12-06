import { NextResponse } from 'next/server';
import { prisma, hasDatabase } from '@/lib/db';
import { artistApplicationSchema } from '@/lib/validations';

/**
 * Artist applications. Creates a CREATOR account shell plus a pending public
 * profile, so the application can be reviewed in the admin workspace.
 * Demo mode acknowledges without persisting.
 */
export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ ok: false, error: 'Invalid JSON body.' }, { status: 400 });
  }

  const parsed = artistApplicationSchema.safeParse(body);
  if (!parsed.success) {
    const first = parsed.error.issues[0];
    return NextResponse.json(
      { ok: false, error: first ? `${first.path.join('.')}: ${first.message}` : 'Invalid application.' },
      { status: 422 }
    );
  }

  const data = parsed.data;

  if (process.env.LEADS_WEBHOOK_URL) {
    try {
      await fetch(process.env.LEADS_WEBHOOK_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ source: 'gatezero-application', ...data }),
      });
    } catch {
      // A webhook failure must not fail the application.
    }
  }

  if (!hasDatabase) {
    return NextResponse.json({ ok: true, persisted: false });
  }

  try {
    const existing = await prisma.user.findUnique({ where: { email: data.email } });

    if (existing) {
      await prisma.profile.upsert({
        where: { userId: existing.id },
        create: {
          userId: existing.id,
          headline: `${data.genre} — ${data.city}`,
          bio: data.bio,
          niche: data.genre,
          country: data.city,
          website: data.link,
          platforms: data.platforms,
          rateMin: data.feeMin ? Number(data.feeMin) : null,
          status: 'PENDING',
        },
        update: {
          bio: data.bio,
          niche: data.genre,
          website: data.link,
          platforms: data.platforms,
          status: 'PENDING',
        },
      });
    } else {
      await prisma.user.create({
        data: {
          email: data.email,
          name: data.name,
          role: 'INFLUENCER',
          profile: {
            create: {
              headline: `${data.genre} — ${data.city}`,
              bio: data.bio,
              niche: data.genre,
              country: data.city,
              website: data.link,
              platforms: data.platforms,
              rateMin: data.feeMin ? Number(data.feeMin) : null,
              status: 'PENDING',
            },
          },
        },
      });
    }

    return NextResponse.json({ ok: true, persisted: true });
  } catch {
    return NextResponse.json(
      { ok: false, error: 'Could not save the application. Email artists@gatezero.co.' },
      { status: 500 }
    );
  }
}
