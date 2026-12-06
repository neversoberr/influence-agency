import Link from 'next/link';
import type { Metadata } from 'next';
import { SiteHeader } from '@/components/site/header';
import { SiteFooter } from '@/components/site/footer';
import { RegisterForm } from '@/components/forms/register-form';
import { BreadcrumbTrail } from '@/components/site/breadcrumb';
import { creatorPlan } from '@/lib/site';
import { pageMetadata } from '@/lib/seo';

export const metadata: Metadata = pageMetadata({
  title: 'Creator sign-up — workspace access',
  description:
    'Create a GATEZERO creator account to track briefs, deliverables and payouts in one workspace.',
  path: '/creators/join',
});

export default function CreatorJoinPage() {
  return (
    <>
      <SiteHeader />
      <main id="main">
        <div className="border-b border-white/15">
          <div className="gz-container py-5">
            <BreadcrumbTrail
              items={[
                { name: 'GATEZERO', path: '/' },
                { name: 'For creators', path: '/for-creators' },
                { name: 'Sign up', path: '/creators/join' },
              ]}
            />
          </div>
        </div>

        <section className="gz-container grid gap-10 py-10 lg:grid-cols-2 lg:py-16">
          <div>
            <p className="gz-label-acid">GZ_ACCOUNT / CREATOR</p>
            <h1 className="gz-display mt-4 text-[clamp(2.25rem,6vw,4.25rem)] text-offwhite">
              YOUR
              <br />
              DETAILS,
              <br />
              ONE <span className="text-acid">DESK.</span>
            </h1>
            <p className="mt-5 max-w-md text-base leading-relaxed text-industrial">
              An account tracks your briefs, contracts, deliverables and payouts. It does not replace
              the application — the roster is still vetted.
            </p>
            <ul className="mt-7 border-t border-white/15">
              {creatorPlan.points.map((p) => (
                <li key={p} className="flex items-start gap-2 border-b border-white/15 py-3 text-[13px] text-industrial">
                  <span className="text-acid" aria-hidden="true">▸</span>
                  {p}
                </li>
              ))}
            </ul>
            <p className="mt-5 text-[13px] text-industrial">
              Not applied yet?{' '}
              <Link href="/creators/apply" className="gz-link-underline text-offwhite">
                Apply to the roster
              </Link>{' '}
              first.
            </p>
          </div>

          <div className="border border-white/15 p-5 sm:p-7">
            <RegisterForm defaultRole="CREATOR" roleLabel="Creator" />
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
