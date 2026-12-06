'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Input, Label } from '@/components/ui/input';

export function RegisterForm({
  defaultRole = 'BRAND',
  roleLabel = 'Brand',
}: {
  defaultRole?: 'BRAND' | 'CREATOR';
  roleLabel?: string;
}) {
  const router = useRouter();
  const [role, setRole] = useState<'BRAND' | 'CREATOR'>(defaultRole);
  const [status, setStatus] = useState<'idle' | 'loading' | 'error'>('idle');
  const [error, setError] = useState<string | null>(null);

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const fd = new FormData(event.currentTarget);
    setStatus('loading');
    setError(null);

    try {
      const res = await fetch('/api/auth/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: String(fd.get('name') ?? ''),
          email: String(fd.get('email') ?? ''),
          password: String(fd.get('password') ?? ''),
          role,
        }),
      });
      const json = await res.json().catch(() => ({}));
      if (!res.ok || json.ok !== true) throw new Error(json.error ?? 'Could not create the account.');
      router.push(role === 'CREATOR' ? '/influencer/dashboard' : '/brands/dashboard');
      router.refresh();
    } catch (err) {
      setStatus('error');
      setError(err instanceof Error ? err.message : 'Something went wrong.');
    }
  }

  return (
    <form onSubmit={onSubmit} className="space-y-4">
      <div className="flex items-center justify-between">
        <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-acid">GZ_FORM / SIGN UP</p>
        <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-concrete">{roleLabel.toUpperCase()}</p>
      </div>

      <div>
        <Label htmlFor="reg-name">Name *</Label>
        <Input id="reg-name" name="name" required autoComplete="name" placeholder="FULL NAME OR CREATOR HANDLE" />
      </div>

      <div>
        <Label htmlFor="reg-email">Email *</Label>
        <Input id="reg-email" name="email" type="email" required autoComplete="email" placeholder="YOU@DOMAIN.CO" />
      </div>

      <div>
        <Label htmlFor="reg-password">Password *</Label>
        <Input
          id="reg-password"
          name="password"
          type="password"
          required
          minLength={8}
          autoComplete="new-password"
          placeholder="MINIMUM 8 CHARACTERS"
        />
      </div>

      <fieldset>
        <legend className="mb-2 block font-mono text-[11px] uppercase tracking-[0.18em] text-concrete">
          I am a *
        </legend>
        <div className="grid grid-cols-2 gap-px border border-white/15 bg-white/15">
          {(
            [
              { value: 'BRAND', label: 'Brand', hint: 'Brand / agency / in-house team' },
              { value: 'CREATOR', label: 'Creator', hint: 'Creator / influencer / publisher' },
            ] as const
          ).map((option) => (
            <button
              key={option.value}
              type="button"
              onClick={() => setRole(option.value)}
              aria-pressed={role === option.value}
              className={`bg-void px-3 py-3 text-left transition-colors duration-fast ${
                role === option.value ? 'bg-acid text-void' : 'text-industrial hover:bg-white/[0.04]'
              }`}
            >
              <span className="block font-mono text-[11px] uppercase tracking-[0.14em]">{option.label}</span>
              <span className={`mt-0.5 block text-[10px] ${role === option.value ? 'text-void/70' : 'text-concrete'}`}>
                {option.hint}
              </span>
            </button>
          ))}
        </div>
      </fieldset>

      <div className="flex items-start gap-3 border border-white/15 bg-white/[0.02] p-3">
        <input
          id="reg-consent"
          name="consent"
          type="checkbox"
          required
          className="mt-0.5 h-4 w-4 shrink-0 appearance-none border border-white/40 checked:border-acid checked:bg-acid"
        />
        <label htmlFor="reg-consent" className="text-[12px] leading-relaxed text-industrial">
          I agree to the{' '}
          <Link href="/legal/terms" className="text-acid underline underline-offset-2">
            terms
          </Link>{' '}
          and{' '}
          <Link href="/legal/privacy" className="text-acid underline underline-offset-2">
            privacy policy
          </Link>
          . *
        </label>
      </div>

      {error && (
        <p role="alert" className="border-l-2 border-red-500 pl-3 text-[13px] text-red-400">
          {error}
        </p>
      )}

      <Button type="submit" variant="acid" size="lg" className="w-full" disabled={status === 'loading'}>
        {status === 'loading' ? 'Creating account…' : 'Create account ↗'}
      </Button>

      <p className="text-center text-[12px] text-industrial">
        Already have an account?{' '}
        <Link href="/login" className="text-acid underline underline-offset-2">
          Log in
        </Link>
      </p>
    </form>
  );
}
