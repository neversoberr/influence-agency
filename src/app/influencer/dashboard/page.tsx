import type { Metadata } from 'next';
import { prisma, safeQuery } from '@/lib/db';
import { getSessionUser } from '@/lib/auth';
import { Badge, statusVariant } from '@/components/ui/badge';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { DashboardShell, DemoBanner, StatCards } from '@/components/dashboard/shell';
import { demoDeliverables, demoPayouts } from '@/lib/demo';
import { formatDate, formatMoney } from '@/lib/utils';
import { platformLabels } from '@/lib/constants';

export const dynamic = 'force-dynamic';
export const metadata: Metadata = { title: 'Creator dashboard', robots: { index: false, follow: false } };

const nav = [
  { href: '/influencer/dashboard', label: 'Overview' },
  { href: '/influencer/dashboard/deliverables', label: 'Deliverables' },
  { href: '/influencer/dashboard/payouts', label: 'Payouts' },
  { href: '/creators/apply', label: 'Profile & listing' },
];

export default async function InfluencerDashboardPage() {
  const user = await getSessionUser();
  const influencer = await safeQuery(async () => {
    if (!user) return null;
    return prisma.influencer.findUnique({
      where: { userId: user.id },
      include: {
        campaignDeliverables: {
          include: { campaign: { include: { brand: true } } },
          orderBy: { dueDate: 'asc' },
        },
        payouts: { orderBy: { createdAt: 'desc' } },
      },
    });
  }, null);

  const deliverables = influencer
    ? influencer.campaignDeliverables.map((d) => ({
        id: d.id,
        campaign: d.campaign.title,
        brand: d.campaign.brand.companyName,
        platform: platformLabels[d.platform] ?? d.platform,
        type: d.type,
        status: d.status,
        dueDate: d.dueDate?.toISOString() ?? null,
      }))
    : demoDeliverables.map((d) => ({
        id: d.id,
        campaign: d.campaign,
        brand: 'Sample Brand Co.',
        platform: d.platform,
        type: d.type,
        status: d.status,
        dueDate: d.dueDate,
      }));

  const payouts = influencer
    ? influencer.payouts.map((p) => ({
        id: p.id,
        amount: Number(p.amount),
        status: p.status,
        paidAt: p.paidAt?.toISOString() ?? null,
      }))
    : demoPayouts.map((p) => ({ id: p.id, amount: p.amount, status: p.status, paidAt: p.paidAt }));

  const earned = payouts.filter((p) => p.status === 'COMPLETED').reduce((s, p) => s + p.amount, 0);
  const pending = payouts.filter((p) => p.status === 'PENDING').reduce((s, p) => s + p.amount, 0);
  const toSubmit = deliverables.filter((d) => d.status === 'PENDING').length;

  return (
    <DashboardShell
      role="INFLUENCER"
      email={user?.email ?? 'creator@example.com'}
      nav={nav}
      active="/influencer/dashboard"
      title={`Hi${influencer ? `, ${influencer.stageName}` : ''}`}
      subtitle="Your briefs, deliverables and payouts. Commission is charged to the brand, never to you."
    >
      {!influencer && <DemoBanner />}

      <StatCards
        stats={[
          { label: 'Paid to you', value: formatMoney(earned), hint: 'Completed payouts' },
          { label: 'Pending', value: formatMoney(pending), hint: 'Awaiting approval or terms' },
          { label: 'To submit', value: String(toSubmit), hint: 'Live links needed' },
          { label: 'Live deliverables', value: String(deliverables.length) },
        ]}
      />

      <div className="mt-6 grid gap-6 lg:grid-cols-[1.6fr_1fr]">
        <section className="rounded-2xl border border-slate-200 bg-white">
          <div className="border-b border-slate-100 px-5 py-4">
            <h2 className="font-semibold text-slate-900">Deliverables</h2>
          </div>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Deliverable</TableHead>
                <TableHead>Platform</TableHead>
                <TableHead>Due</TableHead>
                <TableHead>Status</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {deliverables.map((d) => (
                <TableRow key={d.id}>
                  <TableCell>
                    <p className="font-medium text-slate-900">{d.type}</p>
                    <p className="text-xs text-slate-500">
                      {d.brand} · {d.campaign}
                    </p>
                  </TableCell>
                  <TableCell className="text-slate-600">{d.platform}</TableCell>
                  <TableCell className="text-sm text-slate-600">{formatDate(d.dueDate)}</TableCell>
                  <TableCell>
                    <Badge variant={statusVariant(d.status)}>{d.status.replace('_', ' ')}</Badge>
                  </TableCell>
                </TableRow>
              ))}
              {deliverables.length === 0 && (
                <TableRow>
                  <TableCell colSpan={4} className="py-8 text-center text-slate-500">
                    No deliverables assigned yet.
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </section>

        <section className="rounded-2xl border border-slate-200 bg-white">
          <div className="border-b border-slate-100 px-5 py-4">
            <h2 className="font-semibold text-slate-900">Payouts</h2>
          </div>
          <ul className="divide-y divide-slate-100">
            {payouts.map((p) => (
              <li key={p.id} className="flex items-center justify-between px-5 py-3.5">
                <div>
                  <p className="font-medium text-slate-900">{formatMoney(p.amount)}</p>
                  <p className="text-xs text-slate-500">
                    {p.paidAt ? `Paid ${formatDate(p.paidAt)}` : 'Awaiting payment'}
                  </p>
                </div>
                <Badge variant={statusVariant(p.status)}>{p.status}</Badge>
              </li>
            ))}
            {payouts.length === 0 && <li className="px-5 py-8 text-center text-sm text-slate-500">No payouts yet.</li>}
          </ul>
        </section>
      </div>

      <section className="mt-6 rounded-2xl border border-slate-200 bg-white p-5">
        <h2 className="font-semibold text-slate-900">Keep your listing current</h2>
        <p className="mt-1.5 text-sm text-slate-600">
          Accurate audience numbers and a current rate range are what get you matched to briefs.
          Update your profile or reapply if your niche has changed.
        </p>
        <a
          href="/creators/apply"
          className="mt-4 inline-flex rounded-lg border border-slate-200 px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50"
        >
          Update profile details
        </a>
      </section>
    </DashboardShell>
  );
}
