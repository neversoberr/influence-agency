import { NextResponse } from 'next/server';
import bcrypt from 'bcryptjs';
import { prisma } from '@/lib/db';
import { registerSchema } from '@/lib/validations';

export async function POST(req: Request) {
  if (!process.env.DATABASE_URL) {
    return NextResponse.json(
      { ok: false, error: 'Registration needs a database. Set DATABASE_URL and run `npm run db:push`.' },
      { status: 503 }
    );
  }

  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ ok: false, error: 'Invalid JSON body' }, { status: 400 });
  }

  const parsed = registerSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ ok: false, error: parsed.error.errors[0]?.message ?? 'Invalid details' }, { status: 400 });
  }

  const { name, email, password, role, companyName } = parsed.data;
  const normalised = email.toLowerCase();

  const existing = await prisma.user.findUnique({ where: { email: normalised } });
  if (existing) {
    return NextResponse.json({ ok: false, error: 'An account with that email already exists.' }, { status: 409 });
  }

  const hashed = await bcrypt.hash(password, 10);

  const user = await prisma.user.create({
    data: {
      email: normalised,
      name,
      password: hashed,
      role,
      ...(role === 'BRAND'
        ? { brand: { create: { companyName: companyName?.trim() || name } } }
        : {
            influencer: {
              create: {
                stageName: name,
                realName: name,
                email: normalised,
                categories: [],
                availability: true,
              },
            },
            profile: {
              create: { status: 'PENDING', platforms: [] },
            },
          }),
    },
    select: { id: true, email: true, role: true },
  });

  return NextResponse.json({ ok: true, user }, { status: 201 });
}
