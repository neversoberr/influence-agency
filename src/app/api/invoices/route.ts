import { NextResponse } from 'next/server';
import { prisma } from '@/lib/db';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';
import { invoiceSchema } from '@/lib/validations';

export async function GET() {
  const session = await getServerSession(authOptions);
  if (!session) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  const invoices = await prisma.invoice.findMany({
    include: {
      brand: true,
      campaign: true,
      lineItems: true,
      payments: true,
    },
    orderBy: { createdAt: 'desc' },
  });

  return NextResponse.json(invoices);
}

export async function POST(req: Request) {
  const session = await getServerSession(authOptions);
  if (!session || (session.user as any).role !== 'BRAND') {
    return NextResponse.json({ error: 'Forbidden' }, { status: 403 });
  }

  const body = await req.json();
  const validated = invoiceSchema.safeParse(body);

  if (!validated.success) {
    return NextResponse.json({ error: validated.error.errors }, { status: 400 });
  }

  const brand = await prisma.brand.findUnique({
    where: { userId: (session.user as any).id },
  });

  if (!brand) {
    return NextResponse.json({ error: 'Brand profile not found' }, { status: 404 });
  }

  const invoiceNumber = `INV-${Date.now().toString().slice(-6)}`;

  const invoice = await prisma.invoice.create({
    data: {
      brandId: brand.id,
      campaignId: validated.data.campaignId,
      invoiceNumber,
      status: validated.data.status,
      subtotal: validated.data.subtotal,
      tax: validated.data.tax,
      total: validated.data.total,
      currency: validated.data.currency,
      dueDate: validated.data.dueDate,
      lineItems: {
        create: [
          {
            description: 'Influencer campaign services',
            quantity: 1,
            unitPrice: validated.data.subtotal,
            amount: validated.data.subtotal,
          },
        ],
      },
    },
    include: {
      lineItems: true,
    },
  });

  return NextResponse.json(invoice, { status: 201 });
}