import { prisma } from '@/lib/db';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';
import { redirect } from 'next/navigation';
import { formatCurrency } from '@/lib/validations';
import { Button } from '@/components/ui/button';
import { Table, TableHeader, TableBody, TableRow, TableHead, TableCell } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';

export const dynamic = 'force-dynamic';

async function getBrandData(userId: string) {
  const brand = await prisma.brand.findUnique({
    where: { userId },
    include: {
      campaigns: { orderBy: { createdAt: 'desc' } },
      invoices: { orderBy: { createdAt: 'desc' }, take: 5 },
      _count: { select: { campaigns: true, invoices: true } },
    },
  });

  if (!brand) redirect('/brands');

  const totalSpend = brand.invoices.reduce((sum, inv) => sum + Number(inv.total), 0);
  const activeCampaigns = brand.campaigns.filter((c) => c.status === 'ACTIVE').length;

  return { brand, totalSpend, activeCampaigns };
}

export default async function BrandDashboardPage() {
  const session = await getServerSession(authOptions);
  if (!session || (session.user as any).role !== 'BRAND') {
    redirect('/login');
  }

  const { brand, totalSpend, activeCampaigns } = await getBrandData((session.user as any).id);

  const recentCampaigns = brand.campaigns.slice(0, 5);
  const recentInvoices = brand.invoices;

  const statusBadge = (status: string) => {
    const variants: Record<string, string> = {
      DRAFT: 'bg-slate-100 text-slate-600',
      ACTIVE: 'bg-green-100 text-green-700',
      COMPLETED: 'bg-blue-100 text-blue-700',
      CANCELLED: 'bg-red-100 text-red-700',
    };
    return <Badge variant={variants[status] ? 'outline' : 'default' as any} className={variants[status]}>
      {status}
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
              <a href="/brands/dashboard" className="text-sm font-medium text-sky-600">Dashboard</a>
              <a href="/influencers" className="text-sm font-medium text-slate-600 hover:text-sky-600 transition">Browse Talent</a>
              <a href="/campaigns" className="text-sm font-medium text-slate-600 hover:text-sky-600 transition">Campaigns</a>
            </div>
            <div className="flex items-center gap-3">
              <span className="text-sm text-slate-600">{brand.companyName}</span>
              <button className="bg-sky-600 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-sky-700 transition">
                Post Campaign
              </button>
            </div>
          </div>
        </div>
      </nav>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h1 className="text-2xl font-bold text-slate-900">Brand Dashboard</h1>
          <p className="text-slate-600 mt-1">Manage your influencer campaigns and brand partnerships</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <div className="bg-white rounded-xl border border-slate-200 p-6 shadow-sm">
            <div className="text-slate-500 text-sm font-medium mb-1">Total Campaigns</div>
            <div className="text-2xl font-bold text-slate-900">{brand._count.campaigns}</div>
          </div>
          <div className="bg-white rounded-xl border border-slate-200 p-6 shadow-sm">
            <div className="text-slate-500 text-sm font-medium mb-1">Active Campaigns</div>
            <div className="text-2xl font-bold text-slate-900">{activeCampaigns}</div>
          </div>
          <div className="bg-white rounded-xl border border-slate-200 p-6 shadow-sm">
            <div className="text-slate-500 text-sm font-medium mb-1">Total Spend</div>
            <div className="text-2xl font-bold text-slate-900">{formatCurrency(totalSpend)}</div>
          </div>
          <div className="bg-white rounded-xl border border-slate-200 p-6 shadow-sm">
            <div className="text-slate-500 text-sm font-medium mb-1">Pending Invoices</div>
            <div className="text-2xl font-bold text-slate-900">{recentInvoices.filter((i) => i.status === 'SENT' || i.status === 'OVERDUE').length}</div>
          </div>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="bg-white rounded-xl border border-slate-200 p-6 shadow-sm">
            <h2 className="text-lg font-bold text-slate-900 mb-6">Recent Campaigns</h2>
            <div className="overflow-hidden">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead className="px-4 py-3 text-sm font-semibold text-slate-600">Campaign</TableHead>
                    <TableHead className="px-4 py-3 text-sm font-semibold text-slate-600">Status</TableHead>
                    <TableHead className="px-4 py-3 text-sm font-semibold text-slate-600 text-right">Budget</TableHead>
                    <TableHead className="px-4 py-3 text-sm font-semibold text-slate-600 text-right">Influencers</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {recentCampaigns.map((campaign) => (
                    <TableRow key={campaign.id} className="border-b border-slate-50 hover:bg-slate-50 transition">
                      <TableCell className="px-4 py-4">
                        <div className="font-medium text-slate-900">{campaign.title}</div>
                        <div className="text-sm text-slate-500">{campaign.status}</div>
                      </TableCell>
                      <TableCell className="px-4 py-4">{statusBadge(campaign.status)}</TableCell>
                      <TableCell className="px-4 py-4 text-right font-medium text-slate-900">
                        {formatCurrency(Number(campaign.budget))}
                      </TableCell>
                      <TableCell className="px-4 py-4 text-right text-sm text-slate-600">
                        {campaign.deliverables.length} deliverables
                      </TableCell>
                    </TableRow>
                  ))}
                  {recentCampaigns.length === 0 && (
                    <TableRow>
                      <TableCell colSpan={4} className="px-4 py-8 text-center text-slate-500">
                        No campaigns yet. <a href="#" className="text-sky-600 hover:text-sky-500 font-medium">Create your first campaign</a>.
                      </TableCell>
                    </TableRow>
                  )}
                </TableBody>
              </Table>
            </div>
          </div>
          <div className="bg-white rounded-xl border border-slate-200 p-6 shadow-sm">
            <h2 className="text-lg font-bold text-slate-900 mb-6">Recent Invoices</h2>
            <div className="overflow-hidden">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead className="px-4 py-3 text-sm font-semibold text-slate-600">Invoice #</TableHead>
                    <TableHead className="px-4 py-3 text-sm font-semibold text-slate-600">Status</TableHead>
                    <TableHead className="px-4 py-3 text-sm font-semibold text-slate-600 text-right">Total</TableHead>
                    <TableHead className="px-4 py-3 text-sm font-semibold text-slate-600 text-right">Due</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {recentInvoices.map((invoice) => (
                    <TableRow key={invoice.id} className="border-b border-slate-50 hover:bg-slate-50 transition">
                      <TableCell className="px-4 py-4 font-medium text-slate-900">
                        {invoice.invoiceNumber}
                      </TableCell>
                      <TableCell className="px-4 py-4">{statusBadge(invoice.status)}</TableCell>
                      <TableCell className="px-4 py-4 text-right font-medium text-slate-900">
                        {formatCurrency(Number(invoice.total))}
                      </TableCell>
                      <TableCell className="px-4 py-4 text-right text-sm text-slate-600">
                        {invoice.dueDate ? new Date(invoice.dueDate).toLocaleDateString() : '—'}
                      </TableCell>
                    </TableRow>
                  ))}
                  {recentInvoices.length === 0 && (
                    <TableRow>
                      <TableCell colSpan={4} className="px-4 py-8 text-center text-slate-500">
                        No invoices yet.
                      </TableCell>
                    </TableRow>
                  )}
                </TableBody>
              </Table>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}