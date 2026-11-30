import Link from 'next/link';

export default function BrandsPage() {
  return (
    <div className="min-h-screen bg-white text-slate-900">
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
                Post a Campaign
              </button>
            </div>
          </div>
        </div>
      </nav>

      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h1 className="text-4xl md:text-5xl font-bold text-slate-900 mb-6">
              For Brands &amp; Agencies
            </h1>
            <p className="text-lg text-slate-600 max-w-2xl mx-auto">
              Partner with vetted social media influencers across Instagram, TikTok, YouTube,
              and more. We handle talent discovery, contract negotiation, campaign management,
              and payments — all in one platform.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="p-8 rounded-xl border border-slate-200 bg-slate-50">
              <div className="w-12 h-12 bg-sky-100 text-sky-600 rounded-lg flex items-center justify-center mb-6 text-2xl">
                🔍
              </div>
              <h3 className="text-xl font-bold mb-3">Discover Talent</h3>
              <p className="text-slate-600 text-sm">
                Search 10,000+ influencers by niche, audience demographics, engagement rate,
                and past brand collaborations.
              </p>
            </div>
            <div className="p-8 rounded-xl border border-slate-200 bg-slate-50">
              <div className="w-12 h-12 bg-sky-100 text-sky-600 rounded-lg flex items-center justify-center mb-6 text-2xl">
                📋
              </div>
              <h3 className="text-xl font-bold mb-3">Manage Campaigns</h3>
              <p className="text-slate-600 text-sm">
                Create campaign briefs, assign influencers, track deliverables, and approve
                content before it goes live.
              </p>
            </div>
            <div className="p-8 rounded-xl border border-slate-200 bg-slate-50">
              <div className="w-12 h-12 bg-sky-100 text-sky-600 rounded-lg flex items-center justify-center mb-6 text-2xl">
                💳
              </div>
              <h3 className="text-xl font-bold mb-3">Simple Payments</h3>
              <p className="text-slate-600 text-sm">
                Receive consolidated invoices, pay influencers automatically, and track agency
                commission — no spreadsheets required.
              </p>
            </div>
          </div>

          <div className="mt-16 border-t border-slate-200 pt-8">
            <h2 className="text-2xl font-bold text-slate-900 mb-8">Ready to launch your next campaign?</h2>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/influencers" className="bg-sky-600 text-white px-8 py-4 rounded-xl text-lg font-medium hover:bg-sky-700 transition">
                Browse Talent Now
              </Link>
              <Link href="/login" className="border border-slate-200 text-slate-700 px-8 py-4 rounded-xl text-lg font-medium hover:bg-slate-50 transition">
                Create Brand Account
              </Link>
            </div>
          </div>
        </div>
      </section>

      <footer className="bg-slate-900 text-slate-400 py-12 border-t border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-sm text-center">© 2024 Influence Agency. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}