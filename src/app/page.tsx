import Link from 'next/link';

export default function HomePage() {
  return (
    <div className="min-h-screen bg-white text-slate-900">
      <nav className="border-b border-slate-200 bg-white/95 backdrop-blur sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16 items-center">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-sky-500 rounded-lg flex items-center justify-center text-white font-bold">
                IA
              </div>
              <span className="font-bold text-xl tracking-tight">Influence<span className="text-sky-500">Agency</span></span>
            </div>
            <div className="hidden md:flex items-center gap-6">
              <Link href="/influencers" className="text-sm font-medium hover:text-sky-600 transition">
                Talent
              </Link>
              <Link href="/brands" className="text-sm font-medium hover:text-sky-600 transition">
                For Brands
              </Link>
              <Link href="/login" className="bg-sky-600 text-white px-4 py-2 rounded-md text-sm font-medium hover:bg-sky-700 transition">
                Login
              </Link>
            </div>
          </div>
        </div>
      </nav>

      <section className="relative overflow-hidden bg-slate-50 py-20 lg:py-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center max-w-3xl mx-auto">
            <span className="inline-block px-3 py-1 text-xs font-semibold tracking-wider text-sky-600 uppercase bg-sky-50 rounded-full mb-6">
              Influencer Talent Agency
            </span>
            <h1 className="text-5xl md:text-7xl font-bold tracking-tight mb-6">
              Connect Brands with{' '}
              <span className="text-sky-600">Social Media Influencers</span>
            </h1>
            <p className="text-lg text-slate-600 mb-10 max-w-2xl mx-auto leading-relaxed">
              Full-service talent management for Instagram, TikTok, YouTube, and beyond. We handle
              brand deals, campaign booking, contracts, and payments — so creators can focus on
              content and brands can focus on results.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/influencers" className="bg-sky-600 text-white px-8 py-4 rounded-xl text-lg font-medium hover:bg-sky-700 transition shadow-lg hover:shadow-xl transform hover:-translate-y-1">
                Browse Talent
              </Link>
              <Link href="/brands" className="bg-white border border-slate-200 text-slate-700 px-8 py-4 rounded-xl text-lg font-medium hover:bg-slate-50 transition">
                For Brands
              </Link>
            </div>
          </div>
        </div>
      </section>

      <footer className="bg-slate-900 text-slate-400 py-12 border-t border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-sky-500 rounded-lg flex items-center justify-center text-white font-bold">
                IA
              </div>
              <span className="font-bold text-lg tracking-tight">Influence<span className="text-sky-500">Agency</span></span>
            </div>
            <p className="text-sm">© 2024 Influence Agency. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}