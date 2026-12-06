import { NextResponse } from 'next/server';
import { prisma } from '@/lib/db';
import { getSessionUser } from '@/lib/auth';
import { invoiceSchema } from '@/lib/validations';
import { AGENCY_COMMISSION_RATE } from '@/lib/constants';

export async function GET() {
  const user = await getSessionUser();
  if (!user) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

  if (user.role === 'BRAND') {
    const brand = await prisma.brand.findUnique({ where: { userId: user.id } });
    if (!brand) return NextResponse.json({ error: 'No brand profile' }, { status: 404 });
    const invoices = await prisma.invoice.findMany({
      where: { brandId: brand.id },
      include: { campaign: true, lineItems: true, payments: true },
      orderBy: { createdAt: 'desc' },
    });
    return NextResponse.json(invoices);
  }

  if (user.role !== 'ADMIN') return NextResponse.json({ error: 'Forbidden' }, { status: 403 });

  const invoices = await prisma.invoice.findMany({
    include: { brand: true, campaign: true, lineItems: true, payments: true },
    orderBy: { createdAt: 'desc' },
  });
  return NextResponse.json(invoices);
}

export async function POST(req: Request) {
  const user = await getSessionUser();
  if (!user || (user.role !== 'BRAND' && user.role !== 'ADMIN')) {
    return NextResponse.json({ error: 'Forbidden' }, { status: 403 });
  }

  const body = await req.json().catch(() => null);
  const parsed = invoiceSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: parsed.error.errors[0]?.message ?? 'Invalid invoice' }, { status: 400 });
  }

  const brand =
    user.role === 'BRAND'
      ? await prisma.brand.findUnique({ where: { userId: user.id } })
      : await prisma.brand.findFirst();
  if (!brand) return NextResponse.json({ error: 'Brand profile not found' }, { status: 404 });

  const d = parsed.data;
  const commissionAmount = Math.round(d.subtotal * AGENCY_COMMISSION_RATE * 100) / 100;
  const total = d.subtotal + commissionAmount + d.tax;

  const invoice = await prisma.invoice.create({
    data: {
      brandId: brand.id,
      campaignId: d.campaignId,
      invoiceNumber: `INV-${Date.now().toString().slice(-6)}`,
      status: d.status,
      subtotal: d.subtotal,
      tax: d.tax,
      total,
      currency: d.currency,
      dueDate: d.dueDate,
      lineItems: {
        create: [
          { description: 'Creator fees', quantity: 1, unitPrice: d.subtotal, amount: d.subtotal },
          {
            description: `Agency commission (${AGENCY_COMMISSION_RATE * 100}%)`,
            quantity: 1,
            unitPrice: commissionAmount,
            amount: commissionAmount,
          },
        ],
      },
    },
    include: { lineItems: true },
  });

  return NextResponse.json(invoice, { status: 201 });
}
