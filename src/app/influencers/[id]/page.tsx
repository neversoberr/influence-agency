import { prisma } from '@/lib/db';
import { notFound } from 'next/navigation';

export default async function InfluencerDetailPage({
  params,
}: {
  params: { id: string };
}) {
  const influencer = await prisma.influencer.findUnique({
    where: { id: params.id },
    include: {
      platforms: {
        orderBy: { isPrimary: 'desc' },
      },
      mediaKitItems: true,
    },
  });

  if (!influencer) {
    notFound();
  }

  return (
    <div className="min-h-screen bg-slate-50">
      <nav className="border-b border-slate-200 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            <a href="/influencers" className="text-slate-600 hover:text-sky-600">
              ← Back to Talent
            </a>
            <a href="#" className="bg-sky-600 text-white px-6 py-2 rounded-lg text-sm font-medium hover:bg-sky-700 transition">
              Book This Influencer
            </a>
          </div>
        </div>
      </nav>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid lg:grid-cols-4 gap-8">
          <div className="lg:col-span-3">
            <div className="rounded-2xl overflow-hidden bg-white shadow-sm border border-slate-200">
              <div className="aspect-video bg-slate-200 relative">
                <img
                  src={influencer.profileImage || 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=1200&q=80'}
                  alt={influencer.stageName}
                  className="object-cover w-full h-full"
                />
              </div>
              <div className="p-8">
                <div className="flex flex-wrap gap-2 mb-4">
                  {influencer.categories.map((cat) => (
                    <span key={cat} className="px-3 py-1 bg-sky-50 text-sky-600 text-xs font-semibold rounded-full border border-sky-100">
                      {cat}
                    </span>
                  ))}
                </div>
                <h1 className="text-3xl font-bold text-slate-900 mb-2">{influencer.stageName}</h1>
                {influencer.realName && (
                  <p className="text-slate-500 mb-4">{influencer.realName}</p>
                )}
                {influencer.headline && (
                  <p className="text-lg text-slate-600 mb-6">{influencer.headline}</p>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}