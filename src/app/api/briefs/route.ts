import { NextResponse } from 'next/server';
import { prisma, hasDatabase } from '@/lib/db';
import { campaignBriefSchema } from '@/lib/validations';

/** Parses a budget label such as "£2,000 – £5,000" into min/max integers. */
function parseBudget(label: string): { min: number | null; max: number | null } {
  const numbers = (label.match(/\d[\d,]*/g) ?? []).map((n) => Number(n.replace(/,/g, '')));
  if (numbers.length === 0) return { min: null, max: null };
  if (numbers.length === 1) return { min: numbers[0], max: null };
  return { min: numbers[0], max: numbers[1] };
}

/**
 * Campaign briefs. In demo mode (no DATABASE_URL) the brief is validated and
 * acknowledged without persisting, so the flow is explorable in preview.
 */
export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ ok: false, error: 'Invalid JSON body.' }, { status: 400 });
  }

  const parsed = campaignBriefSchema.safeParse(body);
  if (!parsed.success) {
    const first = parsed.error.issues[0];
    return NextResponse.json(
      { ok: false, error: first ? `${first.path.join('.')}: ${first.message}` : 'Invalid brief.' },
      { status: 422 }
    );
  }

  const data = parsed.data;
  const budget = parseBudget(data.budget);

  if (process.env.LEADS_WEBHOOK_URL) {
    try {
      await fetch(process.env.LEADS_WEBHOOK_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ source: 'gatezero-brief', ...data }),
      });
    } catch {
      // Never fail the user's submission because a webhook is down.
    }
  }

  if (!hasDatabase) {
    return NextResponse.json({ ok: true, persisted: false });
  }

  try {
    await prisma.brief.create({
      data: {
        name: data.name,
        email: data.email,
        company: data.company || null,
        budgetMin: budget.min,
        budgetMax: budget.max,
        platforms: [],
        goals: [data.objective && `objective:${data.objective}`, data.niche && `niche:${data.niche}`]
          .filter(Boolean)
          .join(' '),
        brief: data.message,
        notes: JSON.stringify({ creator: data.creator || null, website: data.website || null, budgetLabel: data.budget }),
        status: 'NEW',
      },
    });
    return NextResponse.json({ ok: true, persisted: true });
  } catch {
    return NextResponse.json(
      { ok: false, error: 'Could not save the brief. Email campaigns@gatezero.co.' },
      { status: 500 }
    );
  }
}
