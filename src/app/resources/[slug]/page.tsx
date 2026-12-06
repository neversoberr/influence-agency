import Link from 'next/link';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { SiteHeader } from '@/components/site/header';
import { SiteFooter } from '@/components/site/footer';
import { BreadcrumbTrail } from '@/components/site/breadcrumb';
import { articles, getArticle, type Block } from '@/lib/articles';
import { breadcrumbSchema, pageMetadata } from '@/lib/seo';
import { JsonLd } from '@/components/seo/json-ld';
import { site } from '@/lib/site';
import { formatDateLong } from '@/lib/utils';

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
      return (
        <h2 className="mt-10 border-t border-white/15 pt-8 font-sans text-2xl font-black uppercase leading-tight tracking-[-0.02em] text-offwhite">
          {block.text}
        </h2>
      );
    case 'h3':
      return (
        <h3 className="mt-8 font-sans text-lg font-bold uppercase leading-tight tracking-[-0.01em] text-offwhite">
          {block.text}
        </h3>
      );
    case 'p':
      return <p className="mt-4 text-[15px] leading-relaxed text-industrial">{block.text}</p>;
    case 'ul':
      return (
        <ul className="mt-4 space-y-2.5">
          {block.items.map((item) => (
            <li key={item} className="flex gap-2.5 text-[15px] leading-relaxed text-industrial">
              <span className="mt-2 h-1 w-1 shrink-0 bg-acid" aria-hidden="true" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      );
    case 'ol':
      return (
        <ol className="mt-4 space-y-3">
          {block.items.map((item, i) => (
            <li key={item} className="flex gap-3 text-[15px] leading-relaxed text-industrial">
              <span className="flex h-6 w-6 shrink-0 items-center justify-center border border-acid/60 font-mono text-[10px] text-acid">
                {i + 1}
              </span>
              <span>{item}</span>
            </li>
          ))}
        </ol>
      );
    case 'callout':
      return (
        <aside className="mt-6 border-l-2 border-acid bg-white/[0.03] p-4">
          <p className="font-mono text-[9px] uppercase tracking-[0.18em] text-acid">GZ_NOTE</p>
          <p className="mt-2 text-[15px] leading-relaxed text-offwhite">{block.text}</p>
        </aside>
      );
    case 'table':
      return (
        <div className="mt-6 w-full overflow-x-auto border border-white/15">
          <table className="w-full border-collapse text-left">
            <thead className="border-b border-white/15">
              <tr>
                {block.head.map((h) => (
                  <th key={h} className="px-4 py-3 font-mono text-[9px] font-normal uppercase tracking-[0.16em] text-concrete">
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-white/10">
              {block.rows.map((row, i) => (
                <tr key={i}>
                  {row.map((cell, j) => (
                    <td
                      key={j}
                      className={`px-4 py-3 align-top text-[13px] leading-relaxed ${
                        j === 0 ? 'font-mono uppercase tracking-[0.06em] text-offwhite' : 'text-industrial'
                      }`}
                    >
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
        <div className="border-b border-white/15">
          <div className="gz-container py-5">
            <BreadcrumbTrail
              items={[
                { name: 'GATEZERO', path: '/' },
                { name: 'Field notes', path: '/resources' },
                { name: article.category, path: '/resources' },
              ]}
            />
          </div>
        </div>

        <article>
          <header className="border-b border-white/15">
            <div className="gz-container py-10 lg:py-14">
              <div className="flex flex-wrap items-center gap-3">
                <span className="border border-acid bg-acid px-2 py-1 font-mono text-[9px] uppercase tracking-[0.16em] text-void">
                  {article.category}
                </span>
                <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-concrete">
                  GZ_N{String(index + 1).padStart(2, '0')} · {article.readTime} · UPDATED{' '}
                  {formatDateLong(article.updated).toUpperCase()}
                </span>
              </div>
              <h1 className="mt-6 max-w-3xl font-sans text-[clamp(1.85rem,5vw,3.5rem)] font-black uppercase leading-[0.95] tracking-[-0.03em] text-offwhite">
                {article.title}
              </h1>
              <p className="mt-4 max-w-2xl text-base leading-relaxed text-industrial sm:text-lg">
                {article.description}
              </p>
            </div>
          </header>

          <div className="gz-container grid gap-10 py-10 lg:grid-cols-[1fr_260px] lg:py-14">
            <div className="max-w-3xl">
              {article.blocks.map((block, i) => (
                <BlockRenderer key={i} block={block} />
              ))}

              <div className="mt-12 flex flex-col gap-3 border border-white/15 p-6 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <p className="font-sans text-base font-bold uppercase tracking-[-0.01em] text-offwhite">
                    Want this run for you?
                  </p>
                  <p className="mt-1 text-[13px] text-industrial">Send a date and we will do the work.</p>
                </div>
                <Link
                  href="/book"
                  className="inline-flex h-11 items-center justify-center border border-acid bg-acid px-4 font-mono text-[10px] uppercase tracking-[0.16em] text-void transition-colors hover:bg-void hover:text-acid"
                >
                  Request a date ↗
                </Link>
              </div>

              <Link href={`/resources/${next.slug}`} className="group mt-4 flex items-center justify-between gap-4 border border-white/15 p-5 transition-colors hover:border-acid/60">
                <div>
                  <p className="font-mono text-[9px] uppercase tracking-[0.16em] text-concrete">NEXT ENTRY</p>
                  <p className="mt-1.5 font-sans text-base font-bold uppercase tracking-[-0.01em] text-offwhite group-hover:text-acid">
                    {next.title}
                  </p>
                </div>
                <span aria-hidden="true" className="font-mono text-sm text-acid transition-transform duration-fast group-hover:translate-x-1">
                  →
                </span>
              </Link>
            </div>

            <aside className="space-y-3 lg:sticky lg:top-24 lg:self-start">
              <div className="border border-white/15 p-5">
                <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-acid">GZ_ALL_ENTRIES</p>
                <ul className="mt-3 space-y-2">
                  {articles.map((a) => (
                    <li key={a.slug}>
                      <Link
                        href={`/resources/${a.slug}`}
                        className={
                          a.slug === article.slug
                            ? 'font-mono text-[10px] uppercase leading-relaxed tracking-[0.1em] text-acid'
                            : 'font-mono text-[10px] uppercase leading-relaxed tracking-[0.1em] text-industrial hover:text-acid'
                        }
                      >
                        {a.title}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="border border-white/15 p-5">
                <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-acid">GZ_DESK</p>
                <p className="mt-2 text-[13px] leading-relaxed text-industrial">
                  Questions this does not answer?
                </p>
                <a href={`mailto:${site.email}`} className="mt-2 inline-block font-mono text-[10px] uppercase tracking-[0.14em] text-offwhite hover:text-acid">
                  {site.email}
                </a>
              </div>
            </aside>
          </div>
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
            dateModified: article.updated,
            author: { '@type': 'Organization', name: site.name },
            publisher: { '@type': 'Organization', name: site.name },
            mainEntityOfPage: `${site.url}/resources/${article.slug}`,
          },
          breadcrumbSchema([
            { name: 'GATEZERO', path: '/' },
            { name: 'Field notes', path: '/resources' },
            { name: article.title, path: `/resources/${article.slug}` },
          ]),
        ]}
      />
    </>
  );
}
