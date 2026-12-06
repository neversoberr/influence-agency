import Link from 'next/link';
import type { Metadata } from 'next';
import { SiteHeader } from '@/components/site/header';
import { SiteFooter } from '@/components/site/footer';
import { BreadcrumbTrail } from '@/components/site/breadcrumb';
import { Marquee } from '@/components/site/marquee';
import { articles } from '@/lib/articles';
import { breadcrumbSchema, pageMetadata } from '@/lib/seo';
import { JsonLd } from '@/components/seo/json-ld';
import { formatDateLong } from '@/lib/utils';

export const metadata: Metadata = pageMetadata({
  title: 'Field notes — booking, fees, vetting and measurement',
  description:
    'Practical guides from the desk: booking request templates, artist fee cards, fake draw checks, campaign measurement, rights and disclosure.',
  path: '/resources',
});

export default function ResourcesPage() {
  const [featured, ...rest] = articles;

  return (
    <>
      <SiteHeader />
      <main id="main">
        <div className="border-b border-white/15">
          <div className="gz-container py-5">
            <BreadcrumbTrail items={[{ name: 'GATEZERO', path: '/' }, { name: 'Field notes', path: '/resources' }]} />
          </div>
        </div>

        <section className="border-b border-white/15">
          <div className="gz-container py-12 lg:py-16">
            <p className="gz-label-acid">GZ_FIELD_NOTES / {String(articles.length).padStart(2, '0')} ENTRIES</p>
            <h1 className="gz-display mt-5 text-[clamp(2.5rem,7.5vw,5.5rem)] text-offwhite">
              FIELD
              <br />
              NOTES<span className="text-acid">.</span>
            </h1>
            <p className="mt-6 max-w-xl text-base leading-relaxed text-industrial sm:text-lg">
              Everything we wish promoters and artists knew before the first email. Written from live
              nights and live invoices, not theory.
            </p>
          </div>
        </section>

        {/* Featured */}
        <section className="border-b border-white/15">
          <div className="gz-container py-10 lg:py-14">
            <div className="grid gap-px border border-white/15 bg-white/15 lg:grid-cols-[1.3fr_1fr]">
              <article className="bg-void p-6 sm:p-8">
                <div className="flex flex-wrap items-center gap-3">
                  <span className="border border-acid bg-acid px-2 py-1 font-mono text-[9px] uppercase tracking-[0.16em] text-void">
                    {featured.category}
                  </span>
                  <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-concrete">
                    {featured.readTime} · UPDATED {formatDateLong(featured.updated).toUpperCase()}
                  </span>
                </div>
                <h2 className="mt-5 font-sans text-[clamp(1.5rem,3.4vw,2.5rem)] font-black uppercase leading-none tracking-[-0.03em] text-offwhite">
                  {featured.title}
                </h2>
                <p className="mt-4 max-w-xl text-sm leading-relaxed text-industrial">{featured.description}</p>
                <Link
                  href={`/resources/${featured.slug}`}
                  className="mt-6 inline-flex h-12 items-center gap-3 border border-acid bg-acid px-5 font-mono text-[11px] uppercase tracking-[0.16em] text-void transition-colors duration-fast hover:bg-void hover:text-acid"
                >
                  Read it ↗
                </Link>
              </article>

              <div className="bg-void p-6 sm:p-8">
                <p className="gz-label-acid">GZ_START_HERE</p>
                <ul className="mt-4 divide-y divide-white/15 border-y border-white/15">
                  {articles.slice(1, 4).map((a, i) => (
                    <li key={a.slug}>
                      <Link href={`/resources/${a.slug}`} className="group flex items-start gap-3 py-3">
                        <span className="font-mono text-[10px] leading-5 tracking-[0.14em] text-concrete">
                          {String(i + 2).padStart(2, '0')}
                        </span>
                        <span>
                          <span className="block font-sans text-[15px] font-semibold leading-snug text-offwhite group-hover:text-acid">
                            {a.title}
                          </span>
                          <span className="mt-0.5 block font-mono text-[9px] uppercase tracking-[0.14em] text-concrete">
                            {a.category} · {a.readTime}
                          </span>
                        </span>
                      </Link>
                    </li>
                  ))}
                </ul>
                <p className="mt-5 text-[13px] leading-relaxed text-industrial">
                  Need a template rather than a read?{' '}
                  <Link href="/book" className="gz-link-underline text-offwhite">
                    The booking form is the template
                  </Link>
                  .
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* All */}
        <section className="gz-container py-10 lg:py-14">
          <div className="flex items-end justify-between gap-4">
            <h2 className="font-mono text-[10px] uppercase tracking-[0.2em] text-acid">GZ_INDEX / ALL ENTRIES</h2>
            <p className="font-mono text-[9px] uppercase tracking-[0.14em] text-concrete">
              {articles.length} ENTRIES
            </p>
          </div>

          <div className="mt-5 grid gap-px border border-white/15 bg-white/15 sm:grid-cols-2 lg:grid-cols-3">
            {rest.map((a, i) => (
              <article key={a.slug} className="flex flex-col bg-void p-5 transition-colors duration-fast hover:bg-white/[0.03]">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[10px] tracking-[0.16em] text-concrete">
                    GZ_N{String(i + 2).padStart(2, '0')}
                  </span>
                  <span className="font-mono text-[9px] uppercase tracking-[0.14em] text-acid">{a.category}</span>
                </div>
                <h3 className="mt-4 font-sans text-base font-bold uppercase leading-tight tracking-[-0.01em] text-offwhite">
                  <Link href={`/resources/${a.slug}`} className="hover:text-acid">
                    {a.title}
                  </Link>
                </h3>
                <p className="mt-2 flex-1 text-[13px] leading-relaxed text-industrial">{a.description}</p>
                <div className="mt-4 flex items-center justify-between border-t border-white/15 pt-3">
                  <span className="font-mono text-[9px] uppercase tracking-[0.14em] text-concrete">{a.readTime}</span>
                  <Link href={`/resources/${a.slug}`} aria-label={`Read ${a.title}`} className="font-mono text-xs text-acid hover:text-offwhite">
                    →
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </section>

        <Marquee items={['FIELD NOTES', 'BOOKING', 'FEES', 'VETTING', 'RIGHTS', 'MEASUREMENT']} ariaLabel="Field notes topics" />
      </main>
      <SiteFooter />
      <JsonLd
        data={breadcrumbSchema([
          { name: 'GATEZERO', path: '/' },
          { name: 'Field notes', path: '/resources' },
        ])}
      />
    </>
  );
}
