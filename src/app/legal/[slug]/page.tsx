import Link from 'next/link';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { SiteHeader } from '@/components/site/header';
import { SiteFooter } from '@/components/site/footer';
import { BreadcrumbTrail } from '@/components/site/breadcrumb';
import { getLegalDoc, legalDocs } from '@/lib/legal';
import { breadcrumbSchema, pageMetadata } from '@/lib/seo';
import { JsonLd } from '@/components/seo/json-ld';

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
        <div className="border-b border-slate-200 bg-slate-50">
          <div className="container-page py-6">
            <BreadcrumbTrail
              items={[
                { name: 'Home', path: '/' },
                { name: 'Legal', path: '/legal/terms' },
                { name: doc.title, path: `/legal/${doc.slug}` },
              ]}
            />
          </div>
        </div>

        <div className="container-page grid gap-12 py-12 lg:grid-cols-[1fr_260px] lg:py-16">
          <article className="max-w-3xl">
            <h1 className="text-3xl font-bold tracking-tight text-slate-900">{doc.title}</h1>
            <p className="mt-3 text-slate-600">{doc.summary}</p>
            <p className="mt-2 text-sm text-slate-500">
              Last updated{' '}
              {new Date(doc.updated).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' })}
            </p>

            <div className="mt-8 space-y-8">
              {doc.sections.map((section) => (
                <section key={section.heading}>
                  <h2 className="text-lg font-semibold text-slate-900">{section.heading}</h2>
                  {section.body.map((para, i) => (
                    <p key={i} className="mt-3 leading-relaxed text-slate-700">
                      {para}
                    </p>
                  ))}
                </section>
              ))}
            </div>
          </article>

          <aside className="lg:sticky lg:top-24 lg:self-start">
            <div className="rounded-2xl border border-slate-200 bg-white p-5">
              <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">Legal documents</p>
              <ul className="mt-3 space-y-2 text-sm">
                {legalDocs.map((d) => (
                  <li key={d.slug}>
                    <Link
                      href={`/legal/${d.slug}`}
                      className={
                        d.slug === doc.slug ? 'font-semibold text-slate-900' : 'text-slate-600 hover:text-sky-700'
                      }
                    >
                      {d.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </aside>
        </div>
      </main>
      <SiteFooter />
      <JsonLd
        data={breadcrumbSchema([
          { name: 'Home', path: '/' },
          { name: 'Legal', path: '/legal/terms' },
          { name: doc.title, path: `/legal/${doc.slug}` },
        ])}
      />
    </>
  );
}
