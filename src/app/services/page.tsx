import Link from 'next/link';
import type { Metadata } from 'next';
import { SiteHeader } from '@/components/site/header';
import { SiteFooter } from '@/components/site/footer';
import { BreadcrumbTrail } from '@/components/site/breadcrumb';
import { services, site } from '@/lib/site';
import { breadcrumbSchema, pageMetadata, serviceSchema } from '@/lib/seo';
import { JsonLd } from '@/components/seo/json-ld';

export const metadata: Metadata = pageMetadata({
  title: 'Services — sourcing, campaigns, UGC, amplification, measurement, compliance',
  description:
    'Six services for brands and creators: creator sourcing, campaign management, UGC production, paid amplification, measurement and compliance. Contracted and invoiced properly.',
  path: '/services',
  keywords: ['influencer marketing services', 'UGC production', 'paid amplification', 'creator sourcing'],
});

export default function ServicesPage() {
  return (
    <>
      <SiteHeader />
      <main id="main">
        <div className="border-b border-white/15">
          <div className="gz-container py-5">
            <BreadcrumbTrail items={[{ name: 'GATEZERO', path: '/' }, { name: 'Services', path: '/services' }]} />
          </div>
        </div>

        <section className="relative overflow-hidden border-b border-white/15">
          <div className="pointer-events-none absolute inset-0 gz-grid-lines opacity-25" aria-hidden="true" />
          <div className="gz-container relative py-12 lg:py-16">
            <p className="gz-label-acid">GZ_SERVICES / 06 MODULES</p>
            <h1 className="gz-display mt-5 text-[clamp(2.5rem,7.5vw,5.5rem)] text-offwhite">
              WHAT WE
              <br />
              ACTUALLY
              <br />
              DO<span className="text-acid">.</span>
            </h1>
            <p className="mt-6 max-w-2xl text-base leading-relaxed text-industrial sm:text-lg">
              Six services, one contract, one invoice. Take the whole thing or the one you are missing.
              Everything below is run by people who ship campaigns.
            </p>
            <nav aria-label="Jump to service" className="mt-7 flex flex-wrap gap-2">
              {services.map((s) => (
                <a
                  key={s.slug}
                  href={`#${s.slug}`}
                  className="border border-white/25 px-2.5 py-1.5 font-mono text-[10px] uppercase tracking-[0.14em] text-industrial transition-colors duration-fast hover:border-acid hover:text-acid"
                >
                  {s.title}
                </a>
              ))}
            </nav>
          </div>
        </section>

        <div className="gz-container">
          {services.map((service, index) => (
            <section
              key={service.slug}
              id={service.slug}
              className="scroll-mt-24 border-b border-white/15 py-10 lg:py-14"
            >
              <div className="grid gap-8 lg:grid-cols-[0.42fr_1fr]">
                <div className="lg:sticky lg:top-24 lg:self-start">
                  <div className="flex items-baseline gap-3">
                    <span className="font-sans text-6xl font-black leading-none tracking-[-0.05em] text-white/15">
                      {String(index + 1).padStart(2, '0')}
                    </span>
                    <span className="font-mono text-[10px] tracking-[0.16em] text-concrete">{service.code}</span>
                  </div>
                  <h2 className="mt-4 font-sans text-section font-black uppercase leading-none tracking-[-0.02em] text-offwhite">
                    {service.title}
                  </h2>
                  <p className="mt-4 max-w-sm text-sm leading-relaxed text-industrial">{service.summary}</p>
                  <p className="mt-5 border-l-2 border-acid pl-3 font-mono text-[11px] uppercase leading-relaxed tracking-[0.1em] text-offwhite">
                    {service.outcome}
                  </p>
                </div>

                <div>
                  <p className="gz-label mb-3">GZ_INCLUDES</p>
                  <ul className="grid gap-px border border-white/15 bg-white/15 sm:grid-cols-2">
                    {service.includes.map((item) => (
                      <li key={item} className="flex items-start gap-2 bg-void p-4 text-[13px] leading-relaxed text-industrial">
                        <span className="mt-1.5 h-1 w-1 shrink-0 bg-acid" aria-hidden="true" />
                        {item}
                      </li>
                    ))}
                  </ul>

                  <div className="mt-4 flex flex-wrap gap-2">
                    <Link
                      href={service.slug === 'sourcing' ? '/brief' : '/contact'}
                      className="inline-flex h-11 items-center border border-acid bg-acid px-4 font-mono text-[10px] uppercase tracking-[0.16em] text-void transition-colors duration-fast hover:bg-void hover:text-acid"
                    >
                      {service.slug === 'sourcing' ? 'Send a brief' : 'Enquire'} ↗
                    </Link>
                    <a
                      href={`mailto:${site.email}?subject=${encodeURIComponent(service.title)}`}
                      className="inline-flex h-11 items-center border border-white/25 px-4 font-mono text-[10px] uppercase tracking-[0.16em] text-industrial transition-colors duration-fast hover:border-acid hover:text-acid"
                    >
                      Email the desk
                    </a>
                  </div>
                </div>
              </div>
            </section>
          ))}
        </div>

        <section className="border-t border-white/15 bg-acid text-void">
          <div className="gz-container flex flex-col items-start justify-between gap-6 py-12 sm:flex-row sm:items-center">
            <div>
              <h2 className="gz-display text-[clamp(1.75rem,4.5vw,3.25rem)]">NEED MORE THAN ONE?</h2>
              <p className="mt-3 max-w-md font-mono text-[11px] uppercase leading-relaxed tracking-[0.12em] text-void/70">
                Most clients combine sourcing + campaigns, or UGC + amplification. Bundled in one contract
                and one invoice.
              </p>
            </div>
            <Link
              href="/contact"
              className="inline-flex h-12 shrink-0 items-center border border-void bg-void px-5 font-mono text-[11px] uppercase tracking-[0.16em] text-acid transition-colors hover:bg-transparent hover:text-void"
            >
              Talk to the desk ↗
            </Link>
          </div>
        </section>
      </main>
      <SiteFooter />
      <JsonLd
        data={[
          serviceSchema(services.map((s) => ({ name: s.title, description: s.summary, slug: s.slug }))),
          breadcrumbSchema([{ name: 'GATEZERO', path: '/' }, { name: 'Services', path: '/services' }]),
        ]}
      />
    </>
  );
}
