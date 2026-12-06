import Link from 'next/link';
import type { Metadata } from 'next';
import { prisma, safeQuery } from '@/lib/db';
import { getSessionUser } from '@/lib/auth';
import { Badge, statusVariant } from '@/components/ui/badge';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { DashboardShell, DemoBanner } from '@/components/dashboard/shell';
import { demoCampaigns } from '@/lib/demo';
import { formatDate, formatMoney } from '@/lib/utils';

export const dynamic = 'force-dynamic';
export const metadata: Metadata = { title: 'Campaigns', robots: { index: false, follow: false } };

const nav = [
  { href: '/brands/dashboard', label: 'Overview' },
  { href: '/brands/dashboard/campaigns', label: 'Campaigns' },
  { href: '/brands/dashboard/deliverables', label: 'Deliverables' },
  { href: '/brands/dashboard/invoices', label: 'Invoices' },
  { href: '/influencers', label: 'Browse roster' },
];

export default async function BrandCampaignsPage() {
  const user = await getSessionUser();
  const brand = await safeQuery(async () => {
    if (!user) return null;
    return prisma.brand.findUnique({
      where: { userId: user.id },
      include: {
        campaigns: {
          orderBy: { createdAt: 'desc' },
          include: { _count: { select: { deliverables: true } } },
        },
      },
    });
  }, null);

  const campaigns = brand
    ? brand.campaigns.map((c) => ({
        id: c.id,
        title: c.title,
        status: c.status,
        budget: Number(c.budget),
        startDate: c.startDate?.toISOString() ?? null,
        endDate: c.endDate?.toISOString() ?? null,
        deliverables: c._count.deliverables,
      }))
    : demoCampaigns.map((c) => ({
        id: c.id,
        title: c.title,
        status: c.status,
        budget: c.budget,
        startDate: c.startDate,
        endDate: c.endDate,
        deliverables: c.deliverables,
      }));

  return (
    <DashboardShell
      role="BRAND"
      email={user?.email ?? 'demo@brand.example'}
      nav={nav}
      active="/brands/dashboard/campaigns"
      title="Campaigns"
      subtitle="Every campaign, its budget and how many deliverables are outstanding."
    >
      {!brand && <DemoBanner />}
      <div className="mb-5 flex justify-end">
        <Link
          href="/brief"
          className="rounded-lg bg-slate-900 px-4 py-2.5 text-sm font-semibold text-white hover:bg-slate-800"
        >
          New campaign brief
        </Link>
      </div>
      <div className="rounded-2xl border border-slate-200 bg-white">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Campaign</TableHead>
              <TableHead>Status</TableHead>
              <TableHead>Budget</TableHead>
              <TableHead>Window</TableHead>
              <TableHead>Deliverables</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {campaigns.map((campaign) => (
              <TableRow key={campaign.id}>
                <TableCell className="font-medium text-slate-900">{campaign.title}</TableCell>
                <TableCell>
                  <Badge variant={statusVariant(campaign.status)}>{campaign.status}</Badge>
                </TableCell>
                <TableCell>{formatMoney(campaign.budget)}</TableCell>
                <TableCell className="text-sm text-slate-600">
                  {formatDate(campaign.startDate)} – {formatDate(campaign.endDate)}
                </TableCell>
                <TableCell className="text-slate-600">{campaign.deliverables}</TableCell>
              </TableRow>
            ))}
            {campaigns.length === 0 && (
              <TableRow>
                <TableCell colSpan={5} className="py-10 text-center text-slate-500">
                  No campaigns yet.
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </div>
    </DashboardShell>
  );
}
