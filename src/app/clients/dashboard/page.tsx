import Link from 'next/link';
import { DashboardShell, DemoBanner, StatCards, StatusBadge } from '@/components/dashboard/shell';
import { getSessionUser } from '@/lib/auth';
import { safeQuery, prisma, hasDatabase } from '@/lib/db';
import { demoBookings, demoInvoices, demoDeliverables } from '@/lib/demo';
import { formatDate, formatMoney } from '@/lib/utils';
import { commission, site } from '@/lib/site';

export const dynamic = 'force-dynamic';
export const metadata = { title: 'Booker workspace', robots: { index: false, follow: false } };

const nav = [
  { href: '/clients/dashboard', label: 'Overview' },
  { href: '/clients/dashboard/campaigns', label: 'Bookings' },
  { href: '/clients/dashboard/deliverables', label: 'Deliverables' },
  { href: '/clients/dashboard/invoices', label: 'Invoices' },
];

export default async function ClientDashboardPage() {
  const user = await getSessionUser();

  const bookings = await safeQuery(
    async () => {
      const brand = await prisma.brand.findUnique({ where: { userId: user?.id ?? '' } });
      if (!brand) return null;
      return prisma.campaign.findMany({
        where: { brandId: brand.id },
        orderBy: { startDate: 'desc' },
        take: 5,
      });
    },
    null
  );

  const isDemo = !hasDatabase || !bookings;
  const rows = isDemo
    ? demoBookings.map((b) => ({
        id: b.id,
        code: b.code,
        title: b.title,
        venue: b.venue,
        status: b.status,
        fee: b.fee,
        date: b.date,
        artists: b.artists,
      }))
    : bookings!.map((c) => ({
        id: c.id,
        code: c.id.slice(0, 8).toUpperCase(),
        title: c.title,
        venue: c.description ?? '—',
        status: c.status,
        fee: Number(c.budget ?? 0),
        date: c.startDate ? c.startDate.toISOString() : '',
        artists: [],
      }));

  const confirmed = rows.filter((r) => r.status === 'CONFIRMED' || r.status === 'ACTIVE').length;
  const totalSpend = rows.reduce((s, r) => s + r.fee, 0);
  const openDeliverables = (isDemo ? demoDeliverables : []).filter(
    (d) => d.status !== 'APPROVED' && d.status !== 'REJECTED'
  ).length;
  const outstanding = (isDemo ? demoInvoices : []).filter((i) => i.status === 'SENT' || i.status === 'DRAFT');

  return (
    <DashboardShell
      role="BRAND"
      email={user?.email ?? 'booker@tunnels.example'}
      nav={nav}
      active="/clients/dashboard"
      title="Booker overview"
      subtitle={`GZ_CLIENT / ${site.name} — CONTRACTED DATES, DELIVERABLES, ONE INVOICE`}
    >
      {isDemo && <DemoBanner />}

      <StatCards
        stats={[
          { label: 'Confirmed dates', value: String(confirmed).padStart(2, '0'), hint: 'this quarter' },
          { label: 'Committed spend', value: formatMoney(totalSpend), hint: 'artist fees' },
          { label: 'Open deliverables', value: String(openDeliverables).padStart(2, '0'), hint: 'awaiting approval' },
          {
            label: 'Commission rate',
            value: `${commission.agency * 100}%`,
            hint: 'charged to booker',
          },
        ]}
      />

      <div className="mt-8 grid gap-6 lg:grid-cols-[1.5fr_1fr]">
        <section>
          <div className="flex items-center justify-between border-b border-white/15 pb-2">
            <h2 className="font-mono text-[10px] uppercase tracking-[0.18em] text-acid">GZ_DATES</h2>
            <Link href="/clients/dashboard/campaigns" className="font-mono text-[10px] uppercase tracking-[0.14em] text-industrial hover:text-acid">
              All bookings →
            </Link>
          </div>
          <div className="mt-3 overflow-x-auto border border-white/15">
            <table className="w-full text-left">
              <thead className="border-b border-white/15">
                <tr>
                  {['REF', 'NIGHT', 'DATE', 'STATUS', 'FEE'].map((h) => (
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
                      <p className="font-mono text-[9px] uppercase tracking-[0.1em] text-concrete">{row.venue}</p>
                    </td>
                    <td className="whitespace-nowrap px-3 py-3 font-mono text-[11px] tabular-nums text-industrial">
                      {formatDate(row.date)}
                    </td>
                    <td className="px-3 py-3">
                      <StatusBadge status={row.status} />
                    </td>
                    <td className="whitespace-nowrap px-3 py-3 font-mono text-[11px] tabular-nums text-offwhite">
                      {formatMoney(row.fee)}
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
              TUNNELS — all night
            </p>
            <p className="mt-1 font-mono text-[10px] uppercase tracking-[0.12em] text-concrete">
              14.03.26 · TUNNELS ARCH, LONDON
            </p>
            <ul className="mt-4 space-y-1.5 border-t border-white/15 pt-3">
              <li className="flex justify-between font-mono text-[10px] uppercase tracking-[0.1em] text-industrial">
                <span>ARTISTS</span>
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
              href="/clients/dashboard/invoices"
              className="mt-3 inline-block font-mono text-[10px] uppercase tracking-[0.14em] text-acid hover:text-offwhite"
            >
              Open invoices →
            </Link>
          </div>

          <div className="border border-acid bg-acid p-5 text-void">
            <p className="font-sans text-base font-black uppercase leading-tight tracking-[-0.01em]">
              Need another date?
            </p>
            <p className="mt-1.5 text-[13px] leading-relaxed text-void/80">
              Send it through the desk and we shortlist in 48 hours.
            </p>
            <Link
              href="/book"
              className="mt-3 inline-flex h-10 items-center border border-void bg-void px-3 font-mono text-[10px] uppercase tracking-[0.14em] text-acid hover:bg-transparent hover:text-void"
            >
              Request a date ↗
            </Link>
          </div>
        </aside>
      </div>
    </DashboardShell>
  );
}
