import type { Metadata } from 'next';
import { prisma, safeQuery } from '@/lib/db';
import { getSessionUser } from '@/lib/auth';
import { Badge, statusVariant } from '@/components/ui/badge';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { DashboardShell, DemoBanner, StatCards } from '@/components/dashboard/shell';
import { demoInvoices } from '@/lib/demo';
import { formatDate, formatMoney } from '@/lib/utils';
import { commission } from '@/lib/site';

export const dynamic = 'force-dynamic';
export const metadata: Metadata = { title: 'Invoices', robots: { index: false, follow: false } };

const nav = [
  { href: '/brands/dashboard', label: 'Overview' },
  { href: '/brands/dashboard/campaigns', label: 'Campaigns' },
  { href: '/brands/dashboard/deliverables', label: 'Deliverables' },
  { href: '/brands/dashboard/invoices', label: 'Invoices' },
  { href: '/influencers', label: 'Browse roster' },
];

export default async function BrandInvoicesPage() {
  const user = await getSessionUser();
  const invoices = await safeQuery(async () => {
    if (!user) return null;
    const brand = await prisma.brand.findUnique({ where: { userId: user.id } });
    if (!brand) return null;
    return prisma.invoice.findMany({
      where: { brandId: brand.id },
      include: { lineItems: true },
      orderBy: { createdAt: 'desc' },
    });
  }, null);

  const rows = invoices
    ? invoices.map((i) => ({
        id: i.id,
        number: i.invoiceNumber,
        status: i.status,
        total: Number(i.total),
        creatorFees: Number(i.subtotal),
        commission: Number(i.total) - Number(i.subtotal) - Number(i.tax),
        dueDate: i.dueDate?.toISOString() ?? null,
      }))
    : demoInvoices.map((i) => ({
        id: i.id,
        number: i.number,
        status: i.status,
        total: i.total,
        creatorFees: i.creatorFees,
        commission: i.commission,
        dueDate: i.dueDate,
      }));

  const paid = rows.filter((r) => r.status === 'PAID').reduce((s, r) => s + r.total, 0);
  const due = rows.filter((r) => r.status === 'SENT' || r.status === 'OVERDUE').reduce((s, r) => s + r.total, 0);

  return (
    <DashboardShell
      role="BRAND"
      email={user?.email ?? 'demo@brand.example'}
      nav={nav}
      active="/brands/dashboard/invoices"
      title="Invoices"
      subtitle="One invoice per campaign or per month, with creator fees and commission itemised separately."
    >
      {!invoices && <DemoBanner />}
      <StatCards
        stats={[
          { label: 'Paid to date', value: formatMoney(paid) },
          { label: 'Due now', value: formatMoney(due) },
          { label: 'Invoices', value: String(rows.length) },
          { label: 'Commission rate', value: `${Math.round(commission.agency * 100)}%`, hint: 'Charged to the brand' },
        ]}
      />
      <div className="mt-6 rounded-2xl border border-slate-200 bg-white">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Invoice</TableHead>
              <TableHead>Creator fees</TableHead>
              <TableHead>Commission</TableHead>
              <TableHead>Total</TableHead>
              <TableHead>Due</TableHead>
              <TableHead>Status</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {rows.map((row) => (
              <TableRow key={row.id}>
                <TableCell className="font-medium text-slate-900">{row.number}</TableCell>
                <TableCell>{formatMoney(row.creatorFees)}</TableCell>
                <TableCell>{formatMoney(row.commission)}</TableCell>
                <TableCell className="font-semibold">{formatMoney(row.total)}</TableCell>
                <TableCell className="text-sm text-slate-600">{formatDate(row.dueDate)}</TableCell>
                <TableCell>
                  <Badge variant={statusVariant(row.status)}>{row.status}</Badge>
                </TableCell>
              </TableRow>
            ))}
            {rows.length === 0 && (
              <TableRow>
                <TableCell colSpan={6} className="py-10 text-center text-slate-500">
                  No invoices yet.
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </div>
      <p className="mt-4 text-sm text-slate-500">
        Card and bank transfer accepted. Standard terms are {commission.paymentTerms} days. VAT is
        added where applicable.
      </p>
    </DashboardShell>
  );
}
