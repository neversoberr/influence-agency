import Link from 'next/link';
import { SiteHeader } from '@/components/site/header';
import { SiteFooter } from '@/components/site/footer';

export default function NotFound() {
  return (
    <>
      <SiteHeader />
      <main id="main" className="relative overflow-hidden">
        <div className="pointer-events-none absolute inset-0 gz-grid-lines opacity-30" aria-hidden="true" />
        <div className="gz-container relative flex min-h-[70vh] flex-col justify-center py-16">
          <p className="gz-label-acid">GZ_404 / DEAD END</p>
          <h1 className="gz-display mt-5 text-[clamp(3rem,14vw,10rem)] text-white/15">
            404
          </h1>
          <p className="mt-2 font-sans text-2xl font-black uppercase leading-none tracking-[-0.02em] text-offwhite sm:text-3xl">
            THAT PAGE HAS
            <br />
            MOVED ON<span className="text-acid">.</span>
          </p>
          <p className="mt-5 max-w-md text-sm leading-relaxed text-industrial">
            The link is out of date. The roster, the rates and the booking form are all still where
            you left them.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Link
              href="/roster"
              className="inline-flex h-12 items-center justify-center border border-acid bg-acid px-5 font-mono text-[11px] uppercase tracking-[0.16em] text-void transition-colors hover:bg-void hover:text-acid"
            >
              Open the roster
            </Link>
            <Link
              href="/book"
              className="inline-flex h-12 items-center justify-center border border-white/30 px-5 font-mono text-[11px] uppercase tracking-[0.16em] text-offwhite transition-colors hover:border-acid hover:text-acid"
            >
              Request a date
            </Link>
          </div>
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
