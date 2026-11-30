import Link from 'next/link';

export default function CampaignsPage() {
  return (
    <div className="min-h-screen bg-white">
      <nav className="border-b border-slate-200 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            <Link href="/" className="flex items-center gap-2">
              <div className="w-8 h-8 bg-sky-500 rounded-lg flex items-center justify-center text-white font-bold">
                IA
              </div>
              <span className="font-bold text-xl tracking-tight">Influence<span className="text-sky-500">Agency</span></span>
            </Link>
            <div className="flex items-center gap-4">
              <Link href="/influencers" className="text-sm font-medium hover:text-sky-600 transition">
                Browse Talent
              </Link>
              <button className="bg-sky-600 text-white px-6 py-2 rounded-lg text-sm font-medium hover:bg-sky-700 transition">
                Create Campaign
              </button>
            </div>
          </div>
        </div>
      </nav>

      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h1 className="text-2xl font-bold text-slate-900">Campaigns</h1>
              <p className="text-slate-600">Manage your brand collaborations and deliverables</p>
            </div>
            <button className="bg-sky-600 text-white px-6 py-2 rounded-lg text-sm font-medium hover:bg-sky-700 transition flex items-center gap-2">
              New Campaign
            </button>
          </div>

          <div className="rounded-xl border border-slate-200 bg-white overflow-hidden">
            <table className="w-full text-left">
              <thead>
                <tr className="border-b border-slate-200 bg-slate-50">
                  <th className="px-6 py-3 text-sm font-medium text-slate-600">Campaign</th>
                  <th className="px-6 py-3 text-sm font-medium text-slate-600">Brand</th>
                  <th className="px-6 py-3 text-sm font-medium text-slate-600">Status</th>
                  <th className="px-6 py-3 text-sm font-medium text-slate-600">Budget</th>
                  <th className="px-6 py-3 text-sm font-medium text-slate-600">Influencers</th>
                  <th className="px-6 py-3 text-sm font-medium text-slate-600 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                <tr>
                  <td className="px-6 py-4">
                    <div className="font-medium text-slate-900">Spring 2024 Launch</div>
                    <div className="text-sm text-slate-500">Instagram + TikTok</div>
                  </td>
                  <td className="px-6 py-4 text-sm text-slate-600">Nike</td>
                  <td className="px-6 py-4">
                    <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-semibold bg-green-100 text-green-700 border border-green-200">
                      Active
                    </span>
                  </td>
                  <td className="px-6 py-4 text-sm font-medium text-slate-900">$25,000</td>
                  <td className="px-6 py-4 text-sm text-slate-600">3 influencers</td>
                  <td className="px-6 py-4 text-right">
                    <Link href="#" className="text-sky-600 hover:text-sky-500 font-medium">View</Link>
                  </td>
                </tr>
                <tr>
                  <td className="px-6 py-4">
                    <div className="font-medium text-slate-900">Summer Collection</div>
                    <div className="text-sm text-slate-500">YouTube + Instagram</div>
                  </td>
                  <td className="px-6 py-4 text-sm text-slate-600">Adidas</td>
                  <td className="px-6 py-4">
                    <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-semibold bg-blue-100 text-blue-700 border border-blue-200">
                      Draft
                    </span>
                  </td>
                  <td className="px-6 py-4 text-sm font-medium text-slate-900">$40,000</td>
                  <td className="px-6 py-4 text-sm text-slate-600">Pending</td>
                  <td className="px-6 py-4 text-right">
                    <Link href="#" className="text-sky-600 hover:text-sky-500 font-medium">View</Link>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>
    </div>
  );
}