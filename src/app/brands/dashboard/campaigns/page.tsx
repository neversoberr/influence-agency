import Link from 'next/link';
import { DashboardShell, DemoBanner, StatCards, StatusBadge } from '@/components/dashboard/shell';
import { getSessionUser } from '@/lib/auth';
import { prisma, safeQuery, hasDatabase } from '@/lib/db';
import { demoCampaigns } from '@/lib/demo';
import { formatDate, formatMoney } from '@/lib/utils';

export const dynamic = 'force-dynamic';
export const metadata = { title: 'Campaigns', robots: { index: false, follow: false } };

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

type CampaignRow = {
  id: string;
  code: string;
  title: string;
  channel: string;
  status: string;
  budget: number;
  date: string;
  creators: string[];
  deliverables: number;
  completed: number;
};

export default async function CampaignsPage() {
  const user = await getSessionUser();

  const campaigns = await safeQuery(
    async () => {
      const brand = await prisma.brand.findUnique({ where: { userId: user?.id ?? '' } });
      if (!brand) return null;
      return prisma.campaign.findMany({ where: { brandId: brand.id }, orderBy: { startDate: 'desc' } });
    },
    null
  );

  const isDemo = !hasDatabase || !campaigns;
  const rows: CampaignRow[] = isDemo
    ? demoCampaigns.map((c) => ({ ...c, date: c.date }))
    : (campaigns as unknown as CampaignRecord[]).map((c) => ({
        id: c.id,
        code: c.id.slice(0, 8).toUpperCase(),
        title: c.title,
        channel: c.description ?? '—',
        status: c.status,
        budget: Number(c.budget ?? 0),
        date: c.startDate ? c.startDate.toISOString() : '',
        creators: [] as string[],
        deliverables: 0,
        completed: 0,
      }));

  const committed = rows.reduce((s, r) => s + r.budget, 0);
  const active = rows.filter((r) => r.status === 'ACTIVE' || r.status === 'CONFIRMED').length;

  return (
    <DashboardShell
      role="BRAND"
      email={user?.email ?? 'brand@nocturne.example'}
      nav={nav}
      active="/brands/dashboard/campaigns"
      title="Campaigns"
      subtitle="GZ_CAMPAIGNS / EVERY BRIEF, BOOKING AND STATUS"
    >
      {isDemo && <DemoBanner />}

      <StatCards
        stats={[
          { label: 'Total campaigns', value: String(rows.length).padStart(2, '0') },
          { label: 'Active', value: String(active).padStart(2, '0'), hint: 'contract signed' },
          { label: 'Committed', value: formatMoney(committed), hint: 'creator fees' },
          { label: 'Avg per campaign', value: formatMoney(Math.round(committed / Math.max(rows.length, 1))) },
        ]}
      />

      <div className="mt-8 flex flex-wrap items-center justify-between gap-3 border-b border-white/15 pb-2">
        <h2 className="font-mono text-[10px] uppercase tracking-[0.18em] text-acid">GZ_ALL_CAMPAIGNS</h2>
        <Link
          href="/brief"
          className="font-mono text-[10px] uppercase tracking-[0.14em] text-industrial hover:text-acid"
        >
          + New campaign
        </Link>
      </div>

      <div className="mt-3 overflow-x-auto border border-white/15">
        <table className="w-full text-left">
          <thead className="border-b border-white/15">
            <tr>
              {['REF', 'CAMPAIGN', 'CHANNEL', 'START', 'CREATORS', 'ASSETS', 'STATUS', 'BUDGET'].map((h) => (
                <th key={h} className="px-3 py-3 font-mono text-[9px] font-normal uppercase tracking-[0.16em] text-concrete">
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-white/10">
            {rows.map((row) => (
              <tr key={row.id} className="transition-colors hover:bg-white/[0.03]">
                <td className="whitespace-nowrap px-3 py-3.5 font-mono text-[10px] tracking-[0.1em] text-concrete">
                  {row.code}
                </td>
                <td className="px-3 py-3.5 font-sans text-[13px] font-semibold uppercase tracking-[-0.01em] text-offwhite">
                  {row.title}
                </td>
                <td className="px-3 py-3.5 text-[12px] text-industrial">{row.channel}</td>
                <td className="whitespace-nowrap px-3 py-3.5 font-mono text-[11px] tabular-nums text-industrial">
                  {formatDate(row.date)}
                </td>
                <td className="px-3 py-3.5">
                  {row.creators.length > 0 ? (
                    <div className="flex flex-wrap gap-1">
                      {row.creators.slice(0, 3).map((c) => (
                        <span key={c} className="border border-white/15 px-1.5 py-0.5 font-mono text-[9px] uppercase tracking-[0.1em] text-industrial">
                          {c}
                        </span>
                      ))}
                    </div>
                  ) : (
                    <span className="font-mono text-[10px] text-concrete">—</span>
                  )}
                </td>
                <td className="whitespace-nowrap px-3 py-3.5 font-mono text-[11px] tabular-nums text-industrial">
                  {row.deliverables ? `${row.completed}/${row.deliverables}` : '—'}
                </td>
                <td className="px-3 py-3.5">
                  <StatusBadge status={row.status} />
                </td>
                <td className="whitespace-nowrap px-3 py-3.5 font-mono text-[11px] tabular-nums text-offwhite">
                  {formatMoney(row.budget)}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <p className="mt-3 font-mono text-[9px] uppercase tracking-[0.12em] text-concrete">
        CREATOR HOLDS EXPIRE AUTOMATICALLY · A CAMPAIGN IS CONFIRMED ONLY WHEN THE CONTRACT IS SIGNED
      </p>
    </DashboardShell>
  );
}
