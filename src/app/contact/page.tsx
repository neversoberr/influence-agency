import Link from 'next/link';
import type { Metadata } from 'next';
import { SiteHeader } from '@/components/site/header';
import { SiteFooter } from '@/components/site/footer';
import { BreadcrumbTrail } from '@/components/site/breadcrumb';
import { site } from '@/lib/site';
import { breadcrumbSchema, pageMetadata } from '@/lib/seo';
import { JsonLd } from '@/components/seo/json-ld';

export const metadata: Metadata = pageMetadata({
  title: 'Contact the desk',
  description:
    'Email, call or send a brief. GATEZERO replies to campaign briefs within two working days and creator applications within a week.',
  path: '/contact',
});

const channels = [
  { code: 'GZ_C1', label: 'Campaigns', detail: site.email, href: `mailto:${site.email}`, note: 'Brands, agencies, in-house teams' },
  { code: 'GZ_C2', label: 'Creators', detail: site.creatorEmail, href: `mailto:${site.creatorEmail}`, note: 'Roster, payouts, contracts' },
  { code: 'GZ_C3', label: 'Phone', detail: site.phone, href: `tel:${site.phone.replace(/\s/g, '')}`, note: 'Mon–Fri, 10:00–18:00 UK' },
  { code: 'GZ_C4', label: 'Post', detail: site.address, href: null, note: 'By appointment' },
];

export default function ContactPage() {
  return (
    <>
      <SiteHeader />
      <main id="main">
        <div className="border-b border-white/15">
          <div className="gz-container py-5">
            <BreadcrumbTrail items={[{ name: 'GATEZERO', path: '/' }, { name: 'Contact', path: '/contact' }]} />
          </div>
        </div>

        <section className="relative overflow-hidden border-b border-white/15">
          <div className="pointer-events-none absolute inset-0 gz-grid-lines opacity-30" aria-hidden="true" />
          <div className="gz-container relative py-12 lg:py-16">
            <p className="gz-label-acid">GZ_CONTACT</p>
            <h1 className="gz-display mt-5 text-[clamp(2.5rem,7.5vw,5.5rem)] text-offwhite">
              TALK TO
              <br />
              A HUMAN<span className="text-acid">.</span>
            </h1>
            <p className="mt-6 max-w-xl text-base leading-relaxed text-industrial sm:text-lg">
              No chatbot, no discovery call gate. Email the desk, call between ten and six, or send a
              date and we will come back with availability.
            </p>
          </div>
        </section>

        <section className="gz-container grid gap-10 py-10 lg:grid-cols-[1fr_1fr] lg:py-14">
          <div>
            <p className="gz-label-acid">GZ_CHANNELS / 04</p>
            <div className="mt-4 grid gap-px border border-white/15 bg-white/15">
              {channels.map((c) => {
                const inner = (
                  <>
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-[10px] tracking-[0.16em] text-concrete">{c.code}</span>
                      {c.href && <span aria-hidden="true" className="font-mono text-xs text-acid">↗</span>}
                    </div>
                    <p className="mt-3 font-mono text-[10px] uppercase tracking-[0.16em] text-acid">{c.label}</p>
                    <p className="mt-1.5 font-sans text-base font-semibold leading-snug text-offwhite">{c.detail}</p>
                    <p className="mt-1 text-[12px] text-concrete">{c.note}</p>
                  </>
                );
                return c.href ? (
                  <a key={c.code} href={c.href} className="group bg-void p-5 transition-colors duration-fast hover:bg-white/[0.04]">
                    {inner}
                  </a>
                ) : (
                  <div key={c.code} className="bg-void p-5">
                    {inner}
                  </div>
                );
              })}
            </div>

            <div className="mt-4 border border-white/15 p-5">
              <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-acid">GZ_RESPONSE_TIMES</p>
              <ul className="mt-3 space-y-2">
                {[
                  ['Campaign brief', '2 working days'],
                  ['Creator application', '7 days'],
                  ['Invoice query', '1 working day'],
                  ['Urgent launch within 72h', 'Same day — call'],
                ].map(([k, v]) => (
                  <li key={k} className="flex items-baseline justify-between gap-3 border-b border-white/10 pb-2 last:border-0 last:pb-0">
                    <span className="text-[13px] text-industrial">{k}</span>
                    <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-offwhite">{v}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="space-y-3">
            <div className="border border-acid bg-acid p-6 text-void">
              <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-void/70">FASTEST ROUTE</p>
              <h2 className="mt-3 font-sans text-2xl font-black uppercase leading-none tracking-[-0.02em]">
                Send the brief
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-void/80">
                Six fields: objective, audience, platforms, deliverables, budget, timing. That is enough
                for us to shortlist and quote.
              </p>
              <Link
                href="/brief"
                className="mt-5 inline-flex h-12 items-center border border-void bg-void px-5 font-mono text-[11px] uppercase tracking-[0.16em] text-acid transition-colors hover:bg-transparent hover:text-void"
              >
                Brief form ↗
              </Link>
            </div>

            <div className="border border-white/15 p-6">
              <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-acid">CREATORS</p>
              <h2 className="mt-3 font-sans text-xl font-bold uppercase leading-tight tracking-[-0.01em] text-offwhite">
                Join the roster
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-industrial">
                Applications are reviewed weekly. Link the work you would want briefed.
              </p>
              <Link
                href="/creators/apply"
                className="mt-4 inline-flex h-11 items-center border border-white/30 px-4 font-mono text-[10px] uppercase tracking-[0.16em] text-offwhite transition-colors hover:border-acid hover:text-acid"
              >
                Apply ↗
              </Link>
            </div>

            <div className="border border-white/15 p-6">
              <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-acid">PRESS & PARTNERSHIPS</p>
              <p className="mt-3 text-sm leading-relaxed text-industrial">
                For partnerships, retained programmes or press, email the desk with &quot;partnership&quot;
                in the subject and it routes to the right person.
              </p>
              <a href={`mailto:${site.email}?subject=Partnership`} className="mt-4 inline-flex h-11 items-center border border-white/30 px-4 font-mono text-[10px] uppercase tracking-[0.16em] text-offwhite transition-colors hover:border-acid hover:text-acid">
                Email about a partnership ↗
              </a>
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
      <JsonLd data={breadcrumbSchema([{ name: 'GATEZERO', path: '/' }, { name: 'Contact', path: '/contact' }])} />
    </>
  );
}
