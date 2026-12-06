import { DashboardShell, DemoBanner, StatCards, StatusBadge } from '@/components/dashboard/shell';
import { getSessionUser } from '@/lib/auth';
import { prisma, safeQuery, hasDatabase } from '@/lib/db';
import { demoInvoices } from '@/lib/demo';
import { formatDate, formatMoney } from '@/lib/utils';
import { commission, site } from '@/lib/site';

export const dynamic = 'force-dynamic';
export const metadata = { title: 'Invoices', robots: { index: false, follow: false } };

type InvoiceRecord = {
  id: string;
  invoiceNumber: string;
  status: string;
  subtotal: unknown;
  total: unknown;
  tax: unknown;
  dueDate: Date | null;
  campaign: { title: string } | null;
};

const nav = [
  { href: '/brands/dashboard', label: 'Overview' },
  { href: '/brands/dashboard/campaigns', label: 'Bookings' },
  { href: '/brands/dashboard/deliverables', label: 'Deliverables' },
  { href: '/brands/dashboard/invoices', label: 'Invoices' },
  { href: '/shortlist', label: 'Shortlist' },
  { href: '/planner', label: 'Planner' },
];

export default async function ClientInvoicesPage() {
  const user = await getSessionUser();

  const invoices = await safeQuery(
    async () => {
      const brand = await prisma.brand.findUnique({ where: { userId: user?.id ?? '' } });
      if (!brand) return null;
      return (await prisma.invoice.findMany({
        where: { brandId: brand.id },
        include: { campaign: true },
        orderBy: { createdAt: 'desc' },
      })) as unknown as InvoiceRecord[];
    },
    null
  );

  const isDemo = !hasDatabase || !invoices;
  const rows = isDemo
    ? demoInvoices.map((i) => ({
        id: i.id,
        code: i.code,
        campaign: i.campaign,
        status: i.status,
        creatorFees: i.creatorFees,
        commission: i.commission,
        plan: i.plan,
        total: i.total,
        dueDate: i.dueDate,
      }))
    : invoices!.map((i) => ({
        id: i.id,
        code: i.invoiceNumber,
        campaign: i.campaign?.title ?? 'Consolidated',
        status: i.status,
        creatorFees: Number(i.subtotal),
        commission: Number(i.total) - Number(i.subtotal) - Number(i.tax),
        plan: 0,
        total: Number(i.total),
        dueDate: i.dueDate ? i.dueDate.toISOString() : '',
      }));

  const paid = rows.filter((r) => r.status === 'PAID');
  const open = rows.filter((r) => r.status !== 'PAID' && r.status !== 'CANCELLED');
  const paidTotal = paid.reduce((s, r) => s + r.total, 0);
  const openTotal = open.reduce((s, r) => s + r.total, 0);

  return (
    <DashboardShell
      role="BRAND"
      email={user?.email ?? 'brand@nocturne.example'}
      nav={nav}
      active="/brands/dashboard/invoices"
      title="Invoices"
      subtitle={`GZ_FINANCE / ONE INVOICE PER BOOKING · ${site.name}`}
    >
      {isDemo && <DemoBanner />}

      <StatCards
        stats={[
          { label: 'Invoices', value: String(rows.length).padStart(2, '0') },
          { label: 'Paid', value: formatMoney(paidTotal), hint: `${paid.length} settled` },
          { label: 'Outstanding', value: formatMoney(openTotal), hint: `${open.length} open` },
          { label: 'Commission', value: `${commission.agency * 100}%`, hint: 'itemised per line' },
        ]}
      />

      <div className="mt-8 flex items-center justify-between border-b border-white/15 pb-2">
        <h2 className="font-mono text-[10px] uppercase tracking-[0.18em] text-acid">GZ_INVOICES</h2>
        <span className="font-mono text-[9px] uppercase tracking-[0.14em] text-concrete">
          {commission.paymentTerms}-DAY TERMS
        </span>
      </div>

      <div className="mt-3 overflow-x-auto border border-white/15">
        <table className="w-full text-left">
          <thead className="border-b border-white/15">
            <tr>
              {['INVOICE', 'CAMPAIGN', 'CREATOR FEES', 'COMMISSION', 'PLAN', 'DUE', 'STATUS', 'TOTAL'].map((h) => (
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
                <td className="px-3 py-3.5 text-[12px] text-industrial">{row.campaign}</td>
                <td className="whitespace-nowrap px-3 py-3.5 font-mono text-[11px] tabular-nums text-industrial">
                  {formatMoney(row.creatorFees)}
                </td>
                <td className="whitespace-nowrap px-3 py-3.5 font-mono text-[11px] tabular-nums text-industrial">
                  {formatMoney(row.commission)}
                </td>
                <td className="whitespace-nowrap px-3 py-3.5 font-mono text-[11px] tabular-nums text-industrial">
                  {row.plan ? formatMoney(row.plan) : '—'}
                </td>
                <td className="whitespace-nowrap px-3 py-3.5 font-mono text-[11px] tabular-nums text-industrial">
                  {formatDate(row.dueDate)}
                </td>
                <td className="px-3 py-3.5">
                  <StatusBadge status={row.status} />
                </td>
                <td className="whitespace-nowrap px-3 py-3.5 font-mono text-[11px] font-semibold tabular-nums text-offwhite">
                  {formatMoney(row.total)}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="mt-4 grid gap-px border border-white/15 bg-white/15 sm:grid-cols-3">
        {[
          ['CREATOR FEES', 'Paid to the creator in full'],
          [`COMMISSION ${commission.agency * 100}%`, 'Charged to the brand, itemised'],
          ['TRAVEL + RIDER', 'At cost, quoted up front'],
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
