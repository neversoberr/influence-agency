'use client';

import { useState } from 'react';
import { signIn } from 'next-auth/react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { Logo } from '@/components/site/logo';
import { Input, Label, Select } from '@/components/ui/input';
import { Button } from '@/components/ui/button';

export default function RegisterPage() {
  const router = useRouter();
  const [form, setForm] = useState({ name: '', email: '', password: '', role: 'BRAND', companyName: '' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const update = (key: string, value: string) => setForm((prev) => ({ ...prev, [key]: value }));

  async function handleSubmit(event: React.FormEvent) {
    event.preventDefault();
    setLoading(true);
    setError('');

    try {
      const res = await fetch('/api/auth/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(typeof data.error === 'string' ? data.error : 'Could not create the account.');

      const result = await signIn('credentials', {
        email: form.email,
        password: form.password,
        redirect: false,
      });
      router.push(result?.ok ? (form.role === 'INFLUENCER' ? '/influencer/dashboard' : '/brands/dashboard') : '/login');
      router.refresh();
    } catch (err) {
      setError((err as Error).message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <main id="main" className="grid min-h-screen lg:grid-cols-2">
      <div className="flex flex-col justify-center px-6 py-12 sm:px-12 lg:px-20">
        <div className="mx-auto w-full max-w-sm">
          <Logo />
          <h1 className="mt-8 text-2xl font-bold tracking-tight text-slate-900">Create an account</h1>
          <p className="mt-2 text-sm text-slate-600">
            Brands get the campaign workspace. Creators get briefs and payouts.
          </p>

          <form onSubmit={handleSubmit} className="mt-8 space-y-4">
            <div>
              <Label htmlFor="role">I am a</Label>
              <Select id="role" value={form.role} onChange={(e) => update('role', e.target.value)}>
                <option value="BRAND">Brand or agency</option>
                <option value="INFLUENCER">Creator</option>
              </Select>
            </div>
            <div>
              <Label htmlFor="name">Name</Label>
              <Input id="name" required autoComplete="name" value={form.name} onChange={(e) => update('name', e.target.value)} />
            </div>
            {form.role === 'BRAND' && (
              <div>
                <Label htmlFor="companyName">Company</Label>
                <Input id="companyName" autoComplete="organization" value={form.companyName} onChange={(e) => update('companyName', e.target.value)} />
              </div>
            )}
            <div>
              <Label htmlFor="email">Email</Label>
              <Input id="email" type="email" required autoComplete="email" value={form.email} onChange={(e) => update('email', e.target.value)} />
            </div>
            <div>
              <Label htmlFor="password">Password</Label>
              <Input
                id="password"
                type="password"
                required
                minLength={8}
                autoComplete="new-password"
                value={form.password}
                onChange={(e) => update('password', e.target.value)}
              />
              <p className="mt-1 text-xs text-slate-500">At least 8 characters.</p>
            </div>
            {error && (
              <p role="alert" className="rounded-lg bg-red-50 px-3 py-2 text-sm text-red-700">
                {error}
              </p>
            )}
            <Button type="submit" variant="secondary" className="w-full" size="lg" disabled={loading}>
              {loading ? 'Creating account…' : 'Create account'}
            </Button>
          </form>

          <p className="mt-6 text-sm text-slate-600">
            Already have an account?{' '}
            <Link href="/login" className="font-semibold text-sky-700 hover:underline">
              Sign in
            </Link>
          </p>
          <p className="mt-3 text-xs text-slate-500">
            Creators: applying to the roster does not need an account —{' '}
            <Link href="/creators/apply" className="font-medium text-sky-700 hover:underline">
              use the application form
            </Link>
            .
          </p>
        </div>
      </div>

      <div className="hidden bg-slate-900 p-12 text-white lg:flex lg:flex-col lg:justify-center">
        <div className="mx-auto max-w-md">
          <h2 className="text-2xl font-bold">One partner, one login</h2>
          <p className="mt-3 text-slate-300">
            Briefs, campaigns, deliverables, invoices and payouts — visible to the people who need
            them, with permissions that match the role.
          </p>
          <ul className="mt-6 space-y-3 text-slate-300">
            {[
              'Brand workspace with campaign and invoice history',
              'Creator workspace with briefs, deliverables and payout status',
              'Admin view for agency operations',
            ].map((item) => (
              <li key={item} className="flex gap-2.5">
                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-sky-400" />
                {item}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </main>
  );
}
