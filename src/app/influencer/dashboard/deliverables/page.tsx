import { DashboardShell, DemoBanner, StatCards, StatusBadge } from '@/components/dashboard/shell';
import { getSessionUser } from '@/lib/auth';
import { prisma, safeQuery, hasDatabase } from '@/lib/db';
import { demoDeliverables } from '@/lib/demo';
import { formatDate } from '@/lib/utils';

export const dynamic = 'force-dynamic';
export const metadata = { title: 'My deliverables', robots: { index: false, follow: false } };

type DeliverableRecord = {
  id: string;
  platform: string;
  type: string;
  status: string;
  dueDate: Date | null;
  campaign: { title: string } | null;
};

const nav = [
  { href: '/influencer/dashboard', label: 'Overview' },
  { href: '/influencer/dashboard/deliverables', label: 'Deliverables' },
  { href: '/influencer/dashboard/payouts', label: 'Payouts' },
];

export default async function CreatorDeliverablesPage() {
  const user = await getSessionUser();

  const items = await safeQuery(
    async () => {
      const influencer = await prisma.influencer.findUnique({ where: { userId: user?.id ?? '' } });
      if (!influencer) return null;
      return (await prisma.campaignDeliverable.findMany({
        where: { influencerId: influencer.id },
        include: { campaign: true },
        orderBy: { dueDate: 'asc' },
      })) as unknown as DeliverableRecord[];
    },
    null
  );

  const isDemo = !hasDatabase || !items;
  const rows = isDemo
    ? demoDeliverables
        .filter((d) => d.creator === 'MARA OKAFOR' || d.status !== 'APPROVED')
        .map((d) => ({
          id: d.id,
          code: d.code ?? `GZ_${d.id.toUpperCase()}`,
          campaign: d.campaign,
          platform: d.platform,
          type: d.type,
          status: d.status,
          dueDate: d.dueDate,
        }))
    : items!.map((d) => ({
        id: d.id,
        code: `GZ_${d.id.slice(0, 4).toUpperCase()}`,
        campaign: d.campaign?.title ?? '—',
        platform: d.platform,
        type: d.type,
        status: d.status,
        dueDate: d.dueDate ? d.dueDate.toISOString() : '',
      }));

  const open = rows.filter((r) => r.status === 'PENDING').length;
  const submitted = rows.filter((r) => r.status === 'SUBMITTED').length;
  const revision = rows.filter((r) => r.status === 'REVISION_REQUESTED').length;
  const approved = rows.filter((r) => r.status === 'APPROVED').length;

  return (
    <DashboardShell
      role="INFLUENCER"
      email={user?.email ?? 'creator@gatezero.co'}
      nav={nav}
      active="/influencer/dashboard/deliverables"
      title="Deliverables"
      subtitle="GZ_ASSETS / WHAT YOU OWE, WHAT IS APPROVED"
    >
      {isDemo && <DemoBanner />}

      <StatCards
        stats={[
          { label: 'To submit', value: String(open).padStart(2, '0') },
          { label: 'In review', value: String(submitted).padStart(2, '0') },
          { label: 'In revision', value: String(revision).padStart(2, '0') },
          { label: 'Approved', value: String(approved).padStart(2, '0') },
        ]}
      />

      <div className="mt-8 flex items-center justify-between border-b border-white/15 pb-2">
        <h2 className="font-mono text-[10px] uppercase tracking-[0.18em] text-acid">GZ_ASSETS</h2>
        <span className="font-mono text-[9px] uppercase tracking-[0.14em] text-concrete">
          SUBMIT VIA THE DESK
        </span>
      </div>

      <div className="mt-3 grid gap-px border border-white/15 bg-white/15 sm:grid-cols-2">
        {rows.map((row) => (
          <div key={row.id} className="bg-void p-4">
            <div className="flex items-center justify-between">
              <span className="font-mono text-[10px] tracking-[0.12em] text-concrete">{row.code}</span>
              <StatusBadge status={row.status} />
            </div>
            <p className="mt-3 font-sans text-[15px] font-bold uppercase leading-tight tracking-[-0.01em] text-offwhite">
              {row.type}
            </p>
            <p className="mt-1 font-mono text-[9px] uppercase tracking-[0.12em] text-concrete">
              {row.campaign}
            </p>
            <dl className="mt-3 grid grid-cols-2 gap-2 border-t border-white/15 pt-3">
              <div>
                <dt className="font-mono text-[9px] uppercase tracking-[0.12em] text-concrete">PLATFORM</dt>
                <dd className="mt-0.5 font-mono text-[11px] text-industrial">{row.platform}</dd>
              </div>
              <div>
                <dt className="font-mono text-[9px] uppercase tracking-[0.12em] text-concrete">DUE</dt>
                <dd className="mt-0.5 font-mono text-[11px] tabular-nums text-industrial">{formatDate(row.dueDate)}</dd>
              </div>
            </dl>
          </div>
        ))}
      </div>

      <p className="mt-3 font-mono text-[9px] uppercase tracking-[0.12em] text-concrete">
        PAID CONTENT MUST CARRY A VISIBLE AD LABEL BEFORE PUBLICATION
      </p>
    </DashboardShell>
  );
}
