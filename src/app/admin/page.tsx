import type { Metadata } from 'next';
import Link from 'next/link';
import { prisma, safeQuery } from '@/lib/db';
import { getSessionUser } from '@/lib/auth';
import { Badge, statusVariant } from '@/components/ui/badge';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { DashboardShell, DemoBanner, StatCards } from '@/components/dashboard/shell';
import { demoApplications, demoBriefs, demoCampaigns, demoInvoices } from '@/lib/demo';
import { formatDate, formatMoney } from '@/lib/utils';

export const dynamic = 'force-dynamic';
export const metadata: Metadata = { title: 'Agency admin', robots: { index: false, follow: false } };

const nav = [
  { href: '/admin', label: 'Overview' },
  { href: '/admin#briefs', label: 'Briefs' },
  { href: '/admin#applications', label: 'Applications' },
  { href: '/admin#finance', label: 'Finance' },
];

export default async function AdminPage() {
  const user = await getSessionUser();

  const stats = await safeQuery(async () => {
    const [users, creators, brands, campaigns, invoices, payouts, briefs] = await Promise.all([
      prisma.user.count(),
      prisma.influencer.count(),
      prisma.brand.count(),
      prisma.campaign.count(),
      prisma.invoice.aggregate({ _sum: { total: true } }),
      prisma.payout.aggregate({ _sum: { amount: true } }),
      prisma.brief.count(),
    ]);
    const openBriefs = await prisma.brief.count({ where: { status: 'NEW' } });
    return {
      users,
      creators,
      brands,
      campaigns,
      revenue: Number(invoices._sum.total ?? 0),
      payouts: Number(payouts._sum.amount ?? 0),
      briefs,
      openBriefs,
    };
  }, null);

  const briefs = await safeQuery(async () => {
    const rows = await prisma.brief.findMany({ orderBy: { createdAt: 'desc' }, take: 10 });
    return rows.map((b) => ({
      id: b.id,
      name: b.name,
      email: b.email,
      company: b.company ?? '—',
      budget: b.budgetMin ?? 0,
      platforms: b.platforms,
      status: b.status,
      createdAt: b.createdAt.toISOString(),
    }));
  }, null);

  return (
    <DashboardShell
      role="ADMIN"
      email={user?.email ?? 'admin@influenceagency.com'}
      nav={nav}
      active="/admin"
      title="Agency operations"
      subtitle="Pipeline, roster and finance across every brand and creator."
    >
      {!stats && <DemoBanner />}

      <StatCards
        stats={
          stats
            ? [
                { label: 'Open briefs', value: String(stats.openBriefs), hint: `${stats.briefs} total` },
                { label: 'Revenue invoiced', value: formatMoney(stats.revenue) },
                { label: 'Creator payouts', value: formatMoney(stats.payouts) },
                { label: 'Roster', value: String(stats.creators), hint: `${stats.brands} brands` },
              ]
            : [
                { label: 'Open briefs', value: '1', hint: '4 total' },
                { label: 'Revenue invoiced', value: formatMoney(39_196) },
                { label: 'Creator payouts', value: formatMoney(6_400) },
                { label: 'Roster', value: '12', hint: '6 brands' },
              ]
        }
      />

      <section id="briefs" className="mt-6 rounded-2xl border border-slate-200 bg-white">
        <div className="flex items-center justify-between border-b border-slate-100 px-5 py-4">
          <h2 className="font-semibold text-slate-900">Inbound briefs</h2>
          <Link href="/brief" className="text-sm font-medium text-sky-700 hover:underline">
            Open brief form
          </Link>
        </div>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Contact</TableHead>
              <TableHead>Company</TableHead>
              <TableHead>Budget</TableHead>
              <TableHead>Platforms</TableHead>
              <TableHead>Received</TableHead>
              <TableHead>Status</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {(briefs ?? demoBriefs).map((b) => (
              <TableRow key={b.id}>
                <TableCell>
                  <p className="font-medium text-slate-900">{b.name}</p>
                  <p className="text-xs text-slate-500">{b.email}</p>
                </TableCell>
                <TableCell className="text-slate-700">{b.company}</TableCell>
                <TableCell>{formatMoney(b.budget)}</TableCell>
                <TableCell className="text-xs text-slate-600">{b.platforms.join(', ')}</TableCell>
                <TableCell className="text-sm text-slate-600">{formatDate(b.createdAt)}</TableCell>
                <TableCell>
                  <Badge variant={statusVariant(b.status)}>{b.status}</Badge>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </section>

      <div className="mt-6 grid gap-6 lg:grid-cols-2">
        <section id="applications" className="rounded-2xl border border-slate-200 bg-white">
          <div className="border-b border-slate-100 px-5 py-4">
            <h2 className="font-semibold text-slate-900">Creator applications</h2>
          </div>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Creator</TableHead>
                <TableHead>Niche</TableHead>
                <TableHead>Audience</TableHead>
                <TableHead>Status</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {demoApplications.map((a) => (
                <TableRow key={a.id}>
                  <TableCell className="font-medium text-slate-900">{a.name}</TableCell>
                  <TableCell className="text-slate-600">{a.niche}</TableCell>
                  <TableCell className="text-slate-600">{(a.audience / 1000).toFixed(0)}K · {a.engagement}%</TableCell>
                  <TableCell>
                    <Badge variant={statusVariant(a.status)}>{a.status}</Badge>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </section>

        <section id="finance" className="rounded-2xl border border-slate-200 bg-white">
          <div className="border-b border-slate-100 px-5 py-4">
            <h2 className="font-semibold text-slate-900">Finance snapshot</h2>
          </div>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Invoice</TableHead>
                <TableHead>Campaign</TableHead>
                <TableHead>Total</TableHead>
                <TableHead>Status</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {demoInvoices.map((i) => (
                <TableRow key={i.id}>
                  <TableCell className="font-medium text-slate-900">{i.number}</TableCell>
                  <TableCell className="max-w-[180px] truncate text-slate-600">{i.campaign}</TableCell>
                  <TableCell>{formatMoney(i.total)}</TableCell>
                  <TableCell>
                    <Badge variant={statusVariant(i.status)}>{i.status}</Badge>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
          <div className="border-t border-slate-100 px-5 py-4 text-sm text-slate-600">
            {demoCampaigns.filter((c) => c.status === 'ACTIVE').length} active campaigns ·{' '}
            {demoCampaigns.filter((c) => c.status === 'DRAFT').length} in draft
          </div>
        </section>
      </div>
    </DashboardShell>
  );
}
