import type { Metadata } from 'next';
import { prisma, safeQuery } from '@/lib/db';
import { getSessionUser } from '@/lib/auth';
import { Badge, statusVariant } from '@/components/ui/badge';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { DashboardShell, DemoBanner } from '@/components/dashboard/shell';
import { demoDeliverables } from '@/lib/demo';
import { formatDate } from '@/lib/utils';
import { platformLabels } from '@/lib/constants';

export const dynamic = 'force-dynamic';
export const metadata: Metadata = { title: 'Deliverables', robots: { index: false, follow: false } };

const nav = [
  { href: '/brands/dashboard', label: 'Overview' },
  { href: '/brands/dashboard/campaigns', label: 'Campaigns' },
  { href: '/brands/dashboard/deliverables', label: 'Deliverables' },
  { href: '/brands/dashboard/invoices', label: 'Invoices' },
  { href: '/influencers', label: 'Browse roster' },
];

export default async function BrandDeliverablesPage() {
  const user = await getSessionUser();
  const items = await safeQuery(async () => {
    if (!user) return null;
    const brand = await prisma.brand.findUnique({ where: { userId: user.id } });
    if (!brand) return null;
    return prisma.campaignDeliverable.findMany({
      where: { campaign: { brandId: brand.id } },
      include: { campaign: true, influencer: true },
      orderBy: { dueDate: 'asc' },
    });
  }, null);

  const deliverables = items
    ? items.map((d) => ({
        id: d.id,
        campaign: d.campaign.title,
        creator: d.influencer.stageName,
        platform: platformLabels[d.platform] ?? d.platform,
        type: d.type,
        status: d.status,
        dueDate: d.dueDate?.toISOString() ?? null,
        submissionUrl: d.submissionUrl,
      }))
    : demoDeliverables;

  return (
    <DashboardShell
      role="BRAND"
      email={user?.email ?? 'demo@brand.example'}
      nav={nav}
      active="/brands/dashboard/deliverables"
      title="Deliverables"
      subtitle="Content waiting for review, approved content, and anything overdue."
    >
      {!items && <DemoBanner />}
      <div className="rounded-2xl border border-slate-200 bg-white">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Deliverable</TableHead>
              <TableHead>Creator</TableHead>
              <TableHead>Platform</TableHead>
              <TableHead>Due</TableHead>
              <TableHead>Status</TableHead>
              <TableHead>Link</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {deliverables.map((d) => (
              <TableRow key={d.id}>
                <TableCell>
                  <p className="font-medium text-slate-900">{d.type}</p>
                  <p className="text-xs text-slate-500">{d.campaign}</p>
                </TableCell>
                <TableCell className="text-slate-700">{d.creator}</TableCell>
                <TableCell className="text-slate-600">{d.platform}</TableCell>
                <TableCell className="text-sm text-slate-600">{formatDate(d.dueDate)}</TableCell>
                <TableCell>
                  <Badge variant={statusVariant(d.status)}>{d.status.replace('_', ' ')}</Badge>
                </TableCell>
                <TableCell>
                  {'submissionUrl' in d && d.submissionUrl ? (
                    <a href={d.submissionUrl} className="text-sm font-medium text-sky-700 hover:underline" target="_blank" rel="noreferrer">
                      View
                    </a>
                  ) : (
                    <span className="text-sm text-slate-400">—</span>
                  )}
                </TableCell>
              </TableRow>
            ))}
            {deliverables.length === 0 && (
              <TableRow>
                <TableCell colSpan={6} className="py-10 text-center text-slate-500">
                  No deliverables yet. They appear once a campaign is contracted.
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </div>
      <p className="mt-4 text-sm text-slate-500">
        Content is reviewed against the brief and disclosure rules before approval. Two revision
        rounds are included per deliverable.
      </p>
    </DashboardShell>
  );
}
