import Link from 'next/link';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { SiteHeader } from '@/components/site/header';
import { SiteFooter } from '@/components/site/footer';
import { ArtistCard } from '@/components/roster/artist-card';
import { BreadcrumbTrail } from '@/components/site/breadcrumb';
import { demoRoster, genreContent, rosterGenres } from '@/lib/roster';
import { breadcrumbSchema, pageMetadata } from '@/lib/seo';
import { JsonLd } from '@/components/seo/json-ld';
import { site } from '@/lib/site';
import { formatCount, formatMoney } from '@/lib/utils';

type Params = { params: { genre: string } };

const slugOf = (value: string) => value.toLowerCase().replace(/[^a-z0-9]+/g, '-');
const genreFromSlug = (slug: string) => rosterGenres.find((g) => slugOf(g) === slug);

export function generateStaticParams() {
  return rosterGenres.map((g) => ({ genre: slugOf(g) }));
}

export function generateMetadata({ params }: Params): Metadata {
  const genre = genreFromSlug(params.genre);
  if (!genre) {
    return pageMetadata({ title: 'Genre not found', description: '', path: '/roster', noIndex: true });
  }
  const artists = demoRoster.filter((a) => a.genre === genre);
  const draw = artists.reduce((s, a) => s + a.draw, 0);
  return pageMetadata({
    title: `${genre} artists for hire — roster & fees`,
    description: `${artists.length} vetted ${genre.toLowerCase()} artists with ${formatCount(
      draw
    )} combined draw. See fees, cities and set formats, or send a date for a shortlist in 48 hours.`,
    path: `/genres/${params.genre}`,
    keywords: [`${genre.toLowerCase()} booking`, `hire ${genre.toLowerCase()} DJ`, `${genre.toLowerCase()} artists`],
  });
}

export default function GenrePage({ params }: Params) {
  const genre = genreFromSlug(params.genre);
  if (!genre) notFound();

  const artists = demoRoster.filter((a) => a.genre === genre);
  const content = genreContent[genre];
  const draw = artists.reduce((s, a) => s + a.draw, 0);
  const feeFrom = artists.length ? Math.min(...artists.map((a) => a.feeMin)) : 0;

  return (
    <>
      <SiteHeader />
      <main id="main">
        <div className="border-b border-white/15">
          <div className="gz-container py-5">
            <BreadcrumbTrail
              items={[
                { name: 'GATEZERO', path: '/' },
                { name: 'Roster', path: '/roster' },
                { name: genre, path: `/genres/${params.genre}` },
              ]}
            />
          </div>
        </div>

        <section className="border-b border-white/15">
          <div className="gz-container py-10 lg:py-14">
            <p className="gz-label-acid">GZ_GENRE / {String(artists.length).padStart(2, '0')} ARTISTS</p>
            <h1 className="gz-display mt-4 text-[clamp(2.5rem,8vw,5.5rem)] text-offwhite">
              {genre.toUpperCase()}
              <span className="text-acid">.</span>
            </h1>
            <p className="mt-5 max-w-2xl text-base leading-relaxed text-industrial sm:text-lg">{content?.intro}</p>

            <dl className="mt-8 grid grid-cols-2 gap-px border border-white/15 bg-white/15 sm:grid-cols-4">
              {[
                ['ARTISTS', String(artists.length).padStart(2, '0')],
                ['COMBINED DRAW', formatCount(draw)],
                ['FEE FROM', formatMoney(feeFrom)],
                ['TYPICAL SET', '2–3 HOURS'],
              ].map(([label, value]) => (
                <div key={label} className="bg-void p-4">
                  <dt className="font-mono text-[9px] uppercase tracking-[0.16em] text-concrete">{label}</dt>
                  <dd className="mt-1.5 font-sans text-xl font-black tracking-[-0.02em] text-offwhite">{value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        <section className="gz-container grid gap-10 py-10 lg:grid-cols-[1.5fr_1fr]">
          <div>
            <h2 className="gz-label-acid">GZ_ON_THE_BILL</h2>
            <div className="mt-4 grid gap-px border border-white/15 bg-white/15 sm:grid-cols-2">
              {artists.map((artist) => (
                <div key={artist.id} className="bg-void">
                  <ArtistCard artist={artist} />
                </div>
              ))}
            </div>
          </div>

          <aside className="space-y-3 lg:sticky lg:top-24 lg:self-start">
            <div className="border border-white/15 p-5">
              <h2 className="font-sans text-base font-bold uppercase tracking-[-0.01em] text-offwhite">
                Why {genre.toLowerCase()} books
              </h2>
              <ul className="mt-3 space-y-2.5">
                {(content?.why ?? []).map((item) => (
                  <li key={item} className="flex gap-2 text-[13px] leading-relaxed text-industrial">
                    <span className="mt-1.5 h-1 w-1 shrink-0 bg-acid" aria-hidden="true" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            <div className="border border-acid bg-acid p-5 text-void">
              <p className="font-sans text-base font-black uppercase tracking-[-0.01em]">Want the full shortlist?</p>
              <p className="mt-1.5 text-[13px] leading-relaxed text-void/80">
                The public roster is a sample. Send a date and we source against the wider network.
              </p>
              <Link
                href={`/book?genre=${params.genre}`}
                className="mt-4 inline-flex h-11 items-center gap-2 border border-void bg-void px-4 font-mono text-[10px] uppercase tracking-[0.16em] text-acid transition-colors hover:bg-transparent hover:text-void"
              >
                Request a date ↗
              </Link>
            </div>

            <div className="border border-white/15 p-5">
              <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-acid">GZ_OTHER_GENRES</p>
              <ul className="mt-3 grid grid-cols-2 gap-x-4 gap-y-1.5">
                {rosterGenres
                  .filter((g) => g !== genre)
                  .map((g) => (
                    <li key={g}>
                      <Link href={`/genres/${slugOf(g)}`} className="font-mono text-[10px] uppercase tracking-[0.12em] text-industrial hover:text-acid">
                        {g}
                      </Link>
                    </li>
                  ))}
              </ul>
            </div>
          </aside>
        </section>

        <section className="border-t border-white/15">
          <div className="gz-container flex flex-col items-start justify-between gap-5 py-10 sm:flex-row sm:items-center">
            <div>
              <h2 className="gz-h3">Planning a {genre.toLowerCase()} night?</h2>
              <p className="mt-1.5 text-sm text-industrial">
                Email{' '}
                <a href={`mailto:${site.email}`} className="gz-link-underline text-offwhite">
                  {site.email}
                </a>{' '}
                with capacity, date and budget — we will tell you what is realistic.
              </p>
            </div>
            <Link
              href="/book"
              className="inline-flex h-12 shrink-0 items-center border border-acid bg-acid px-5 font-mono text-[11px] uppercase tracking-[0.16em] text-void transition-colors hover:bg-void hover:text-acid"
            >
              Send the date
            </Link>
          </div>
        </section>
      </main>
      <SiteFooter />
      <JsonLd
        data={breadcrumbSchema([
          { name: 'GATEZERO', path: '/' },
          { name: 'Roster', path: '/roster' },
          { name: genre, path: `/genres/${params.genre}` },
        ])}
      />
    </>
  );
}
