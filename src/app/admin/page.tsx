import type { Metadata } from 'next';
import { prisma, safeQuery } from '@/lib/db';
import { getSessionUser } from '@/lib/auth';
import { DashboardShell, DemoBanner, StatCards, StatusBadge } from '@/components/dashboard/shell';
import { demoApplications, demoCampaigns, demoInvoices, demoBriefs } from '@/lib/demo';
import { formatDate, formatMoney } from '@/lib/utils';
import { commission } from '@/lib/site';

export const dynamic = 'force-dynamic';
export const metadata: Metadata = { title: 'Desk admin', robots: { index: false, follow: false } };

const nav = [
  { href: '/admin', label: 'Overview' },
  { href: '/admin#briefs', label: 'Briefs' },
  { href: '/admin#applications', label: 'Applications' },
  { href: '/admin#finance', label: 'Finance' },
];

type BriefRow = {
  id: string;
  name: string;
  email: string;
  company: string | null;
  budgetMin: number | null;
  budgetMax: number | null;
  platforms: string[];
  status: string;
  createdAt: Date;
};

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

  const requests = await safeQuery(async () => {
    const rows = (await prisma.brief.findMany({ orderBy: { createdAt: 'desc' }, take: 10 })) as BriefRow[];
    return rows.map((b) => ({
      id: b.id,
      code: `GZ_R${b.id.slice(0, 3).toUpperCase()}`,
      name: b.name,
      email: b.email,
      company: b.company ?? '—',
      budgetMin: b.budgetMin ?? 0,
      budgetMax: b.budgetMax ?? 0,
      platforms: b.platforms,
      status: b.status,
      createdAt: b.createdAt.toISOString(),
    }));
  }, null);

  const isDemo = !stats;
  type BriefRowView = {
    id: string;
    code: string;
    name: string;
    email: string;
    company: string;
    budgetMin: number;
    budgetMax: number;
    status: string;
    createdAt: string;
  };
  const requestRows: BriefRowView[] =
    requests ?? demoBriefs.map((r) => ({ ...r, budgetMin: r.budget, budgetMax: 0 }));
  const invoiceRows = demoInvoices;
  const bookingRows = demoCampaigns;

  return (
    <DashboardShell
      role="ADMIN"
      email={user?.email ?? 'admin@gatezero.co'}
      nav={nav}
      active="/admin"
      title="Desk operations"
      subtitle="GZ_ADMIN / PIPELINE, ROSTER AND FINANCE ACROSS EVERY BRAND AND CREATOR"
    >
      {isDemo && <DemoBanner />}

      <StatCards
        stats={
          stats
            ? [
                { label: 'Open briefs', value: String(stats.openBriefs).padStart(2, '0'), hint: `${stats.briefs} total` },
                { label: 'Revenue invoiced', value: formatMoney(stats.revenue) },
                { label: 'Creator payouts', value: formatMoney(stats.payouts) },
                { label: 'Roster', value: String(stats.creators).padStart(2, '0'), hint: `${stats.brands} brands` },
              ]
            : [
                { label: 'Open briefs', value: '01', hint: '4 total' },
                { label: 'Revenue invoiced', value: formatMoney(39_196) },
                { label: 'Creator payouts', value: formatMoney(6_400) },
                { label: 'Roster', value: '12', hint: '6 brands' },
              ]
        }
      />

      {/* Requests */}
      <section id="briefs" className="mt-8 scroll-mt-20">
        <div className="flex items-center justify-between border-b border-white/15 pb-2">
          <h2 className="font-mono text-[10px] uppercase tracking-[0.18em] text-acid">GZ_BRIEFS</h2>
          <span className="font-mono text-[9px] uppercase tracking-[0.14em] text-concrete">
            48H SHORTLIST SLA
          </span>
        </div>
        <div className="mt-3 overflow-x-auto border border-white/15">
          <table className="w-full text-left">
            <thead className="border-b border-white/15">
              <tr>
                {['REF', 'CONTACT', 'COMPANY', 'BUDGET', 'RECEIVED', 'STATUS'].map((h) => (
                  <th key={h} className="px-3 py-3 font-mono text-[9px] font-normal uppercase tracking-[0.16em] text-concrete">
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-white/10">
              {requestRows.map((r) => (
                <tr key={r.id} className="transition-colors hover:bg-white/[0.03]">
                  <td className="whitespace-nowrap px-3 py-3.5 font-mono text-[10px] tracking-[0.1em] text-concrete">
                    {r.code}
                  </td>
                  <td className="px-3 py-3.5">
                    <p className="font-sans text-[13px] font-semibold text-offwhite">{r.name}</p>
                    <p className="font-mono text-[9px] text-concrete">{r.email}</p>
                  </td>
                  <td className="px-3 py-3.5 font-mono text-[11px] uppercase tracking-[0.08em] text-industrial">
                    {r.company}
                  </td>
                  <td className="whitespace-nowrap px-3 py-3.5 font-mono text-[11px] tabular-nums text-offwhite">
                    {formatMoney(r.budgetMin)}
                    {r.budgetMax ? `–${formatMoney(r.budgetMax)}` : ''}
                  </td>
                  <td className="whitespace-nowrap px-3 py-3.5 font-mono text-[11px] tabular-nums text-industrial">
                    {formatDate('createdAt' in r ? r.createdAt : '')}
                  </td>
                  <td className="px-3 py-3.5">
                    <StatusBadge status={r.status} />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <div className="mt-8 grid gap-6 lg:grid-cols-2">
        <section id="applications" className="scroll-mt-20">
          <div className="flex items-center justify-between border-b border-white/15 pb-2">
            <h2 className="font-mono text-[10px] uppercase tracking-[0.18em] text-acid">GZ_APPLICATIONS</h2>
            <span className="font-mono text-[9px] uppercase tracking-[0.14em] text-concrete">VETTING QUEUE</span>
          </div>
          <div className="mt-3 overflow-x-auto border border-white/15">
            <table className="w-full text-left">
              <thead className="border-b border-white/15">
                <tr>
                  {['CREATOR', 'NICHE', 'AUDIENCE', 'STATUS'].map((h) => (
                    <th key={h} className="px-3 py-3 font-mono text-[9px] font-normal uppercase tracking-[0.16em] text-concrete">
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-white/10">
                {demoApplications.map((a) => (
                  <tr key={a.id} className="transition-colors hover:bg-white/[0.03]">
                    <td className="px-3 py-3.5 font-sans text-[13px] font-semibold uppercase text-offwhite">{a.name}</td>
                    <td className="px-3 py-3.5 font-mono text-[11px] text-industrial">{a.niche}</td>
                    <td className="whitespace-nowrap px-3 py-3.5 font-mono text-[11px] tabular-nums text-industrial">
                      {a.audience} · {a.engagement}%
                    </td>
                    <td className="px-3 py-3.5">
                      <StatusBadge status={a.status} />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <section id="finance" className="scroll-mt-20">
          <div className="flex items-center justify-between border-b border-white/15 pb-2">
            <h2 className="font-mono text-[10px] uppercase tracking-[0.18em] text-acid">GZ_FINANCE</h2>
            <span className="font-mono text-[9px] uppercase tracking-[0.14em] text-concrete">
              {commission.agency * 100}% COMMISSION
            </span>
          </div>
          <div className="mt-3 overflow-x-auto border border-white/15">
            <table className="w-full text-left">
              <thead className="border-b border-white/15">
                <tr>
                  {['INVOICE', 'CAMPAIGN', 'TOTAL', 'STATUS'].map((h) => (
                    <th key={h} className="px-3 py-3 font-mono text-[9px] font-normal uppercase tracking-[0.16em] text-concrete">
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-white/10">
                {invoiceRows.map((i) => (
                  <tr key={i.id} className="transition-colors hover:bg-white/[0.03]">
                    <td className="whitespace-nowrap px-3 py-3.5 font-mono text-[10px] tracking-[0.08em] text-offwhite">
                      {i.code}
                    </td>
                    <td className="max-w-[160px] truncate px-3 py-3.5 text-[12px] text-industrial">{i.campaign}</td>
                    <td className="whitespace-nowrap px-3 py-3.5 font-mono text-[11px] tabular-nums text-offwhite">
                      {formatMoney(i.total)}
                    </td>
                    <td className="px-3 py-3.5">
                      <StatusBadge status={i.status} />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="mt-2 flex flex-wrap gap-x-4 gap-y-1 border border-white/15 p-3 font-mono text-[9px] uppercase tracking-[0.12em] text-concrete">
            <span>
              <span className="text-acid">{bookingRows.filter((b) => b.status === 'ACTIVE').length}</span> ACTIVE
            </span>
            <span>
              <span className="text-amber-300">{bookingRows.filter((b) => b.status === 'DRAFT').length}</span> DRAFT
            </span>
            <span>
              <span className="text-offwhite">{bookingRows.filter((b) => b.status === 'COMPLETED').length}</span> COMPLETED
            </span>
          </div>
        </section>
      </div>
    </DashboardShell>
  );
}
