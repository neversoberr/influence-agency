import { DashboardShell, DemoBanner, StatCards, StatusBadge } from '@/components/dashboard/shell';
import { getSessionUser } from '@/lib/auth';
import { prisma, safeQuery, hasDatabase } from '@/lib/db';
import { demoDeliverables } from '@/lib/demo';
import { formatDate } from '@/lib/utils';

export const dynamic = 'force-dynamic';
export const metadata = { title: 'Deliverables', robots: { index: false, follow: false } };

type DeliverableRecord = {
  id: string;
  platform: string;
  type: string;
  status: string;
  dueDate: Date | null;
  campaign: { title: string } | null;
  influencer: { stageName: string } | null;
};

const nav = [
  { href: '/brands/dashboard', label: 'Overview' },
  { href: '/brands/dashboard/campaigns', label: 'Bookings' },
  { href: '/brands/dashboard/deliverables', label: 'Deliverables' },
  { href: '/brands/dashboard/invoices', label: 'Invoices' },
  { href: '/shortlist', label: 'Shortlist' },
  { href: '/planner', label: 'Planner' },
];

export default async function ClientDeliverablesPage() {
  const user = await getSessionUser();

  const items = await safeQuery(
    async () => {
      const brand = await prisma.brand.findUnique({ where: { userId: user?.id ?? '' } });
      if (!brand) return null;
      return (await prisma.campaignDeliverable.findMany({
        where: { campaign: { brandId: brand.id } },
        include: { campaign: true, influencer: true },
        orderBy: { dueDate: 'asc' },
      })) as unknown as DeliverableRecord[];
    },
    null
  );

  const isDemo = !hasDatabase || !items;
  const rows = isDemo
    ? demoDeliverables.map((d) => ({
        id: d.id,
        code: d.code ?? `GZ_${d.id.toUpperCase()}`,
        campaign: d.campaign,
        creator: d.creator ?? '—',
        platform: d.platform,
        type: d.type,
        status: d.status,
        dueDate: d.dueDate,
      }))
    : items!.map((d) => ({
        id: d.id,
        code: `GZ_${d.id.slice(0, 4).toUpperCase()}`,
        campaign: d.campaign?.title ?? '—',
        creator: d.influencer?.stageName ?? '—',
        platform: d.platform,
        type: d.type,
        status: d.status,
        dueDate: d.dueDate ? d.dueDate.toISOString() : '',
      }));

  const approved = rows.filter((r) => r.status === 'APPROVED').length;
  const awaiting = rows.filter((r) => r.status === 'SUBMITTED').length;
  const revisions = rows.filter((r) => r.status === 'REVISION_REQUESTED').length;

  return (
    <DashboardShell
      role="BRAND"
      email={user?.email ?? 'brand@nocturne.example'}
      nav={nav}
      active="/brands/dashboard/deliverables"
      title="Deliverables"
      subtitle="GZ_ASSETS / CONTENT, CUTS AND APPROVALS"
    >
      {isDemo && <DemoBanner />}

      <StatCards
        stats={[
          { label: 'Total assets', value: String(rows.length).padStart(2, '0') },
          { label: 'Approved', value: String(approved).padStart(2, '0') },
          { label: 'Awaiting review', value: String(awaiting).padStart(2, '0') },
          { label: 'In revision', value: String(revisions).padStart(2, '0') },
        ]}
      />

      <div className="mt-8 flex items-center justify-between border-b border-white/15 pb-2">
        <h2 className="font-mono text-[10px] uppercase tracking-[0.18em] text-acid">GZ_QUEUE</h2>
        <span className="font-mono text-[9px] uppercase tracking-[0.14em] text-concrete">
          REVIEW BEFORE PUBLICATION
        </span>
      </div>

      <div className="mt-3 overflow-x-auto border border-white/15">
        <table className="w-full text-left">
          <thead className="border-b border-white/15">
            <tr>
              {['REF', 'ASSET', 'CREATOR', 'PLATFORM', 'DUE', 'STATUS'].map((h) => (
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
                <td className="px-3 py-3.5">
                  <p className="font-sans text-[13px] font-semibold leading-snug text-offwhite">{row.type}</p>
                  <p className="font-mono text-[9px] uppercase tracking-[0.1em] text-concrete">{row.campaign}</p>
                </td>
                <td className="px-3 py-3.5 font-mono text-[11px] uppercase tracking-[0.1em] text-industrial">{row.creator}</td>
                <td className="px-3 py-3.5 font-mono text-[11px] text-industrial">{row.platform}</td>
                <td className="whitespace-nowrap px-3 py-3.5 font-mono text-[11px] tabular-nums text-industrial">
                  {formatDate(row.dueDate)}
                </td>
                <td className="px-3 py-3.5">
                  <StatusBadge status={row.status} />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <p className="mt-3 font-mono text-[9px] uppercase tracking-[0.12em] text-concrete">
        PAID CONTENT IS CHECKED FOR DISCLOSURE AT REVIEW · NON-COMPLIANT CONTENT IS NOT APPROVED
      </p>
    </DashboardShell>
  );
}
