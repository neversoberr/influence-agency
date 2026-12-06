import Link from 'next/link';
import { DashboardShell, DemoBanner, StatCards, StatusBadge } from '@/components/dashboard/shell';
import { getSessionUser } from '@/lib/auth';
import { prisma, safeQuery, hasDatabase } from '@/lib/db';
import { demoBookings, demoDeliverables, demoPayouts } from '@/lib/demo';
import { formatDate, formatMoney } from '@/lib/utils';
import { artistPlan } from '@/lib/site';

export const dynamic = 'force-dynamic';
export const metadata = { title: 'Artist workspace', robots: { index: false, follow: false } };

const nav = [
  { href: '/artists/dashboard', label: 'Overview' },
  { href: '/artists/dashboard/deliverables', label: 'Deliverables' },
  { href: '/artists/dashboard/payouts', label: 'Payouts' },
];

export default async function ArtistDashboardPage() {
  const user = await getSessionUser();

  const artist = await safeQuery(
    async () => {
      const influencer = await prisma.influencer.findUnique({
        where: { userId: user?.id ?? '' },
        include: { payouts: true, platforms: true },
      });
      return influencer;
    },
    null
  );

  const isDemo = !hasDatabase || !artist;

  const dates = isDemo
    ? demoBookings.filter((b) => b.status !== 'COMPLETED').slice(0, 3)
    : [];

  const payouts = isDemo
    ? demoPayouts
    : (artist?.payouts ?? []).map((p) => ({
        id: p.id,
        code: `GZ_PAY_${p.id.slice(0, 3).toUpperCase()}`,
        booking: 'Confirmed date',
        amount: Number(p.amount ?? 0),
        status: p.status,
        paidAt: p.paidAt ? p.paidAt.toISOString() : null,
      }));

  const paidTotal = payouts.filter((p) => p.status === 'COMPLETED').reduce((s, p) => s + p.amount, 0);
  const pendingTotal = payouts.filter((p) => p.status !== 'COMPLETED').reduce((s, p) => s + p.amount, 0);
  const openDeliverables = (isDemo ? demoDeliverables : []).filter((d) => d.status !== 'APPROVED').length;

  return (
    <DashboardShell
      role="INFLUENCER"
      email={user?.email ?? 'artist@example.com'}
      nav={nav}
      active="/artists/dashboard"
      title={isDemo ? 'VANTA' : (artist?.stageName ?? 'Artist')}
      subtitle="GZ_ARTIST / DATES, ASSETS, PAYOUTS — FEE IS YOURS"
    >
      {isDemo && <DemoBanner />}

      <StatCards
        stats={[
          { label: 'Confirmed dates', value: String(isDemo ? 2 : 0).padStart(2, '0'), hint: 'next 90 days' },
          { label: 'Paid to date', value: formatMoney(paidTotal), hint: 'settled' },
          { label: 'Pending payout', value: formatMoney(pendingTotal), hint: 'within 30 days' },
          { label: 'Open assets', value: String(openDeliverables).padStart(2, '0'), hint: 'to submit' },
        ]}
      />

      <div className="mt-8 grid gap-6 lg:grid-cols-[1.5fr_1fr]">
        <section>
          <div className="flex items-center justify-between border-b border-white/15 pb-2">
            <h2 className="font-mono text-[10px] uppercase tracking-[0.18em] text-acid">GZ_DATES</h2>
            <span className="font-mono text-[9px] uppercase tracking-[0.14em] text-concrete">CONTRACTED</span>
          </div>
          <div className="mt-3 border border-white/15">
            {dates.length === 0 ? (
              <p className="p-5 text-[13px] text-industrial">No confirmed dates. The desk will send matches.</p>
            ) : (
              <ul className="divide-y divide-white/10">
                {dates.map((d) => (
                  <li key={d.id} className="flex flex-wrap items-center justify-between gap-3 p-4">
                    <div>
                      <p className="font-sans text-[13px] font-bold uppercase tracking-[-0.01em] text-offwhite">
                        {d.title}
                      </p>
                      <p className="mt-0.5 font-mono text-[9px] uppercase tracking-[0.12em] text-concrete">
                        {d.venue} · {formatDate(d.date)}
                      </p>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className="font-mono text-[11px] tabular-nums text-offwhite">
                        {formatMoney(Math.round(d.fee / d.artists.length))}
                      </span>
                      <StatusBadge status={d.status} />
                    </div>
                  </li>
                ))}
              </ul>
            )}
          </div>

          <div className="mt-6 flex items-center justify-between border-b border-white/15 pb-2">
            <h2 className="font-mono text-[10px] uppercase tracking-[0.18em] text-acid">GZ_ASSETS</h2>
            <Link href="/artists/dashboard/deliverables" className="font-mono text-[10px] uppercase tracking-[0.14em] text-industrial hover:text-acid">
              All →
            </Link>
          </div>
          <ul className="mt-3 divide-y divide-white/10 border border-white/15">
            {(isDemo ? demoDeliverables : []).slice(0, 3).map((d) => (
              <li key={d.id} className="flex flex-wrap items-center justify-between gap-3 p-4">
                <div>
                  <p className="font-sans text-[13px] font-semibold text-offwhite">{d.type}</p>
                  <p className="mt-0.5 font-mono text-[9px] uppercase tracking-[0.12em] text-concrete">
                    {d.platform} · DUE {formatDate(d.dueDate)}
                  </p>
                </div>
                <StatusBadge status={d.status} />
              </li>
            ))}
          </ul>
        </section>

        <aside className="space-y-3">
          <div className="border border-white/15 p-5">
            <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-acid">GZ_TERMS</p>
            <ul className="mt-3 space-y-2">
              {artistPlan.points.slice(0, 4).map((p) => (
                <li key={p} className="flex items-start gap-2 text-[12px] leading-relaxed text-industrial">
                  <span className="mt-1.5 h-1 w-1 shrink-0 bg-acid" aria-hidden="true" />
                  {p}
                </li>
              ))}
            </ul>
            <p className="mt-4 border-t border-white/15 pt-3 font-mono text-[9px] uppercase leading-relaxed tracking-[0.12em] text-offwhite">
              {artistPlan.commissionNote}
            </p>
          </div>

          <div className="border border-white/15 p-5">
            <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-acid">GZ_PAYOUTS</p>
            <ul className="mt-3 divide-y divide-white/10">
              {payouts.map((p) => (
                <li key={p.id} className="flex items-center justify-between gap-2 py-2">
                  <div>
                    <p className="font-mono text-[10px] tracking-[0.08em] text-industrial">{p.code}</p>
                    <p className="font-mono text-[9px] uppercase tracking-[0.1em] text-concrete">
                      {p.paidAt ? formatDate(p.paidAt) : 'PENDING'}
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="font-mono text-[11px] tabular-nums text-offwhite">{formatMoney(p.amount)}</p>
                    <StatusBadge status={p.status} />
                  </div>
                </li>
              ))}
            </ul>
            <Link href="/artists/dashboard/payouts" className="mt-3 inline-block font-mono text-[10px] uppercase tracking-[0.14em] text-acid hover:text-offwhite">
              Payout detail →
            </Link>
          </div>

          <div className="border border-acid bg-acid p-5 text-void">
            <p className="font-sans text-base font-black uppercase leading-tight tracking-[-0.01em]">
              Update your rate card?
            </p>
            <p className="mt-1.5 text-[13px] leading-relaxed text-void/80">
              Email the desk with a new floor and we will re-quote your dates.
            </p>
            <a
              href="mailto:artists@gatezero.co?subject=Rate%20card%20update"
              className="mt-3 inline-flex h-10 items-center border border-void bg-void px-3 font-mono text-[10px] uppercase tracking-[0.14em] text-acid hover:bg-transparent hover:text-void"
            >
              Email the desk ↗
            </a>
          </div>
        </aside>
      </div>
    </DashboardShell>
  );
}
