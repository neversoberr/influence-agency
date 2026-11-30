import { prisma } from '@/lib/db';
import InfluencerCard from '@/components/influencers/influencer-card';
import { Button } from '@/components/ui/button';

export const dynamic = 'force-dynamic';

export default async function InfluencersPage() {
  const influencers = await prisma.influencer.findMany({
    where: { availability: true },
    include: {
      platforms: {
        orderBy: { isPrimary: 'desc' },
      },
    },
    orderBy: { totalFollowers: 'desc' },
    take: 20,
  });

  return (
    <div className="min-h-screen bg-slate-50">
      <nav className="border-b border-slate-200 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            <div>
              <h1 className="text-2xl font-bold text-slate-900">Talent Roster</h1>
              <p className="text-slate-600">Browse available influencers for your next campaign</p>
            </div>
            <div className="flex items-center gap-3">
              <input
                type="text"
                placeholder="Search by name, niche, or handle..."
                className="border border-slate-200 rounded-lg px-4 py-2 text-sm focus:ring-2 focus:ring-sky-500 focus:border-sky-500 outline-none w-full sm:w-64"
              />
              <Button className="bg-sky-600 text-white px-6 py-2 text-sm font-medium hover:bg-sky-700 transition">
                Post a Campaign
              </Button>
            </div>
          </div>
        </div>
      </nav>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-lg font-semibold text-slate-900">Available Talent ({influencers.length})</h2>
          <div className="flex gap-2">
            <Button variant="outline" size="sm">All Categories</Button>
            <Button variant="outline" size="sm">Fashion</Button>
            <Button variant="outline" size="sm">Beauty</Button>
            <Button variant="outline" size="sm">Travel</Button>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {influencers.map((inf) => (
            <InfluencerCard
              key={inf.id}
              id={inf.id}
              stageName={inf.stageName}
              categories={inf.categories}
              profileImage={inf.profileImage}
              totalFollowers={inf.totalFollowers}
              avgEngagement={Number(inf.avgEngagement || 0)}
              minRate={inf.minRate ? Number(inf.minRate) : undefined}
              maxRate={inf.maxRate ? Number(inf.maxRate) : undefined}
              headline={inf.headline}
              platforms={inf.platforms}
            />
          ))}
        </div>
      </div>
    </div>
  );
}