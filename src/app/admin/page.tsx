import { prisma } from '@/lib/db';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';
import { redirect } from 'next/navigation';
import { formatCurrency } from '@/lib/validations';
import { Button } from '@/components/ui/button';
import { Table, TableHeader, TableBody, TableRow, TableHead, TableCell } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';

export const dynamic = 'force-dynamic';

async function getAdminStats() {
  const [users, influencers, brands, campaigns, invoices, payouts, commissions] = await Promise.all([
    prisma.user.count(),
    prisma.influencer.count(),
    prisma.brand.count(),
    prisma.campaign.count(),
    prisma.invoice.aggregate({ _sum: { total: true }, _avg: { total: true } }),
    prisma.payout.aggregate({ _sum: { amount: true } }),
    prisma.commission.aggregate({ _sum: { amount: true } }),
  ]);

  const totalRevenue = Number(invoices._sum.total || 0);
  const totalCommission = Number(commissions._sum.amount || 0);
  const totalPayouts = Number(payouts._sum.amount || 0);

  return {
    users,
    influencers,
    brands,
    campaigns,
    totalRevenue,
    totalCommission,
    totalPayouts,
    netRevenue: totalRevenue - totalPayouts,
  };
}

export default async function AdminPage() {
  const session = await getServerSession(authOptions);
  if (!session || (session.user as any).role !== 'ADMIN') {
    redirect('/login');
  }

  const stats = await getAdminStats();

  const recentUsers = await prisma.user.findMany({
    include: { brand: true, influencer: true },
    orderBy: { createdAt: 'desc' },
    take: 10,
  });

  const recentCampaigns = await prisma.campaign.findMany({
    include: { brand: true, _count: { select: { deliverables: true } } },
    orderBy: { createdAt: 'desc' },
    take: 10,
  });

  const roleBadge = (role: string) => {
    const variants: Record<string, string> = {
      ADMIN: 'bg-purple-100 text-purple-700',
      BRAND: 'bg-blue-100 text-blue-700',
      INFLUENCER: 'bg-green-100 text-green-700',
    };
    return <Badge variant="outline" className={variants[role]}>
      {role}
    </Badge>;
  };

  const campaignStatusBadge = (status: string) => {
    const variants: Record<string, string> = {
      DRAFT: 'bg-slate-100 text-slate-600',
      ACTIVE: 'bg-green-100 text-green-700',
      COMPLETED: 'bg-blue-100 text-blue-700',
      CANCELLED: 'bg-red-100 text-red-700',
    };
    return <Badge variant="outline" className={variants[status]}>
      {status}
    </Badge>;
  };

  return (
    <div className="min-h-screen bg-slate-50">
      <nav className="border-b border-slate-200 bg-white sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-purple-600 rounded-lg flex items-center justify-center text-white font-bold">
                IA
              </div>
              <span className="font-bold text-xl tracking-tight">Influence<span className="text-purple-600">Agency</span></span>
            </div>
            <div className="hidden md:flex items-center gap-6">
              <a href="/admin" className="text-sm font-medium text-purple-600">Admin Dashboard</a>
              <a href="/influencers" className="text-sm font-medium text-slate-600 hover:text-sky-600 transition">Talent</a>
              <a href="/campaigns" className="text-sm font-medium text-slate-600 hover:text-sky-600 transition">Campaigns</a>
            </div>
            <div className="flex items-center gap-3">
              <span className="text-sm text-slate-600">{session.user.name}</span>
              <span className="text-xs bg-purple-100 text-purple-600 px-2 py-1 rounded-full font-medium">ADMIN</span>
            </div>
          </div>
        </div>
      </nav>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h1 className="text-2xl font-bold text-slate-900">Admin Dashboard</h1>
          <p className="text-slate-600 mt-1">Platform overview, user management, and financial tracking</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-6 gap-6 mb-8">
          <div className="bg-white rounded-xl border border-slate-200 p-6 shadow-sm">
            <div className="text-slate-500 text-sm font-medium mb-1">Total Users</div>
            <div className="text-2xl font-bold text-slate-900">{stats.users}</div>
          </div>
          <div className="bg-white rounded-xl border border-slate-200 p-6 shadow-sm">
            <div className="text-slate-500 text-sm font-medium mb-1">Influencers</div>
            <div className="text-2xl font-bold text-slate-900">{stats.influencers}</div>
          </div>
          <div className="bg-white rounded-xl border border-slate-200 p-6 shadow-sm">
            <div className="text-slate-500 text-sm font-medium mb-1">Brands</div>
            <div className="text-2xl font-bold text-slate-900">{stats.brands}</div>
          </div>
          <div className="bg-white rounded-xl border border-slate-200 p-6 shadow-sm">
            <div className="text-slate-500 text-sm font-medium mb-1">Campaigns</div>
            <div className="text-2xl font-bold text-slate-900">{stats.campaigns}</div>
          </div>
          <div className="bg-white rounded-xl border border-slate-200 p-6 shadow-sm">
            <div className="text-slate-500 text-sm font-medium mb-1">Platform Revenue</div>
            <div className="text-2xl font-bold text-slate-900">{formatCurrency(stats.totalRevenue)}</div>
          </div>
          <div className="bg-white rounded-xl border border-slate-200 p-6 shadow-sm">
            <div className="text-slate-500 text-sm font-medium mb-1">Agency Commission</div>
            <div className="text-2xl font-bold text-slate-900">{formatCurrency(stats.totalCommission)}</div>
          </div>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="bg-white rounded-xl border border-slate-200 p-6 shadow-sm">
            <h2 className="text-lg font-bold text-slate-900 mb-6">Financial Summary</h2>
            <div className="space-y-4 text-sm">
              <div className="flex justify-between border-b border-slate-100 pb-2">
                <span className="text-slate-600">Total Revenue</span>
                <span className="font-medium text-slate-900">{formatCurrency(stats.totalRevenue)}</span>
              </div>
              <div className="flex justify-between border-b border-slate-100 pb-2">
                <span className="text-slate-600">Total Payouts to Influencers</span>
                <span className="font-medium text-slate-900">{formatCurrency(stats.totalPayouts)}</span>
              </div>
              <div className="flex justify-between border-b border-slate-100 pb-2">
                <span className="text-slate-600">Agency Commission Retained</span>
                <span className="font-medium text-slate-900">{formatCurrency(stats.totalCommission)}</span>
              </div>
              <div className="flex justify-between pt-2">
                <span className="text-slate-600">Net Platform Revenue</span>
                <span className="font-medium text-slate-900">{formatCurrency(stats.netRevenue)}</span>
              </div>
            </div>
          </div>
          <div className="bg-white rounded-xl border border-slate-200 p-6 shadow-sm">
            <h2 className="text-lg font-bold text-slate-900 mb-6">Recent Users</h2>
            <div className="overflow-hidden">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead className="px-4 py-3 text-sm font-semibold text-slate-600">Name</TableHead>
                    <TableHead className="px-4 py-3 text-sm font-semibold text-slate-600">Email</TableHead>
                    <TableHead className="px-4 py-3 text-sm font-semibold text-slate-600">Role</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {recentUsers.map((user) => (
                    <TableRow key={user.id} className="border-b border-slate-50 hover:bg-slate-50 transition">
                      <TableCell className="px-4 py-4 font-medium text-slate-900">
                        {user.name || 'No name'}
                      </TableCell>
                      <TableCell className="px-4 py-4 text-sm text-slate-600">{user.email}</TableCell>
                      <TableCell className="px-4 py-4">{roleBadge(user.role)}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          </div>
          <div className="bg-white rounded-xl border border-slate-200 p-6 shadow-sm">
            <h2 className="text-lg font-bold text-slate-900 mb-6">Recent Campaigns</h2>
            <div className="overflow-hidden">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead className="px-4 py-3 text-sm font-semibold text-slate-600">Campaign</TableHead>
                    <TableHead className="px-4 py-3 text-sm font-semibold text-slate-600">Brand</TableHead>
                    <TableHead className="px-4 py-3 text-sm font-semibold text-slate-600">Status</TableHead>
                    <TableHead className="px-4 py-3 text-sm font-semibold text-slate-600 text-right">Budget</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {recentCampaigns.map((campaign) => (
                    <TableRow key={campaign.id} className="border-b border-slate-50 hover:bg-slate-50 transition">
                      <TableCell className="px-4 py-4 font-medium text-slate-900">
                        {campaign.title}
                      </TableCell>
                      <TableCell className="px-4 py-4 text-sm text-slate-600">{campaign.brand.companyName}</TableCell>
                      <TableCell className="px-4 py-4">{campaignStatusBadge(campaign.status)}</TableCell>
                      <TableCell className="px-4 py-4 text-right text-sm font-medium text-slate-900">
                        {formatCurrency(Number(campaign.budget))}
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}