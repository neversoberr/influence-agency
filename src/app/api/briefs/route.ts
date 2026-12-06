import { NextResponse } from 'next/server';
import { briefSchema } from '@/lib/validations';
import { hasDatabase, prisma } from '@/lib/db';

const inbox = process.env.LEADS_WEBHOOK_URL;

export async function POST(req: Request) {
  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: 'Invalid JSON body' }, { status: 400 });
  }

  const parsed = briefSchema.safeParse(body);
  if (!parsed.success) {
    const first = parsed.error.errors[0];
    return NextResponse.json({ error: first?.message ?? 'Invalid brief' }, { status: 400 });
  }

  const data = parsed.data;

  // Persist when a database is configured.
  if (hasDatabase) {
    try {
      await prisma.brief.create({
        data: {
          name: data.name,
          email: data.email,
          company: data.company,
          budgetMin: data.budgetMin,
          budgetMax: data.budgetMax ?? null,
          platforms: data.platforms,
          goals: data.goals,
          brief: data.brief,
        },
      });
    } catch (error) {
      console.error('[briefs] failed to persist brief', (error as Error).message);
    }
  }

  // Forward to the ops inbox / CRM when configured.
  if (inbox) {
    try {
      await fetch(inbox, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ type: 'brief', ...data, receivedAt: new Date().toISOString() }),
      });
    } catch (error) {
      console.error('[briefs] webhook delivery failed', (error as Error).message);
    }
  } else if (!hasDatabase) {
    console.info('[briefs] no DATABASE_URL or LEADS_WEBHOOK_URL set — brief logged only:', data.email);
  }

  return NextResponse.json({ ok: true }, { status: 201 });
}
