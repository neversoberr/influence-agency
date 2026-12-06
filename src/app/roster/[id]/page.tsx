import Link from 'next/link';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { SiteHeader } from '@/components/site/header';
import { SiteFooter } from '@/components/site/footer';
import { Marquee } from '@/components/site/marquee';
import { Badge } from '@/components/ui/badge';
import { BreadcrumbTrail } from '@/components/site/breadcrumb';
import { demoRoster, getDemoArtist } from '@/lib/roster';
import { breadcrumbSchema, pageMetadata, profileSchema } from '@/lib/seo';
import { JsonLd } from '@/components/seo/json-ld';
import { formatCount, formatFee, formatMoney } from '@/lib/utils';
import { site } from '@/lib/site';

type Params = { params: { id: string } };

export function generateStaticParams() {
  return demoRoster.map((a) => ({ id: a.id }));
}

export function generateMetadata({ params }: Params): Metadata {
  const artist = getDemoArtist(params.id);
  if (!artist) {
    return pageMetadata({ title: 'Artist not found', description: '', path: '/roster', noIndex: true });
  }
  return pageMetadata({
    title: `${artist.name} — ${artist.genre} artist, ${artist.city}`,
    description: `${artist.headline}. Draw ${artist.draw}, fees from ${formatMoney(
      artist.feeMin
    )} per set. Booking through GATEZERO with contract, rider and 30-day payout.`,
    path: `/roster/${artist.id}`,
  });
}

export default function ArtistProfilePage({ params }: Params) {
  const artist = getDemoArtist(params.id);
  if (!artist) notFound();

  const related = demoRoster
    .filter((a) => a.id !== artist.id && a.genre === artist.genre)
    .slice(0, 3);
  const fallback = demoRoster
    .filter((a) => a.id !== artist.id && !related.some((r) => r.id === a.id))
    .slice(0, 3 - related.length);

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
                { name: artist.name, path: `/roster/${artist.id}` },
              ]}
            />
          </div>
        </div>

        <section className="border-b border-white/15">
          <div className="gz-container grid gap-8 py-8 lg:grid-cols-[1.5fr_1fr] lg:py-12">
            <div>
              <div className="flex flex-wrap items-center gap-3">
                <span className="font-mono text-[10px] tracking-[0.16em] text-concrete">{artist.code}</span>
                <Badge variant={artist.availability ? 'success' : 'muted'}>
                  {artist.availability ? 'Available' : 'On hold'}
                </Badge>
                <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-acid">{artist.genre}</span>
              </div>

              <h1 className="gz-display mt-5 text-[clamp(2.5rem,7.5vw,5.5rem)] text-offwhite">
                {artist.name}
              </h1>
              <p className="mt-3 max-w-2xl text-lg leading-relaxed text-industrial">{artist.headline}</p>

              <dl className="mt-8 grid grid-cols-2 gap-px border border-white/15 bg-white/15 sm:grid-cols-4">
                {[
                  ['DRAW', formatCount(artist.draw)],
                  ['REACH', formatCount(artist.followers)],
                  ['FEE / SET', formatFee(artist.feeMin, artist.feeMax)],
                  ['BASE', artist.city.split(',')[1]?.trim() ?? artist.city],
                ].map(([label, value]) => (
                  <div key={label} className="bg-void p-4">
                    <dt className="font-mono text-[9px] uppercase tracking-[0.16em] text-concrete">{label}</dt>
                    <dd className="mt-1.5 font-sans text-xl font-black leading-none tracking-[-0.02em] text-offwhite">
                      {value}
                    </dd>
                  </div>
                ))}
              </dl>

              <section className="mt-10">
                <h2 className="gz-label-acid">GZ_BIO</h2>
                <p className="mt-3 max-w-2xl leading-relaxed text-industrial">{artist.bio}</p>
              </section>

              <section className="mt-10">
                <h2 className="gz-label-acid">GZ_FORMATS</h2>
                <ul className="mt-3 flex flex-wrap gap-2">
                  {artist.highlights.map((h) => (
                    <li key={h} className="border border-white/20 px-2.5 py-1.5 font-mono text-[10px] uppercase tracking-[0.12em] text-industrial">
                      {h}
                    </li>
                  ))}
                </ul>
              </section>

              <section className="mt-10">
                <h2 className="gz-label-acid">GZ_PLATFORMS</h2>
                <div className="mt-3 overflow-hidden border border-white/15">
                  <table className="w-full text-left">
                    <thead className="border-b border-white/15">
                      <tr>
                        {['PLATFORM', 'HANDLE', 'AUDIENCE', 'ENGAGEMENT'].map((h) => (
                          <th key={h} className="px-4 py-2.5 font-mono text-[9px] font-normal uppercase tracking-[0.16em] text-concrete">
                            {h}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-white/10">
                      {artist.platforms.map((p) => (
                        <tr key={p.platform}>
                          <td className="px-4 py-3 font-sans text-sm font-semibold uppercase tracking-[-0.01em] text-offwhite">
                            {p.platform}
                          </td>
                          <td className="px-4 py-3 font-mono text-xs text-industrial">{p.handle}</td>
                          <td className="px-4 py-3 font-mono text-xs tabular-nums text-industrial">
                            {formatCount(p.followers)}
                          </td>
                          <td className="px-4 py-3 font-mono text-xs tabular-nums text-industrial">{p.engagement}%</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </section>

              <section className="mt-10 border border-white/15 bg-white/[0.02] p-5">
                <h2 className="font-mono text-[10px] uppercase tracking-[0.18em] text-acid">
                  GZ_VETTING / HOW THIS ARTIST WAS CHECKED
                </h2>
                <ul className="mt-4 grid gap-2 sm:grid-cols-2">
                  {[
                    'Recorded set archive reviewed',
                    'Draw and ticket history verified',
                    'Audience authenticity checked',
                    'Rider and tech spec on file',
                    'Contract and disclosure history',
                    'Professional references from venues',
                  ].map((item) => (
                    <li key={item} className="flex items-start gap-2 text-[13px] text-industrial">
                      <span className="mt-1.5 h-1 w-1 shrink-0 bg-acid" aria-hidden="true" />
                      {item}
                    </li>
                  ))}
                </ul>
              </section>

              {(related.length > 0 || fallback.length > 0) && (
                <section className="mt-12">
                  <h2 className="gz-label-acid">GZ_ALSO_BOOK</h2>
                  <div className="mt-3 grid gap-px border border-white/15 bg-white/15 sm:grid-cols-3">
                    {[...related, ...fallback].map((a) => (
                      <Link key={a.id} href={`/roster/${a.id}`} className="group bg-void p-4 transition-colors hover:bg-white/[0.04]">
                        <p className="font-mono text-[9px] tracking-[0.14em] text-concrete">{a.code}</p>
                        <p className="mt-2 font-sans text-base font-black uppercase tracking-[-0.02em] text-offwhite group-hover:text-acid">
                          {a.name}
                        </p>
                        <p className="mt-1 font-mono text-[10px] uppercase tracking-[0.12em] text-concrete">
                          {a.genre} · DRAW {formatCount(a.draw)}
                        </p>
                      </Link>
                    ))}
                  </div>
                </section>
              )}
            </div>

            {/* Booking panel */}
            <aside className="lg:sticky lg:top-24 lg:self-start">
              <div className="border border-white/15">
                <div className="flex items-center justify-between border-b border-white/15 bg-acid px-4 py-2.5 text-void">
                  <span className="font-mono text-[10px] uppercase tracking-[0.18em]">GZ_BOOK</span>
                  <span className="font-mono text-[10px] tracking-[0.1em]">01</span>
                </div>
                <div className="p-5">
                  <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-concrete">FEE PER SET</p>
                  <p className="mt-2 font-sans text-3xl font-black leading-none tracking-[-0.03em] text-offwhite">
                    {formatFee(artist.feeMin, artist.feeMax)}
                  </p>
                  <ul className="mt-5 space-y-2 border-t border-white/15 pt-4">
                    {[
                      'Travel and rider quoted separately',
                      'Contract issued before announcement',
                      '30-day artist payout',
                      'Usage and exclusivity agreed in writing',
                    ].map((item) => (
                      <li key={item} className="flex items-start gap-2 text-[13px] text-industrial">
                        <span className="text-acid" aria-hidden="true">▸</span>
                        {item}
                      </li>
                    ))}
                  </ul>
                  <Link
                    href={`/book?artist=${artist.id}`}
                    className="group mt-5 flex h-12 items-center justify-between border border-acid bg-acid px-4 font-mono text-[11px] uppercase tracking-[0.16em] text-void transition-colors duration-fast hover:bg-void hover:text-acid"
                  >
                    Request {artist.name}
                    <span aria-hidden="true" className="transition-transform duration-fast group-hover:translate-x-1 group-hover:-translate-y-1">
                      ↗
                    </span>
                  </Link>
                  <p className="mt-3 text-center font-mono text-[9px] uppercase tracking-[0.14em] text-concrete">
                    NO MINIMUM SPEND · COMMISSION CHARGED TO BOOKER
                  </p>
                </div>
              </div>

              <div className="mt-3 border border-white/15 p-5">
                <p className="font-sans text-sm font-bold uppercase tracking-[-0.01em] text-offwhite">
                  Building a line-up?
                </p>
                <p className="mt-1.5 text-[13px] leading-relaxed text-industrial">
                  Most nights run three to five artists. Send one request with capacity and budget and
                  we will build the bill.
                </p>
                <Link href="/book" className="mt-3 inline-block font-mono text-[10px] uppercase tracking-[0.16em] text-acid hover:text-offwhite">
                  Build a line-up →
                </Link>
              </div>

              <a
                href={`mailto:${site.email}?subject=${encodeURIComponent(`Booking enquiry: ${artist.name}`)}`}
                className="mt-3 block border border-white/15 p-5 text-[13px] text-industrial transition-colors hover:border-acid/60 hover:text-offwhite"
              >
                Email the desk about {artist.name} →
              </a>
            </aside>
          </div>
        </section>

        <Marquee items={[artist.name, artist.genre, 'BOOKINGS OPEN', artist.city.split(',')[0]]} ariaLabel="Artist keywords" />
      </main>
      <SiteFooter />
      <JsonLd
        data={[
          profileSchema({
            name: artist.name,
            headline: artist.headline,
            bio: artist.bio,
            url: `${site.url}/roster/${artist.id}`,
            genre: artist.genre,
            platforms: artist.platforms,
          }),
          breadcrumbSchema([
            { name: 'GATEZERO', path: '/' },
            { name: 'Roster', path: '/roster' },
            { name: artist.name, path: `/roster/${artist.id}` },
          ]),
        ]}
      />
    </>
  );
}
