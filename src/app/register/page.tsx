import Link from 'next/link';
import type { Metadata } from 'next';
import { Logo } from '@/components/site/logo';
import { RegisterForm } from '@/components/forms/register-form';
import { pageMetadata } from '@/lib/seo';

export const metadata: Metadata = pageMetadata({
  title: 'Create an account',
  description: 'Create a GATEZERO booker or artist account to manage dates, invoices and payouts.',
  path: '/register',
});

export default function RegisterPage() {
  return (
    <main id="main" className="grid min-h-screen lg:grid-cols-[1fr_1fr]">
      <div className="flex flex-col justify-between border-b border-white/15 p-6 sm:p-10 lg:border-b-0 lg:border-r">
        <Link href="/" className="inline-flex">
          <Logo />
        </Link>
        <div className="mx-auto w-full max-w-sm py-12">
          <p className="gz-label-acid">GZ_ACCESS / NEW</p>
          <h1 className="gz-display mt-4 text-[clamp(2rem,5vw,3rem)] text-offwhite">
            MAKE
            <br />
            AN
            <br />
            ACCOUNT<span className="text-acid">.</span>
          </h1>
          <div className="mt-8">
            <RegisterForm defaultRole="BRAND" roleLabel="Booker or artist" />
          </div>
        </div>
        <p className="font-mono text-[9px] uppercase tracking-[0.14em] text-concrete">
          GATEZERO® / BOOKINGS OPEN / EU + UK
        </p>
      </div>

      <div className="relative hidden overflow-hidden lg:flex lg:flex-col lg:justify-center">
        <div className="pointer-events-none absolute inset-0 gz-grid-lines opacity-40" aria-hidden="true" />
        <div className="relative p-12">
          <p className="gz-label-acid">GZ_TWO_DOORS</p>
          <h2 className="gz-display mt-4 text-[clamp(2rem,4vw,3.25rem)] text-offwhite">
            ONE GATE.
            <br />
            <span className="text-acid">TWO SIDES.</span>
          </h2>
          <div className="mt-8 grid gap-px border border-white/15 bg-white/15">
            <div className="bg-void p-5">
              <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-acid">BOOKERS</p>
              <p className="mt-2 text-[13px] leading-relaxed text-industrial">
                Shortlists, holds, contracts and one consolidated invoice per night.
              </p>
            </div>
            <div className="bg-void p-5">
              <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-acid">ARTISTS</p>
              <p className="mt-2 text-[13px] leading-relaxed text-industrial">
                Dates that fit your sound, contracts you approve, fees paid in thirty days.
              </p>
            </div>
          </div>
          <p className="mt-6 text-[12px] leading-relaxed text-industrial">
            Applying to the roster is a separate step —{' '}
            <Link href="/artists/apply" className="text-acid underline underline-offset-2">
              apply here
            </Link>
            .
          </p>
        </div>
      </div>
    </main>
  );
}
