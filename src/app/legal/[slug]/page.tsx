import Link from 'next/link';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { SiteHeader } from '@/components/site/header';
import { SiteFooter } from '@/components/site/footer';
import { BreadcrumbTrail } from '@/components/site/breadcrumb';
import { getLegalDoc, legalDocs } from '@/lib/legal';
import { breadcrumbSchema, pageMetadata } from '@/lib/seo';
import { JsonLd } from '@/components/seo/json-ld';
import { formatDateLong } from '@/lib/utils';

type Params = { params: { slug: string } };

export function generateStaticParams() {
  return legalDocs.map((d) => ({ slug: d.slug }));
}

export function generateMetadata({ params }: Params): Metadata {
  const doc = getLegalDoc(params.slug);
  if (!doc) return pageMetadata({ title: 'Not found', description: '', path: '/legal/terms', noIndex: true });
  return pageMetadata({ title: doc.title, description: doc.summary, path: `/legal/${doc.slug}` });
}

export default function LegalPage({ params }: Params) {
  const doc = getLegalDoc(params.slug);
  if (!doc) notFound();

  return (
    <>
      <SiteHeader />
      <main id="main">
        <div className="border-b border-white/15">
          <div className="gz-container py-5">
            <BreadcrumbTrail
              items={[
                { name: 'GATEZERO', path: '/' },
                { name: 'Legal', path: '/legal/terms' },
                { name: doc.title, path: `/legal/${doc.slug}` },
              ]}
            />
          </div>
        </div>

        <div className="gz-container grid gap-10 py-10 lg:grid-cols-[1fr_260px] lg:py-14">
          <article className="max-w-3xl">
            <p className="gz-label-acid">GZ_LEGAL / {doc.slug.toUpperCase()}</p>
            <h1 className="gz-display mt-4 text-[clamp(2rem,5.5vw,3.5rem)] text-offwhite">{doc.title}</h1>
            <p className="mt-4 text-base leading-relaxed text-industrial">{doc.summary}</p>
            <p className="mt-3 font-mono text-[10px] uppercase tracking-[0.14em] text-concrete">
              LAST UPDATED {formatDateLong(doc.updated).toUpperCase()}
            </p>

            <div className="mt-10 space-y-8">
              {doc.sections.map((section, i) => (
                <section key={section.heading}>
                  <h2 className="flex items-baseline gap-3 border-b border-white/15 pb-2 font-sans text-base font-bold uppercase tracking-[-0.01em] text-offwhite">
                    <span className="font-mono text-[9px] tracking-[0.16em] text-acid">
                      {String(i + 1).padStart(2, '0')}
                    </span>
                    {section.heading}
                  </h2>
                  {section.body.map((para, j) => (
                    <p key={j} className="mt-3 text-[15px] leading-relaxed text-industrial">
                      {para}
                    </p>
                  ))}
                </section>
              ))}
            </div>
          </article>

          <aside className="lg:sticky lg:top-24 lg:self-start">
            <div className="border border-white/15">
              <p className="border-b border-white/15 px-4 py-3 font-mono text-[10px] uppercase tracking-[0.18em] text-acid">
                GZ_DOCUMENTS
              </p>
              <ul className="divide-y divide-white/10">
                {legalDocs.map((d) => (
                  <li key={d.slug}>
                    <Link
                      href={`/legal/${d.slug}`}
                      aria-current={d.slug === doc.slug ? 'page' : undefined}
                      className={
                        d.slug === doc.slug
                          ? 'block bg-white/[0.04] px-4 py-3 font-mono text-[10px] uppercase tracking-[0.12em] text-acid'
                          : 'block px-4 py-3 font-mono text-[10px] uppercase tracking-[0.12em] text-industrial transition-colors hover:bg-white/[0.03] hover:text-offwhite'
                      }
                    >
                      {d.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <p className="mt-3 border border-white/15 p-4 text-[12px] leading-relaxed text-concrete">
              These documents are working templates, not legal advice. Have a qualified solicitor
              review them before relying on them.
            </p>
          </aside>
        </div>
      </main>
      <SiteFooter />
      <JsonLd
        data={breadcrumbSchema([
          { name: 'GATEZERO', path: '/' },
          { name: 'Legal', path: '/legal/terms' },
          { name: doc.title, path: `/legal/${doc.slug}` },
        ])}
      />
    </>
  );
}
