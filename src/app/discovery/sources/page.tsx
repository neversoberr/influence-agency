import type { Metadata } from 'next';
import { SiteHeader } from '@/components/site/header';
import { SiteFooter } from '@/components/site/footer';
import { BreadcrumbTrail } from '@/components/site/breadcrumb';
import { Badge } from '@/components/ui/badge';
import { pageMetadata } from '@/lib/seo';
import { allProviders } from '@/lib/discovery/providers/sample';

export const metadata: Metadata = pageMetadata({
  title: 'Data sources and permissions',
  description:
    'Every creator record in GATEZERO Discovery carries its source, permission basis and collection date. This is the source register, including what is not operational yet.',
  path: '/discovery/sources',
  noIndex: true,
});

const permissionCopy: Record<string, string> = {
  public: 'Publicly visible information, used only where platform terms allow it.',
  licensed: 'Covered by a commercial licence or provider agreement.',
  creator_authorised: 'Granted by the creator through an explicit consent flow, revocable at any time.',
  self_declared: 'Supplied by the creator about themselves.',
};

export default function SourcesPage() {
  return (
    <>
      <SiteHeader />
      <main id="main">
        <div className="border-b border-white/15">
          <div className="gz-container py-5">
            <BreadcrumbTrail
              items={[
                { name: 'GATEZERO', path: '/' },
                { name: 'Discovery', path: '/discovery' },
                { name: 'Sources', path: '/discovery/sources' },
              ]}
            />
          </div>
        </div>

        <section className="border-b border-white/15">
          <div className="gz-container py-8">
            <p className="gz-label-acid">GZ_SOURCE_REGISTER</p>
            <h1 className="gz-display mt-3 text-[clamp(2rem,5.5vw,3.75rem)] text-offwhite">
              WHAT WE CAN
              <br />
              ACTUALLY SEE.
            </h1>
            <p className="mt-4 max-w-2xl text-sm leading-relaxed text-industrial">
              Instagram&apos;s API is not an unrestricted directory of every account. Discovery is therefore built on
              provider adapters, and each one declares what it can provide, on what permission basis, and what it
              needs before it can run at all. A platform badge is not evidence; a source and a timestamp are.
            </p>
          </div>
        </section>

        <section className="gz-container py-8">
          <div className="overflow-x-auto border border-white/15">
            <table className="w-full min-w-[860px] text-left">
              <thead className="border-b border-white/15">
                <tr>
                  {['SOURCE', 'STATUS', 'PERMISSION', 'CAPABILITIES', 'SCOPE', 'REQUIREMENTS'].map((h) => (
                    <th key={h} className="px-3 py-2.5 font-mono text-[9px] font-normal uppercase tracking-[0.14em] text-concrete">
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-white/10">
                {allProviders.map((provider) => {
                  const status = provider.status();
                  return (
                    <tr key={provider.id} className="align-top">
                      <td className="px-3 py-3">
                        <p className="font-sans text-[12px] font-semibold uppercase tracking-[-0.01em] text-offwhite">{provider.label}</p>
                        <p className="font-mono text-[9px] tracking-[0.06em] text-concrete">{provider.id}</p>
                      </td>
                      <td className="px-3 py-3">
                        <Badge variant={status === 'ready' ? 'success' : 'muted'}>{status.replace('_', ' ')}</Badge>
                      </td>
                      <td className="px-3 py-3">
                        <p className="font-mono text-[10px] uppercase tracking-[0.08em] text-industrial">{provider.source.permission}</p>
                        <p className="mt-1 max-w-[180px] text-[10px] leading-snug text-concrete">
                          {permissionCopy[provider.source.permission]}
                        </p>
                      </td>
                      <td className="px-3 py-3">
                        <div className="flex flex-wrap gap-1">
                          {provider.capabilities.map((cap) => (
                            <span key={cap} className="border border-white/15 px-1 py-0.5 font-mono text-[8px] uppercase tracking-[0.08em] text-industrial">
                              {cap}
                            </span>
                          ))}
                        </div>
                      </td>
                      <td className="px-3 py-3 text-[11px] leading-snug text-industrial">{provider.source.scope}</td>
                      <td className="px-3 py-3">
                        <ul className="space-y-1">
                          {provider.requirements.map((req) => (
                            <li key={req} className="flex items-start gap-1.5 text-[10px] leading-snug text-concrete">
                              <span className="mt-0.5 text-acid" aria-hidden="true">▸</span>
                              {req}
                            </li>
                          ))}
                        </ul>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          <div className="mt-6 grid gap-px border border-white/15 bg-white/15 sm:grid-cols-2">
            {[
              ['NO SCRAPING', 'No unauthorised scraping, and no claim of access to private account data.'],
              ['NO FAKE METRICS', 'Follower counts, engagement, audience geography and rates are never invented, and missing values stay missing.'],
              ['EVERY INFERENCE LABELLED', 'AI output stores model version, confidence and analysis date, and is kept separate from verified facts.'],
              ['FRESHNESS IS PART OF THE DATA', 'A metric carries its collection date and permission basis. A 90-day-old follower count is labelled outdated, not treated as current.'],
              ['LOCATION IS TWO THINGS', 'Creator location and audience location are stored and displayed separately. Living in Mumbai is not evidence of a Mumbai audience.'],
              ['CORRECTION AND DELETION', 'Creator records support correction and deletion requests, with an audit trail of who changed what.'],
            ].map(([title, body]) => (
              <div key={title} className="bg-void p-4">
                <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-acid">{title}</p>
                <p className="mt-1.5 text-[12px] leading-relaxed text-industrial">{body}</p>
              </div>
            ))}
          </div>

          <p className="mt-6 font-mono text-[9px] uppercase leading-relaxed tracking-[0.1em] text-concrete">
            THE REALISTIC PROMISE IS THE LARGEST USEFUL CANDIDATE POOL AVAILABLE THROUGH PERMITTED AND TECHNICALLY
            SUPPORTED SOURCES — NOT EVERY INSTAGRAM CREATOR.
          </p>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
