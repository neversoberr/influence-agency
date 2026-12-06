import type { Metadata } from 'next';
import { prisma, safeQuery } from '@/lib/db';
import { getSessionUser } from '@/lib/auth';
import { Badge, statusVariant } from '@/components/ui/badge';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { DashboardShell, DemoBanner, StatCards } from '@/components/dashboard/shell';
import { demoPayouts } from '@/lib/demo';
import { formatDate, formatMoney } from '@/lib/utils';
import { PAYMENT_TERMS_DAYS } from '@/lib/constants';

export const dynamic = 'force-dynamic';
export const metadata: Metadata = { title: 'Payouts', robots: { index: false, follow: false } };

const nav = [
  { href: '/influencer/dashboard', label: 'Overview' },
  { href: '/influencer/dashboard/deliverables', label: 'Deliverables' },
  { href: '/influencer/dashboard/payouts', label: 'Payouts' },
  { href: '/creators/apply', label: 'Profile & listing' },
];

export default async function CreatorPayoutsPage() {
  const user = await getSessionUser();
  const payouts = await safeQuery(async () => {
    if (!user) return null;
    const influencer = await prisma.influencer.findUnique({ where: { userId: user.id } });
    if (!influencer) return null;
    return prisma.payout.findMany({ where: { influencerId: influencer.id }, orderBy: { createdAt: 'desc' } });
  }, null);

  const rows = payouts
    ? payouts.map((p) => ({ id: p.id, amount: Number(p.amount), status: p.status, paidAt: p.paidAt?.toISOString() ?? null, createdAt: p.createdAt.toISOString() }))
    : demoPayouts.map((p) => ({ id: p.id, amount: p.amount, status: p.status, paidAt: p.paidAt, createdAt: p.paidAt ?? new Date().toISOString() }));

  const paid = rows.filter((r) => r.status === 'COMPLETED').reduce((s, r) => s + r.amount, 0);
  const pending = rows.filter((r) => r.status === 'PENDING').reduce((s, r) => s + r.amount, 0);

  return (
    <DashboardShell
      role="INFLUENCER"
      email={user?.email ?? 'creator@example.com'}
      nav={nav}
      active="/influencer/dashboard/payouts"
      title="Payouts"
      subtitle={`Approved work is paid within ${PAYMENT_TERMS_DAYS} days. Commission is charged to the brand.`}
    >
      {!payouts && <DemoBanner />}
      <StatCards
        stats={[
          { label: 'Paid to you', value: formatMoney(paid) },
          { label: 'Pending', value: formatMoney(pending) },
          { label: 'Payouts', value: String(rows.length) },
          { label: 'Payment terms', value: `${PAYMENT_TERMS_DAYS} days` },
        ]}
      />
      <div className="mt-6 rounded-2xl border border-slate-200 bg-white">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Amount</TableHead>
              <TableHead>Raised</TableHead>
              <TableHead>Paid</TableHead>
              <TableHead>Status</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {rows.map((row) => (
              <TableRow key={row.id}>
                <TableCell className="font-medium text-slate-900">{formatMoney(row.amount)}</TableCell>
                <TableCell className="text-sm text-slate-600">{formatDate(row.createdAt)}</TableCell>
                <TableCell className="text-sm text-slate-600">{formatDate(row.paidAt)}</TableCell>
                <TableCell>
                  <Badge variant={statusVariant(row.status)}>{row.status}</Badge>
                </TableCell>
              </TableRow>
            ))}
            {rows.length === 0 && (
              <TableRow>
                <TableCell colSpan={4} className="py-10 text-center text-slate-500">
                  No payouts yet. They appear after your first deliverable is approved.
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </div>
    </DashboardShell>
  );
}
