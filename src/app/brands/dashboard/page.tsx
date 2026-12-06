import Link from 'next/link';
import type { Metadata } from 'next';
import { prisma, safeQuery } from '@/lib/db';
import { getSessionUser } from '@/lib/auth';
import { Badge, statusVariant } from '@/components/ui/badge';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { DashboardShell, DemoBanner, StatCards } from '@/components/dashboard/shell';
import { demoCampaigns, demoDeliverables, demoInvoices } from '@/lib/demo';
import { formatDate, formatMoney } from '@/lib/utils';
import { commission } from '@/lib/site';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = { title: 'Brand dashboard', robots: { index: false, follow: false } };

const nav = [
  { href: '/brands/dashboard', label: 'Overview' },
  { href: '/brands/dashboard/campaigns', label: 'Campaigns' },
  { href: '/brands/dashboard/deliverables', label: 'Deliverables' },
  { href: '/brands/dashboard/invoices', label: 'Invoices' },
  { href: '/influencers', label: 'Browse roster' },
];

export default async function BrandDashboardPage() {
  const user = await getSessionUser();

  const data = await safeQuery(
    async () => {
      if (!user) return null;
      const brand = await prisma.brand.findUnique({
        where: { userId: user.id },
        include: {
          campaigns: {
            orderBy: { createdAt: 'desc' },
            include: { _count: { select: { deliverables: true } } },
          },
          invoices: { orderBy: { createdAt: 'desc' }, take: 5 },
        },
      });
      return brand;
    },
    null
  );

  const usingDemo = !data;

  const campaigns = data
    ? data.campaigns.map((c) => ({
        id: c.id,
        title: c.title,
        status: c.status,
        budget: Number(c.budget),
        startDate: c.startDate?.toISOString() ?? null,
        deliverables: c._count.deliverables,
      }))
    : demoCampaigns.map((c) => ({
        id: c.id,
        title: c.title,
        status: c.status,
        budget: c.budget,
        startDate: c.startDate,
        deliverables: c.deliverables,
      }));

  const invoices = data
    ? data.invoices.map((i) => ({
        id: i.id,
        number: i.invoiceNumber,
        status: i.status,
        total: Number(i.total),
        dueDate: i.dueDate?.toISOString() ?? null,
      }))
    : demoInvoices.map((i) => ({
        id: i.id,
        number: i.number,
        status: i.status,
        total: i.total,
        dueDate: i.dueDate,
      }));

  const spend = invoices.reduce((sum, i) => (i.status === 'PAID' ? sum + i.total : sum), 0);
  const outstanding = invoices.reduce((sum, i) => (i.status !== 'PAID' && i.status !== 'DRAFT' ? sum + i.total : sum), 0);
  const active = campaigns.filter((c) => c.status === 'ACTIVE').length;
  const pendingDeliverables = demoDeliverables.filter((d) => d.status !== 'APPROVED').length;

  return (
    <DashboardShell
      role="BRAND"
      email={user?.email ?? 'demo@brand.example'}
      nav={nav}
      active="/brands/dashboard"
      title={`Welcome back${data ? `, ${data.companyName}` : ''}`}
      subtitle="Everything on your campaigns, deliverables and invoices in one view."
    >
      {usingDemo && <DemoBanner />}

      <StatCards
        stats={[
          { label: 'Active campaigns', value: String(active), hint: `${campaigns.length} total` },
          { label: 'Spend to date', value: formatMoney(spend), hint: 'Paid invoices' },
          { label: 'Outstanding', value: formatMoney(outstanding), hint: 'Sent, not yet paid' },
          {
            label: 'Deliverables to review',
            value: String(pendingDeliverables),
            hint: 'Across live campaigns',
          },
        ]}
      />

      <div className="mt-6 grid gap-6 lg:grid-cols-[1.5fr_1fr]">
        <section className="rounded-2xl border border-slate-200 bg-white">
          <div className="flex items-center justify-between border-b border-slate-100 px-5 py-4">
            <h2 className="font-semibold text-slate-900">Campaigns</h2>
            <Link href="/brands/dashboard/campaigns" className="text-sm font-medium text-sky-700 hover:underline">
              View all
            </Link>
          </div>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Campaign</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Budget</TableHead>
                <TableHead>Deliverables</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {campaigns.slice(0, 5).map((campaign) => (
                <TableRow key={campaign.id}>
                  <TableCell>
                    <p className="font-medium text-slate-900">{campaign.title}</p>
                    <p className="text-xs text-slate-500">Starts {formatDate(campaign.startDate)}</p>
                  </TableCell>
                  <TableCell>
                    <Badge variant={statusVariant(campaign.status)}>{campaign.status}</Badge>
                  </TableCell>
                  <TableCell>{formatMoney(campaign.budget)}</TableCell>
                  <TableCell className="text-slate-600">{campaign.deliverables}</TableCell>
                </TableRow>
              ))}
              {campaigns.length === 0 && (
                <TableRow>
                  <TableCell colSpan={4} className="py-8 text-center text-slate-500">
                    No campaigns yet. <Link href="/brief" className="font-medium text-sky-700">Send a brief</Link>.
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </section>

        <section className="rounded-2xl border border-slate-200 bg-white">
          <div className="flex items-center justify-between border-b border-slate-100 px-5 py-4">
            <h2 className="font-semibold text-slate-900">Recent invoices</h2>
            <Link href="/brands/dashboard/invoices" className="text-sm font-medium text-sky-700 hover:underline">
              View all
            </Link>
          </div>
          <ul className="divide-y divide-slate-100">
            {invoices.map((invoice) => (
              <li key={invoice.id} className="flex items-center justify-between px-5 py-3.5">
                <div>
                  <p className="font-medium text-slate-900">{invoice.number}</p>
                  <p className="text-xs text-slate-500">Due {formatDate(invoice.dueDate)}</p>
                </div>
                <div className="text-right">
                  <p className="font-medium text-slate-900">{formatMoney(invoice.total)}</p>
                  <Badge variant={statusVariant(invoice.status)} className="mt-1">
                    {invoice.status}
                  </Badge>
                </div>
              </li>
            ))}
            {invoices.length === 0 && <li className="px-5 py-8 text-center text-sm text-slate-500">No invoices yet.</li>}
          </ul>
        </section>
      </div>

      <section className="mt-6 grid gap-4 sm:grid-cols-3">
        {[
          {
            title: 'Send a new brief',
            body: 'Shortlists are returned within two working days.',
            href: '/brief',
            cta: 'Start a brief',
          },
          {
            title: 'Browse the roster',
            body: `Commission is ${Math.round(commission.agency * 100)}% of creator spend, itemised on every invoice.`,
            href: '/influencers',
            cta: 'View creators',
          },
          {
            title: 'Read a guide',
            body: 'Rate cards, briefs and measurement — the practical versions.',
            href: '/resources',
            cta: 'Open resources',
          },
        ].map((card) => (
          <div key={card.title} className="rounded-2xl border border-slate-200 bg-white p-5">
            <p className="font-semibold text-slate-900">{card.title}</p>
            <p className="mt-1.5 text-sm text-slate-600">{card.body}</p>
            <Link href={card.href} className="mt-3 inline-block text-sm font-semibold text-sky-700 hover:text-sky-800">
              {card.cta} →
            </Link>
          </div>
        ))}
      </section>
    </DashboardShell>
  );
}
