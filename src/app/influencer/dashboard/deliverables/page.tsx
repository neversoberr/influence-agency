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
  { href: '/influencer/dashboard', label: 'Overview' },
  { href: '/influencer/dashboard/deliverables', label: 'Deliverables' },
  { href: '/influencer/dashboard/payouts', label: 'Payouts' },
  { href: '/creators/apply', label: 'Profile & listing' },
];

export default async function CreatorDeliverablesPage() {
  const user = await getSessionUser();
  const items = await safeQuery(async () => {
    if (!user) return null;
    const influencer = await prisma.influencer.findUnique({ where: { userId: user.id } });
    if (!influencer) return null;
    return prisma.campaignDeliverable.findMany({
      where: { influencerId: influencer.id },
      include: { campaign: { include: { brand: true } } },
      orderBy: { dueDate: 'asc' },
    });
  }, null);

  const rows = items
    ? items.map((d) => ({
        id: d.id,
        type: d.type,
        campaign: d.campaign.title,
        brand: d.campaign.brand.companyName,
        platform: platformLabels[d.platform] ?? d.platform,
        status: d.status,
        dueDate: d.dueDate?.toISOString() ?? null,
        feedback: d.feedback,
      }))
    : demoDeliverables.map((d) => ({
        id: d.id,
        type: d.type,
        campaign: d.campaign,
        brand: 'Sample Brand Co.',
        platform: d.platform,
        status: d.status,
        dueDate: d.dueDate,
        feedback: null,
      }));

  return (
    <DashboardShell
      role="INFLUENCER"
      email={user?.email ?? 'creator@example.com'}
      nav={nav}
      active="/influencer/dashboard/deliverables"
      title="Deliverables"
      subtitle="What is due, what is in review, and any feedback that needs action."
    >
      {!items && <DemoBanner />}
      <div className="rounded-2xl border border-slate-200 bg-white">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Deliverable</TableHead>
              <TableHead>Brand</TableHead>
              <TableHead>Platform</TableHead>
              <TableHead>Due</TableHead>
              <TableHead>Status</TableHead>
              <TableHead>Feedback</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {rows.map((d) => (
              <TableRow key={d.id}>
                <TableCell>
                  <p className="font-medium text-slate-900">{d.type}</p>
                  <p className="text-xs text-slate-500">{d.campaign}</p>
                </TableCell>
                <TableCell className="text-slate-700">{d.brand}</TableCell>
                <TableCell className="text-slate-600">{d.platform}</TableCell>
                <TableCell className="text-sm text-slate-600">{formatDate(d.dueDate)}</TableCell>
                <TableCell>
                  <Badge variant={statusVariant(d.status)}>{d.status.replace('_', ' ')}</Badge>
                </TableCell>
                <TableCell className="max-w-xs text-sm text-slate-600">{d.feedback ?? '—'}</TableCell>
              </TableRow>
            ))}
            {rows.length === 0 && (
              <TableRow>
                <TableCell colSpan={6} className="py-10 text-center text-slate-500">
                  No deliverables yet.
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </div>
      <p className="mt-4 text-sm text-slate-500">
        Submit the live link once the content is published. Payout is released after brand approval.
      </p>
    </DashboardShell>
  );
}
