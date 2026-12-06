import Link from 'next/link';
import type { Metadata } from 'next';
import { SiteHeader } from '@/components/site/header';
import { SiteFooter } from '@/components/site/footer';
import { BreadcrumbTrail } from '@/components/site/breadcrumb';
import { faqs, site } from '@/lib/site';
import { breadcrumbSchema, faqSchema, pageMetadata } from '@/lib/seo';
import { JsonLd } from '@/components/seo/json-ld';

export const metadata: Metadata = pageMetadata({
  title: 'FAQ — briefs, fees, contracts, vetting and rights',
  description:
    'Answers on commission, shortlist turnaround, minimum spend, contracts, vetting, exclusivity, usage rights and creator payouts.',
  path: '/faq',
});

const groups = [
  {
    code: 'GZ_FAQ_01',
    title: 'Briefs & fees',
    indexes: [0, 1, 2, 3],
  },
  {
    code: 'GZ_FAQ_02',
    title: 'Creators & vetting',
    indexes: [4, 7, 8],
  },
  {
    code: 'GZ_FAQ_03',
    title: 'Rights, usage & compliance',
    indexes: [5, 6, 9],
  },
];

export default function FaqPage() {
  return (
    <>
      <SiteHeader />
      <main id="main">
        <div className="border-b border-white/15">
          <div className="gz-container py-5">
            <BreadcrumbTrail items={[{ name: 'GATEZERO', path: '/' }, { name: 'FAQ', path: '/faq' }]} />
          </div>
        </div>

        <section className="border-b border-white/15">
          <div className="gz-container py-12 lg:py-16">
            <p className="gz-label-acid">GZ_FAQ / 10 ENTRIES</p>
            <h1 className="gz-display mt-5 text-[clamp(2.5rem,7.5vw,5.5rem)] text-offwhite">
              ASKED BEFORE
              <br />
              THE KICKOFF<span className="text-acid">.</span>
            </h1>
            <p className="mt-6 max-w-xl text-base leading-relaxed text-industrial">
              If the answer is not here, email{' '}
              <a href={`mailto:${site.email}`} className="gz-link-underline text-offwhite">
                {site.email}
              </a>{' '}
              — a human replies within one working day.
            </p>
          </div>
        </section>

        <section className="gz-container py-10 lg:py-14">
          <div className="grid gap-10 lg:grid-cols-[220px_1fr]">
            <nav aria-label="FAQ sections" className="lg:sticky lg:top-24 lg:self-start">
              <p className="gz-label mb-3">GZ_SECTIONS</p>
              <ul className="flex gap-px overflow-x-auto border border-white/15 bg-white/15 lg:flex-col">
                {groups.map((g) => (
                  <li key={g.code} className="min-w-max flex-1 lg:min-w-0">
                    <a
                      href={`#${g.code.toLowerCase()}`}
                      className="flex h-10 items-center bg-void px-3 font-mono text-[10px] uppercase tracking-[0.14em] text-industrial transition-colors hover:bg-white/[0.04] hover:text-acid"
                    >
                      {g.title}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>

            <div className="space-y-10">
              {groups.map((group) => (
                <div key={group.code} id={group.code.toLowerCase()} className="scroll-mt-24">
                  <div className="flex items-center justify-between border-b border-white/15 pb-2">
                    <h2 className="font-mono text-[10px] uppercase tracking-[0.18em] text-acid">{group.title}</h2>
                    <span className="font-mono text-[9px] tracking-[0.16em] text-concrete">{group.code}</span>
                  </div>
                  <div>
                    {group.indexes.map((idx) => {
                      const faq = faqs[idx];
                      if (!faq) return null;
                      return (
                        <details key={faq.question} className="group border-b border-white/15">
                          <summary className="flex cursor-pointer list-none items-start justify-between gap-4 py-4">
                            <span className="flex gap-3">
                              <span className="font-mono text-[10px] leading-5 tracking-[0.14em] text-concrete">
                                {String(idx + 1).padStart(2, '0')}
                              </span>
                              <span className="font-sans text-base font-semibold leading-snug text-offwhite group-hover:text-acid">
                                {faq.question}
                              </span>
                            </span>
                            <span className="shrink-0 font-mono text-base leading-5 text-acid transition-transform duration-fast group-open:rotate-45" aria-hidden="true">
                              +
                            </span>
                          </summary>
                          <p className="pb-4 pl-9 pr-8 text-sm leading-relaxed text-industrial">{faq.answer}</p>
                        </details>
                      );
                    })}
                  </div>
                </div>
              ))}

              <div className="flex flex-col gap-3 border border-white/15 p-6 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <p className="font-sans text-base font-bold uppercase tracking-[-0.01em] text-offwhite">
                    Still unclear?
                  </p>
                  <p className="mt-1 text-[13px] text-industrial">Send the date or the question. Both get answered.</p>
                </div>
                <div className="flex flex-wrap gap-2">
                  <Link
                    href="/brief"
                    className="inline-flex h-11 items-center border border-acid bg-acid px-4 font-mono text-[10px] uppercase tracking-[0.16em] text-void transition-colors hover:bg-void hover:text-acid"
                  >
                    Send a brief
                  </Link>
                  <Link
                    href="/for-creators#faq"
                    className="inline-flex h-11 items-center border border-white/25 px-4 font-mono text-[10px] uppercase tracking-[0.16em] text-industrial transition-colors hover:border-acid hover:text-acid"
                  >
                    Creator questions
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
      <JsonLd
        data={[
          faqSchema(faqs),
          breadcrumbSchema([{ name: 'GATEZERO', path: '/' }, { name: 'FAQ', path: '/faq' }]),
        ]}
      />
    </>
  );
}
