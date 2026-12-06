import Link from 'next/link';
import { DashboardShell, DemoBanner, StatCards, StatusBadge } from '@/components/dashboard/shell';
import { getSessionUser } from '@/lib/auth';
import { prisma, safeQuery, hasDatabase } from '@/lib/db';
import { demoCampaigns, demoDeliverables, demoInvoices } from '@/lib/demo';
import { formatDate, formatMoney } from '@/lib/utils';
import { commission } from '@/lib/site';

export const dynamic = 'force-dynamic';
export const metadata = { title: 'Brand workspace', robots: { index: false, follow: false } };

type CampaignRecord = {
  id: string;
  title: string;
  description: string | null;
  status: string;
  budget: unknown;
  startDate: Date | null;
};

const nav = [
  { href: '/brands/dashboard', label: 'Overview' },
  { href: '/brands/dashboard/campaigns', label: 'Campaigns' },
  { href: '/brands/dashboard/deliverables', label: 'Deliverables' },
  { href: '/brands/dashboard/invoices', label: 'Invoices' },
  { href: '/shortlist', label: 'Shortlist' },
  { href: '/planner', label: 'Planner' },
];

export default async function BrandDashboardPage() {
  const user = await getSessionUser();

  const campaigns = await safeQuery(
    async () => {
      const brand = await prisma.brand.findUnique({ where: { userId: user?.id ?? '' } });
      if (!brand) return null;
      return (await prisma.campaign.findMany({
        where: { brandId: brand.id },
        orderBy: { startDate: 'desc' },
        take: 5,
      })) as CampaignRecord[];
    },
    null
  );

  const isDemo = !hasDatabase || !campaigns;
  const rows = isDemo
    ? demoCampaigns.map((c) => ({
        id: c.id,
        code: c.code,
        title: c.title,
        channel: c.channel,
        status: c.status,
        budget: c.budget,
        date: c.date,
        creators: c.creators,
      }))
    : campaigns!.map((c) => ({
        id: c.id,
        code: c.id.slice(0, 8).toUpperCase(),
        title: c.title,
        channel: c.description ?? '—',
        status: c.status,
        budget: Number(c.budget ?? 0),
        date: c.startDate ? c.startDate.toISOString() : '',
        creators: [] as string[],
      }));

  const active = rows.filter((r) => r.status === 'ACTIVE' || r.status === 'CONFIRMED').length;
  const totalBudget = rows.reduce((s, r) => s + r.budget, 0);
  const openDeliverables = (isDemo ? demoDeliverables : []).filter(
    (d) => d.status !== 'APPROVED' && d.status !== 'REJECTED'
  ).length;
  const outstanding = (isDemo ? demoInvoices : []).filter((i) => i.status === 'SENT' || i.status === 'DRAFT');

  return (
    <DashboardShell
      role="BRAND"
      email={user?.email ?? 'brand@nocturne.example'}
      nav={nav}
      active="/brands/dashboard"
      title="Brand overview"
      subtitle="GZ_BRAND / CAMPAIGNS, DELIVERABLES, ONE INVOICE"
    >
      {isDemo && <DemoBanner />}

      <StatCards
        stats={[
          { label: 'Active campaigns', value: String(active).padStart(2, '0'), hint: 'this quarter' },
          { label: 'Committed budget', value: formatMoney(totalBudget), hint: 'creator fees' },
          { label: 'Open deliverables', value: String(openDeliverables).padStart(2, '0'), hint: 'awaiting approval' },
          {
            label: 'Commission rate',
            value: `${commission.agency * 100}%`,
            hint: 'charged to brand',
          },
        ]}
      />

      <div className="mt-8 grid gap-6 lg:grid-cols-[1.5fr_1fr]">
        <section>
          <div className="flex items-center justify-between border-b border-white/15 pb-2">
            <h2 className="font-mono text-[10px] uppercase tracking-[0.18em] text-acid">GZ_CAMPAIGNS</h2>
            <Link href="/brands/dashboard/campaigns" className="font-mono text-[10px] uppercase tracking-[0.14em] text-industrial hover:text-acid">
              All campaigns →
            </Link>
          </div>
          <div className="mt-3 overflow-x-auto border border-white/15">
            <table className="w-full text-left">
              <thead className="border-b border-white/15">
                <tr>
                  {['REF', 'CAMPAIGN', 'START', 'STATUS', 'BUDGET'].map((h) => (
                    <th key={h} className="px-3 py-2.5 font-mono text-[9px] font-normal uppercase tracking-[0.16em] text-concrete">
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-white/10">
                {rows.map((row) => (
                  <tr key={row.id} className="transition-colors hover:bg-white/[0.03]">
                    <td className="px-3 py-3 font-mono text-[10px] tracking-[0.1em] text-concrete">{row.code}</td>
                    <td className="px-3 py-3">
                      <p className="font-sans text-[13px] font-semibold leading-snug text-offwhite">{row.title}</p>
                      <p className="font-mono text-[9px] uppercase tracking-[0.1em] text-concrete">{row.channel}</p>
                    </td>
                    <td className="whitespace-nowrap px-3 py-3 font-mono text-[11px] tabular-nums text-industrial">
                      {formatDate(row.date)}
                    </td>
                    <td className="px-3 py-3">
                      <StatusBadge status={row.status} />
                    </td>
                    <td className="whitespace-nowrap px-3 py-3 font-mono text-[11px] tabular-nums text-offwhite">
                      {formatMoney(row.budget)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <aside className="space-y-3">
          <div className="border border-white/15 p-5">
            <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-acid">GZ_NEXT</p>
            <p className="mt-3 font-sans text-lg font-black uppercase leading-none tracking-[-0.02em] text-offwhite">
              Summer SPF launch
            </p>
            <p className="mt-1 font-mono text-[10px] uppercase tracking-[0.12em] text-concrete">
              14.03.26 · BEAUTY · IG + TIKTOK
            </p>
            <ul className="mt-4 space-y-1.5 border-t border-white/15 pt-3">
              <li className="flex justify-between font-mono text-[10px] uppercase tracking-[0.1em] text-industrial">
                <span>CREATORS</span>
                <span className="text-offwhite">03</span>
              </li>
              <li className="flex justify-between font-mono text-[10px] uppercase tracking-[0.1em] text-industrial">
                <span>CONTRACTS</span>
                <span className="text-acid">SIGNED</span>
              </li>
              <li className="flex justify-between font-mono text-[10px] uppercase tracking-[0.1em] text-industrial">
                <span>DELIVERABLES</span>
                <span className="text-amber-300">02 OPEN</span>
              </li>
            </ul>
          </div>

          <div className="border border-white/15 p-5">
            <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-acid">GZ_INVOICES</p>
            {outstanding.length > 0 ? (
              <ul className="mt-3 divide-y divide-white/10">
                {outstanding.map((inv) => (
                  <li key={inv.id} className="flex items-center justify-between gap-2 py-2">
                    <span className="font-mono text-[10px] tracking-[0.1em] text-industrial">{inv.code}</span>
                    <span className="flex items-center gap-2">
                      <span className="font-mono text-[11px] tabular-nums text-offwhite">{formatMoney(inv.total)}</span>
                      <StatusBadge status={inv.status} />
                    </span>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="mt-3 text-[13px] text-industrial">Nothing outstanding.</p>
            )}
            <Link
              href="/brands/dashboard/invoices"
              className="mt-3 inline-block font-mono text-[10px] uppercase tracking-[0.14em] text-acid hover:text-offwhite"
            >
              Open invoices →
            </Link>
          </div>

          <div className="border border-acid bg-acid p-5 text-void">
            <p className="font-sans text-base font-black uppercase leading-tight tracking-[-0.01em]">
              Need another campaign?
            </p>
            <p className="mt-1.5 text-[13px] leading-relaxed text-void/80">
              Send it through the desk and we shortlist in 48 hours.
            </p>
            <Link
              href="/brief"
              className="mt-3 inline-flex h-10 items-center border border-void bg-void px-3 font-mono text-[10px] uppercase tracking-[0.14em] text-acid hover:bg-transparent hover:text-void"
            >
              Send a brief ↗
            </Link>
          </div>
        </aside>
      </div>
    </DashboardShell>
  );
}
