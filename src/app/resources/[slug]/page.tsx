import Link from 'next/link';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { SiteHeader } from '@/components/site/header';
import { SiteFooter } from '@/components/site/footer';
import { Badge } from '@/components/ui/badge';
import { BreadcrumbTrail } from '@/components/site/breadcrumb';
import { articles, getArticle, type Block } from '@/lib/articles';
import { breadcrumbSchema, pageMetadata } from '@/lib/seo';
import { JsonLd } from '@/components/seo/json-ld';
import { site } from '@/lib/site';

type Params = { params: { slug: string } };

export function generateStaticParams() {
  return articles.map((a) => ({ slug: a.slug }));
}

export function generateMetadata({ params }: Params): Metadata {
  const article = getArticle(params.slug);
  if (!article) {
    return pageMetadata({ title: 'Article not found', description: '', path: '/resources', noIndex: true });
  }
  return pageMetadata({
    title: article.title,
    description: article.description,
    path: `/resources/${article.slug}`,
  });
}

function BlockRenderer({ block }: { block: Block }) {
  switch (block.type) {
    case 'h2':
      return <h2 className="mt-10 text-2xl font-bold tracking-tight text-slate-900">{block.text}</h2>;
    case 'h3':
      return <h3 className="mt-8 text-lg font-semibold text-slate-900">{block.text}</h3>;
    case 'p':
      return <p className="mt-4 leading-relaxed text-slate-700">{block.text}</p>;
    case 'ul':
      return (
        <ul className="mt-4 space-y-2">
          {block.items.map((item) => (
            <li key={item} className="flex gap-2.5 text-slate-700">
              <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-sky-500" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      );
    case 'ol':
      return (
        <ol className="mt-4 space-y-3">
          {block.items.map((item, i) => (
            <li key={item} className="flex gap-3 text-slate-700">
              <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-slate-900 text-xs font-bold text-white">
                {i + 1}
              </span>
              <span>{item}</span>
            </li>
          ))}
        </ol>
      );
    case 'callout':
      return (
        <div className="mt-6 rounded-2xl border border-sky-200 bg-sky-50 p-5 text-sm leading-relaxed text-sky-950">
          <pre className="whitespace-pre-wrap font-sans">{block.text}</pre>
        </div>
      );
    case 'table':
      return (
        <div className="mt-6 overflow-x-auto rounded-2xl border border-slate-200">
          <table className="w-full min-w-[520px] text-left text-sm">
            <thead className="bg-slate-50 text-xs uppercase tracking-wide text-slate-500">
              <tr>
                {block.head.map((h) => (
                  <th key={h} className="px-4 py-3 font-medium">
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 bg-white">
              {block.rows.map((row, i) => (
                <tr key={i}>
                  {row.map((cell, j) => (
                    <td key={j} className={j === 0 ? 'px-4 py-3 font-medium text-slate-900' : 'px-4 py-3 text-slate-600'}>
                      {cell}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      );
    default:
      return null;
  }
}

export default function ArticlePage({ params }: Params) {
  const article = getArticle(params.slug);
  if (!article) notFound();

  const index = articles.findIndex((a) => a.slug === article.slug);
  const next = articles[(index + 1) % articles.length];

  return (
    <>
      <SiteHeader />
      <main id="main">
        <div className="border-b border-slate-200 bg-slate-50">
          <div className="container-page py-6">
            <BreadcrumbTrail
              items={[
                { name: 'Home', path: '/' },
                { name: 'Resources', path: '/resources' },
                { name: article.category, path: '/resources' },
              ]}
            />
          </div>
        </div>

        <article className="container-page grid gap-12 py-12 lg:grid-cols-[1fr_300px] lg:py-16">
          <div className="max-w-3xl">
            <div className="flex flex-wrap items-center gap-3">
              <Badge variant="sky">{article.category}</Badge>
              <span className="text-sm text-slate-500">
                {article.readTime} read · Updated {new Date(article.updated).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' })}
              </span>
            </div>
            <h1 className="mt-4 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">{article.title}</h1>
            <p className="mt-4 text-lg leading-relaxed text-slate-600">{article.description}</p>

            <div className="mt-8 border-t border-slate-200 pt-2">
              {article.blocks.map((block, i) => (
                <BlockRenderer key={i} block={block} />
              ))}
            </div>

            <div className="mt-12 rounded-2xl border border-slate-200 bg-slate-50 p-6">
              <h2 className="font-semibold text-slate-900">Want us to run this for you?</h2>
              <p className="mt-1.5 text-sm text-slate-600">
                Send a brief and a campaign manager will apply it to your next campaign.
              </p>
              <div className="mt-4 flex flex-col gap-3 sm:flex-row">
                <Link
                  href="/brief"
                  className="inline-flex justify-center rounded-xl bg-sky-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-sky-700"
                >
                  Send a brief
                </Link>
                <a
                  href={`mailto:${site.email}`}
                  className="inline-flex justify-center rounded-xl border border-slate-200 bg-white px-5 py-2.5 text-sm font-medium text-slate-700 hover:bg-slate-50"
                >
                  Email {site.email}
                </a>
              </div>
            </div>

            <div className="mt-10">
              <p className="text-sm text-slate-500">Next up</p>
              <Link href={`/resources/${next.slug}`} className="mt-2 block text-lg font-semibold text-sky-700 hover:underline">
                {next.title} →
              </Link>
            </div>
          </div>

          <aside className="order-first lg:order-last lg:sticky lg:top-24 lg:self-start">
            <div className="rounded-2xl border border-slate-200 bg-white p-5">
              <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">All guides</p>
              <ul className="mt-3 space-y-2 text-sm">
                {articles.map((a) => (
                  <li key={a.slug}>
                    <Link
                      href={`/resources/${a.slug}`}
                      className={
                        a.slug === article.slug
                          ? 'font-semibold text-slate-900'
                          : 'text-slate-600 hover:text-sky-700'
                      }
                    >
                      {a.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </aside>
        </article>
      </main>
      <SiteFooter />
      <JsonLd
        data={[
          {
            '@context': 'https://schema.org',
            '@type': 'Article',
            headline: article.title,
            description: article.description,
            datePublished: article.updated,
            dateModified: article.updated,
            author: { '@type': 'Organization', name: site.name },
            publisher: { '@type': 'Organization', name: site.name },
            mainEntityOfPage: `${site.url}/resources/${article.slug}`,
          },
          breadcrumbSchema([
            { name: 'Home', path: '/' },
            { name: 'Resources', path: '/resources' },
            { name: article.title, path: `/resources/${article.slug}` },
          ]),
        ]}
      />
    </>
  );
}
