import { DashboardShell, DemoBanner, StatCards, StatusBadge } from '@/components/dashboard/shell';
import { getSessionUser } from '@/lib/auth';
import { prisma, safeQuery, hasDatabase } from '@/lib/db';
import { demoPayouts } from '@/lib/demo';
import { formatDate, formatMoney } from '@/lib/utils';
import { commission } from '@/lib/site';

export const dynamic = 'force-dynamic';
export const metadata = { title: 'Payouts', robots: { index: false, follow: false } };

type PayoutRecord = { id: string; amount: unknown; status: string; paidAt: Date | null };

const nav = [
  { href: '/influencer/dashboard', label: 'Overview' },
  { href: '/influencer/dashboard/deliverables', label: 'Deliverables' },
  { href: '/influencer/dashboard/payouts', label: 'Payouts' },
];

export default async function CreatorPayoutsPage() {
  const user = await getSessionUser();

  const payouts = await safeQuery(
    async () => {
      const influencer = await prisma.influencer.findUnique({
        where: { userId: user?.id ?? '' },
        include: { payouts: { orderBy: { createdAt: 'desc' } } },
      });
      return (influencer?.payouts ?? null) as unknown as PayoutRecord[] | null;
    },
    null
  );

  const isDemo = !hasDatabase || !payouts;
  const rows = isDemo
    ? demoPayouts
    : (payouts ?? []).map((p) => ({
        id: p.id,
        code: `GZ_PAY_${p.id.slice(0, 3).toUpperCase()}`,
        campaign: 'Confirmed campaign',
        amount: Number(p.amount ?? 0),
        status: p.status,
        paidAt: p.paidAt ? p.paidAt.toISOString() : null,
      }));

  const paid = rows.filter((p) => p.status === 'COMPLETED');
  const pending = rows.filter((p) => p.status !== 'COMPLETED');
  const paidTotal = paid.reduce((s, p) => s + p.amount, 0);
  const pendingTotal = pending.reduce((s, p) => s + p.amount, 0);

  return (
    <DashboardShell
      role="INFLUENCER"
      email={user?.email ?? 'creator@gatezero.co'}
      nav={nav}
      active="/influencer/dashboard/payouts"
      title="Payouts"
      subtitle={`GZ_PAYOUTS / ${commission.paymentTerms}-DAY TERMS / NO COMMISSION DEDUCTED`}
    >
      {isDemo && <DemoBanner />}

      <StatCards
        stats={[
          { label: 'Paid to date', value: formatMoney(paidTotal), hint: `${paid.length} payouts` },
          { label: 'Pending', value: formatMoney(pendingTotal), hint: `${pending.length} due` },
          { label: 'Terms', value: `${commission.paymentTerms}D`, hint: 'from performance date' },
          { label: 'Deductions', value: '£0', hint: 'commission is brand-side' },
        ]}
      />

      <div className="mt-8 flex items-center justify-between border-b border-white/15 pb-2">
        <h2 className="font-mono text-[10px] uppercase tracking-[0.18em] text-acid">GZ_LEDGER</h2>
        <span className="font-mono text-[9px] uppercase tracking-[0.14em] text-concrete">GROSS FEE</span>
      </div>

      <div className="mt-3 overflow-x-auto border border-white/15">
        <table className="w-full text-left">
          <thead className="border-b border-white/15">
            <tr>
              {['PAYOUT', 'DATE / CAMPAIGN', 'AMOUNT', 'STATUS'].map((h) => (
                <th key={h} className="px-3 py-3 font-mono text-[9px] font-normal uppercase tracking-[0.16em] text-concrete">
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-white/10">
            {rows.map((row) => (
              <tr key={row.id} className="transition-colors hover:bg-white/[0.03]">
                <td className="whitespace-nowrap px-3 py-3.5 font-mono text-[10px] tracking-[0.08em] text-offwhite">
                  {row.code}
                </td>
                <td className="px-3 py-3.5">
                  <p className="font-sans text-[13px] font-semibold text-offwhite">{row.campaign}</p>
                  <p className="font-mono text-[9px] uppercase tracking-[0.1em] text-concrete">
                    {row.paidAt ? `PAID ${formatDate(row.paidAt)}` : 'AWAITING APPROVAL'}
                  </p>
                </td>
                <td className="whitespace-nowrap px-3 py-3.5 font-mono text-[11px] tabular-nums text-offwhite">
                  {formatMoney(row.amount)}
                </td>
                <td className="px-3 py-3.5">
                  <StatusBadge status={row.status} />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="mt-4 grid gap-px border border-white/15 bg-white/15 sm:grid-cols-3">
        {[
          ['NO DEDUCTIONS', 'The fee quoted is the fee paid'],
          ['30-DAY TERMS', 'From performance date, contractual'],
          ['INVOICING', 'Add bank details in your creator profile'],
        ].map(([k, v]) => (
          <div key={k} className="bg-void p-4">
            <p className="font-mono text-[9px] uppercase tracking-[0.16em] text-acid">{k}</p>
            <p className="mt-1.5 text-[12px] leading-relaxed text-industrial">{v}</p>
          </div>
        ))}
      </div>
    </DashboardShell>
  );
}
