import Link from 'next/link';
import { DashboardShell, DemoBanner, StatCards, StatusBadge } from '@/components/dashboard/shell';
import { getSessionUser } from '@/lib/auth';
import { prisma, safeQuery, hasDatabase } from '@/lib/db';
import { demoBookings } from '@/lib/demo';
import { formatDate, formatMoney } from '@/lib/utils';

export const dynamic = 'force-dynamic';
export const metadata = { title: 'Bookings', robots: { index: false, follow: false } };

const nav = [
  { href: '/clients/dashboard', label: 'Overview' },
  { href: '/clients/dashboard/campaigns', label: 'Bookings' },
  { href: '/clients/dashboard/deliverables', label: 'Deliverables' },
  { href: '/clients/dashboard/invoices', label: 'Invoices' },
];

export default async function BookingsPage() {
  const user = await getSessionUser();

  const bookings = await safeQuery(
    async () => {
      const brand = await prisma.brand.findUnique({ where: { userId: user?.id ?? '' } });
      if (!brand) return null;
      return prisma.campaign.findMany({ where: { brandId: brand.id }, orderBy: { startDate: 'desc' } });
    },
    null
  );

  const isDemo = !hasDatabase || !bookings;
  const rows = isDemo
    ? demoBookings.map((b) => ({ ...b }))
    : bookings!.map((c) => ({
        id: c.id,
        code: c.id.slice(0, 8).toUpperCase(),
        title: c.title,
        venue: c.description ?? '—',
        status: c.status,
        fee: Number(c.budget ?? 0),
        date: c.startDate ? c.startDate.toISOString() : '',
        artists: [] as string[],
        ticketsSold: 0,
        capacity: 0,
      }));

  const committed = rows.reduce((s, r) => s + r.fee, 0);
  const confirmed = rows.filter((r) => r.status === 'CONFIRMED' || r.status === 'ACTIVE').length;

  return (
    <DashboardShell
      role="BRAND"
      email={user?.email ?? 'booker@tunnels.example'}
      nav={nav}
      active="/clients/dashboard/campaigns"
      title="Bookings"
      subtitle="GZ_BOOKINGS / EVERY DATE, HOLD AND CONTRACT"
    >
      {isDemo && <DemoBanner />}

      <StatCards
        stats={[
          { label: 'Total dates', value: String(rows.length).padStart(2, '0') },
          { label: 'Confirmed', value: String(confirmed).padStart(2, '0'), hint: 'contract signed' },
          { label: 'Committed', value: formatMoney(committed), hint: 'artist fees' },
          { label: 'Avg per night', value: formatMoney(Math.round(committed / Math.max(rows.length, 1))) },
        ]}
      />

      <div className="mt-8 flex flex-wrap items-center justify-between gap-3 border-b border-white/15 pb-2">
        <h2 className="font-mono text-[10px] uppercase tracking-[0.18em] text-acid">GZ_ALL_DATES</h2>
        <Link
          href="/book"
          className="font-mono text-[10px] uppercase tracking-[0.14em] text-industrial hover:text-acid"
        >
          + Request a date
        </Link>
      </div>

      <div className="mt-3 overflow-x-auto border border-white/15">
        <table className="w-full text-left">
          <thead className="border-b border-white/15">
            <tr>
              {['REF', 'NIGHT', 'VENUE', 'DATE', 'ARTISTS', 'TICKETS', 'STATUS', 'FEE'].map((h) => (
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
                <td className="px-3 py-3.5 text-[12px] text-industrial">{row.venue}</td>
                <td className="whitespace-nowrap px-3 py-3.5 font-mono text-[11px] tabular-nums text-industrial">
                  {formatDate(row.date)}
                </td>
                <td className="px-3 py-3.5">
                  {row.artists.length > 0 ? (
                    <div className="flex flex-wrap gap-1">
                      {row.artists.slice(0, 3).map((a) => (
                        <span key={a} className="border border-white/15 px-1.5 py-0.5 font-mono text-[9px] uppercase tracking-[0.1em] text-industrial">
                          {a}
                        </span>
                      ))}
                    </div>
                  ) : (
                    <span className="font-mono text-[10px] text-concrete">—</span>
                  )}
                </td>
                <td className="whitespace-nowrap px-3 py-3.5 font-mono text-[11px] tabular-nums text-industrial">
                  {row.capacity ? `${row.ticketsSold}/${row.capacity}` : '—'}
                </td>
                <td className="px-3 py-3.5">
                  <StatusBadge status={row.status} />
                </td>
                <td className="whitespace-nowrap px-3 py-3.5 font-mono text-[11px] tabular-nums text-offwhite">
                  {formatMoney(row.fee)}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <p className="mt-3 font-mono text-[9px] uppercase tracking-[0.12em] text-concrete">
        HOLDS EXPIRE AUTOMATICALLY · A DATE IS CONFIRMED ONLY WHEN THE CONTRACT IS SIGNED
      </p>
    </DashboardShell>
  );
}
