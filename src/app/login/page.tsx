'use client';

import { Suspense, useState } from 'react';
import { signIn } from 'next-auth/react';
import { useRouter, useSearchParams } from 'next/navigation';
import Link from 'next/link';
import { Logo } from '@/components/site/logo';
import { Input, Label } from '@/components/ui/input';
import { Button } from '@/components/ui/button';

function LoginForm() {
  const router = useRouter();
  const params = useSearchParams();
  const callbackUrl = params.get('callbackUrl') ?? '/';
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  async function handleSubmit(event: React.FormEvent) {
    event.preventDefault();
    setLoading(true);
    setError('');
    const result = await signIn('credentials', { email, password, redirect: false, callbackUrl });
    setLoading(false);
    if (result?.error) {
      setError('Those details did not match an account. Check your email and password.');
      return;
    }
    router.push(result?.url ?? callbackUrl);
    router.refresh();
  }

  return (
    <main id="main" className="grid min-h-screen lg:grid-cols-[1fr_1fr]">
      <div className="flex flex-col justify-between border-b border-white/15 p-6 sm:p-10 lg:border-b-0 lg:border-r">
        <Link href="/" className="inline-flex">
          <Logo />
        </Link>
        <div className="mx-auto w-full max-w-sm py-12">
          <p className="gz-label-acid">GZ_ACCESS</p>
          <h1 className="gz-display mt-4 text-[clamp(2rem,5vw,3rem)] text-offwhite">
            SIGN
            <br />
            IN<span className="text-acid">.</span>
          </h1>
          <p className="mt-4 text-sm leading-relaxed text-industrial">
            Brand accounts open the campaign workspace. Creator accounts show briefs, deliverables and
            payouts.
          </p>

          <form onSubmit={handleSubmit} className="mt-8 space-y-4">
            <div>
              <Label htmlFor="email">Email</Label>
              <Input
                id="email"
                type="email"
                autoComplete="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="YOU@DOMAIN.CO"
              />
            </div>
            <div>
              <Label htmlFor="password">Password</Label>
              <Input
                id="password"
                type="password"
                autoComplete="current-password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
              />
            </div>
            {error && (
              <p role="alert" className="border-l-2 border-red-500 pl-3 text-[13px] text-red-400">
                {error}
              </p>
            )}
            <Button type="submit" variant="acid" size="lg" className="w-full" disabled={loading}>
              {loading ? 'Signing in…' : 'Sign in ↗'}
            </Button>
          </form>

          <p className="mt-6 text-[13px] leading-relaxed text-industrial">
            No account?{' '}
            <Link href="/register" className="text-acid underline underline-offset-2">
              Create one
            </Link>{' '}
            or{' '}
            <Link href="/brief" className="text-acid underline underline-offset-2">
              send a brief without an account
            </Link>
            .
          </p>
        </div>
        <p className="font-mono text-[9px] uppercase tracking-[0.14em] text-concrete">
          GATEZERO® / BOOKINGS OPEN / EU + UK
        </p>
      </div>

      <div className="relative hidden overflow-hidden lg:flex lg:flex-col lg:justify-center">
        <div className="pointer-events-none absolute inset-0 gz-grid-lines opacity-40" aria-hidden="true" />
        <div className="relative p-12">
          <p className="gz-label-acid">GZ_WORKSPACE</p>
          <h2 className="gz-display mt-4 text-[clamp(2rem,4vw,3.25rem)] text-offwhite">
            EVERYTHING
            <br />
            IN ONE
            <br />
            <span className="text-acid">PLACE.</span>
          </h2>
          <ul className="mt-8 border-t border-white/15">
            {[
              'Campaigns, holds and contracts in one view',
              'Deliverables and approvals tracked to sign-off',
              'One consolidated invoice with commission itemised',
              'Creator payouts tracked to completion',
            ].map((item) => (
              <li key={item} className="flex items-start gap-2 border-b border-white/15 py-3 text-[13px] text-industrial">
                <span className="text-acid" aria-hidden="true">▸</span>
                {item}
              </li>
            ))}
          </ul>
          <p className="mt-8 border border-white/15 bg-white/[0.02] p-4 text-[12px] leading-relaxed text-industrial">
            Demo accounts use the password{' '}
            <code className="border border-white/20 px-1 font-mono text-offwhite">password123</code> after running{' '}
            <code className="border border-white/20 px-1 font-mono text-offwhite">npm run db:seed</code>.
          </p>
        </div>
      </div>
    </main>
  );
}

export default function LoginPage() {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-screen items-center justify-center font-mono text-xs uppercase tracking-[0.16em] text-concrete">
          Loading…
        </div>
      }
    >
      <LoginForm />
    </Suspense>
  );
}
