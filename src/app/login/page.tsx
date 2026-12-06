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
    <main id="main" className="grid min-h-screen lg:grid-cols-2">
      <div className="flex flex-col justify-center px-6 py-12 sm:px-12 lg:px-20">
        <div className="mx-auto w-full max-w-sm">
          <Logo />
          <h1 className="mt-8 text-2xl font-bold tracking-tight text-slate-900">Sign in</h1>
          <p className="mt-2 text-sm text-slate-600">
            Brand accounts open the campaign workspace. Creator accounts show briefs and payouts.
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
              />
            </div>
            {error && (
              <p role="alert" className="rounded-lg bg-red-50 px-3 py-2 text-sm text-red-700">
                {error}
              </p>
            )}
            <Button type="submit" variant="secondary" className="w-full" size="lg" disabled={loading}>
              {loading ? 'Signing in…' : 'Sign in'}
            </Button>
          </form>

          <p className="mt-6 text-sm text-slate-600">
            No account?{' '}
            <Link href="/register" className="font-semibold text-sky-700 hover:underline">
              Create one
            </Link>{' '}
            or{' '}
            <Link href="/brief" className="font-semibold text-sky-700 hover:underline">
              send a brief without an account
            </Link>
            .
          </p>
        </div>
      </div>

      <div className="hidden bg-slate-900 p-12 text-white lg:flex lg:flex-col lg:justify-center">
        <div className="mx-auto max-w-md">
          <h2 className="text-2xl font-bold">Everything in one workspace</h2>
          <ul className="mt-6 space-y-3 text-slate-300">
            {[
              'Campaigns, deliverables and approvals in one place',
              'Consolidated invoices with commission itemised',
              'Creator payouts tracked to completion',
              'Reports ready for finance the week the campaign closes',
            ].map((item) => (
              <li key={item} className="flex gap-2.5">
                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-sky-400" />
                {item}
              </li>
            ))}
          </ul>
          <p className="mt-8 rounded-xl bg-slate-800 p-4 text-sm text-slate-300">
            Demo seed accounts use the password <code className="rounded bg-slate-900 px-1.5 py-0.5">password123</code>{' '}
            after running <code className="rounded bg-slate-900 px-1.5 py-0.5">npm run db:seed</code>.
          </p>
        </div>
      </div>
    </main>
  );
}

export default function LoginPage() {
  return (
    <Suspense fallback={<div className="flex min-h-screen items-center justify-center text-slate-500">Loading…</div>}>
      <LoginForm />
    </Suspense>
  );
}
