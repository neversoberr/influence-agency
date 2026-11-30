import { prisma } from '@/lib/db';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';
import { redirect } from 'next/navigation';
import { formatCurrency } from '@/lib/validations';
import { Button } from '@/components/ui/button';
import { Table, TableHeader, TableBody, TableRow, TableHead, TableCell } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';

export const dynamic = 'force-dynamic';

async function getInfluencerData(userId: string) {
  const influencer = await prisma.influencer.findUnique({
    where: { userId },
    include: {
      campaignDeliverables: {
        include: { campaign: { include: { brand: true } } },
        orderBy: { createdAt: 'desc' },
      },
      payouts: { orderBy: { createdAt: 'desc' }, take: 5 },
      commissions: { orderBy: { createdAt: 'desc' }, take: 5 },
    },
  });

  if (!influencer) redirect('/influencers');

  const totalEarned = influencer.payouts.reduce((sum, p) => sum + (p.status === 'COMPLETED' ? Number(p.amount) : 0), 0);
  const pendingPayouts = influencer.payouts.reduce((sum, p) => sum + (p.status === 'PENDING' ? Number(p.amount) : 0), 0);
  const totalCommission = influencer.commissions.reduce((sum, c) => sum + Number(c.amount), 0);

  return { influencer, totalEarned, pendingPayouts, totalCommission };
}

export default async function InfluencerDashboardPage() {
  const session = await getServerSession(authOptions);
  if (!session || (session.user as any).role !== 'INFLUENCER') {
    redirect('/login');
  }

  const { influencer, totalEarned, pendingPayouts, totalCommission } = await getInfluencerData((session.user as any).id);

  const deliverableStatusBadge = (status: string) => {
    const variants: Record<string, string> = {
      PENDING: 'bg-slate-100 text-slate-600',
      SUBMITTED: 'bg-blue-100 text-blue-700',
      APPROVED: 'bg-green-100 text-green-700',
      REVISION_REQUESTED: 'bg-yellow-100 text-yellow-700',
      REJECTED: 'bg-red-100 text-red-700',
    };
    return <Badge variant="outline" className={variants[status]}>
      {status.replace(/_/g, ' ')}
    </Badge>;
  };

  return (
    <div className="min-h-screen bg-slate-50">
      <nav className="border-b border-slate-200 bg-white sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-sky-500 rounded-lg flex items-center justify-center text-white font-bold">
                IA
              </div>
              <span className="font-bold text-xl tracking-tight">Influence<span className="text-sky-500">Agency</span></span>
            </div>
            <div className="hidden md:flex items-center gap-6">
              <a href="/influencer/dashboard" className="text-sm font-medium text-sky-600">Dashboard</a>
            </div>
            <div className="flex items-center gap-3">
              <span className="text-sm text-slate-600">{influencer.stageName}</span>
            </div>
          </div>
        </div>
      </nav>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h1 className="text-2xl font-bold text-slate-900">Creator Dashboard</h1>
          <p className="text-slate-600 mt-1">Manage your brand collaborations and track earnings</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <div className="bg-white rounded-xl border border-slate-200 p-6 shadow-sm">
            <div className="text-slate-500 text-sm font-medium mb-1">Total Earned</div>
            <div className="text-2xl font-bold text-slate-900">{formatCurrency(totalEarned)}</div>
          </div>
          <div className="bg-white rounded-xl border border-slate-200 p-6 shadow-sm">
            <div className="text-slate-500 text-sm font-medium mb-1">Pending Payouts</div>
            <div className="text-2xl font-bold text-slate-900">{formatCurrency(pendingPayouts)}</div>
          </div>
          <div className="bg-white rounded-xl border border-slate-200 p-6 shadow-sm">
            <div className="text-slate-500 text-sm font-medium mb-1">Agency Commission Paid</div>
            <div className="text-2xl font-bold text-slate-900">{formatCurrency(totalCommission)}</div>
          </div>
          <div className="bg-white rounded-xl border border-slate-200 p-6 shadow-sm">
            <div className="text-slate-500 text-sm font-medium mb-1">Active Deliverables</div>
            <div className="text-2xl font-bold text-slate-900">
              {influencer.campaignDeliverables.filter((d) => d.status === 'PENDING' || d.status === 'SUBMITTED').length}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}