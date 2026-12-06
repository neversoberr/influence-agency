'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Input, Select, Textarea, Label } from '@/components/ui/input';

export function ApplyForm({ niches, platforms }: { niches: string[]; platforms: string[] }) {
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [error, setError] = useState<string | null>(null);

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const fd = new FormData(form);
    const selectedPlatforms = platforms.filter((p) => fd.get(`platform-${p}`) === 'on');

    if (selectedPlatforms.length === 0) {
      setStatus('error');
      setError('Select at least one platform you publish on.');
      return;
    }

    const payload = {
      name: String(fd.get('name') ?? ''),
      email: String(fd.get('email') ?? ''),
      niche: String(fd.get('niche') ?? ''),
      city: String(fd.get('city') ?? ''),
      audience: String(fd.get('audience') ?? ''),
      link: String(fd.get('link') ?? ''),
      bio: String(fd.get('bio') ?? ''),
      rateMin: String(fd.get('rateMin') ?? ''),
      platforms: selectedPlatforms,
      consent: true,
    };

    setStatus('loading');
    setError(null);

    try {
      const res = await fetch('/api/creators/apply', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      const json = await res.json().catch(() => ({}));
      if (!res.ok || json.ok !== true) throw new Error(json.error ?? 'Could not submit the application.');
      setStatus('success');
      form.reset();
    } catch (err) {
      setStatus('error');
      setError(err instanceof Error ? err.message : 'Something went wrong.');
    }
  }

  if (status === 'success') {
    return (
      <div role="status" aria-live="polite" className="py-6">
        <div className="flex h-12 w-12 items-center justify-center border border-acid bg-acid font-mono text-lg text-void">
          ✓
        </div>
        <h2 className="gz-h2 mt-5 text-3xl">Application received</h2>
        <p className="mt-2 text-sm leading-relaxed text-industrial">
          Applications are reviewed weekly. If the roster has room in your niche, the desk replies
          with next steps. If not, you will still get a reply — a real one.
        </p>
        <div className="mt-6 flex flex-wrap gap-2">
          <Button variant="acid" asChild>
            <Link href="/for-creators">How representation works</Link>
          </Button>
          <Button variant="outline" onClick={() => setStatus('idle')}>
            Submit another
          </Button>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="space-y-4" noValidate>
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <Label htmlFor="name">Your name *</Label>
          <Input id="name" name="name" required placeholder="MARA OKAFOR" />
        </div>
        <div>
          <Label htmlFor="email">Email *</Label>
          <Input id="email" name="email" type="email" required placeholder="YOU@DOMAIN.CO" />
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <Label htmlFor="niche">Primary niche *</Label>
          <Select id="niche" name="niche" required defaultValue="">
            <option value="" disabled>
              SELECT A NICHE
            </option>
            {niches.map((n) => (
              <option key={n} value={n}>
                {n.toUpperCase()}
              </option>
            ))}
          </Select>
        </div>
        <div>
          <Label htmlFor="city">Based in *</Label>
          <Input id="city" name="city" required placeholder="LONDON, UK" />
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <Label htmlFor="audience">Total audience</Label>
          <Input id="audience" name="audience" type="number" min={0} placeholder="96000" />
        </div>
        <div>
          <Label htmlFor="rateMin">Rate floor (GBP)</Label>
          <Input id="rateMin" name="rateMin" type="number" min={0} placeholder="900" />
        </div>
      </div>

      <fieldset>
        <legend className="mb-2 block font-mono text-[11px] uppercase tracking-[0.18em] text-concrete">
          Platforms *
        </legend>
        <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
          {platforms.map((p) => (
            <label
              key={p}
              className="flex cursor-pointer items-center gap-2 border border-white/15 px-2.5 py-2 text-[11px] uppercase tracking-[0.1em] text-industrial transition-colors hover:border-white/40 has-[:checked]:border-acid has-[:checked]:text-acid"
            >
              <input
                type="checkbox"
                name={`platform-${p}`}
                className="h-3 w-3 appearance-none border border-white/40 checked:border-acid checked:bg-acid"
              />
              {p}
            </label>
          ))}
        </div>
      </fieldset>

      <div>
        <Label htmlFor="link">Best profile or portfolio link *</Label>
        <Input id="link" name="link" type="url" required placeholder="HTTPS://INSTAGRAM.COM/..." />
        <p className="mt-1.5 font-mono text-[9px] uppercase tracking-[0.12em] text-concrete">
          Link the platform where your best-performing work lives.
        </p>
      </div>

      <div>
        <Label htmlFor="bio">Short bio *</Label>
        <Textarea
          id="bio"
          name="bio"
          required
          rows={4}
          minLength={40}
          placeholder="WHAT YOU MAKE, WHO WATCHES IT, WHAT BRANDS HAVE WORKED FOR YOU…"
        />
      </div>

      <div className="flex items-start gap-3 border border-white/15 bg-white/[0.02] p-3">
        <input
          id="consent"
          name="consent"
          type="checkbox"
          required
          className="mt-0.5 h-4 w-4 shrink-0 appearance-none border border-white/40 checked:border-acid checked:bg-acid"
        />
        <label htmlFor="consent" className="text-[12px] leading-relaxed text-industrial">
          I agree to GATEZERO reviewing this application under the{' '}
          <Link href="/legal/creator-terms" className="text-acid underline underline-offset-2">
            creator terms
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
        {status === 'loading' ? 'Submitting…' : 'Submit application ↗'}
      </Button>
      <p className="text-center font-mono text-[9px] uppercase tracking-[0.14em] text-concrete">
        Free to apply · No exclusivity · Reviewed weekly
      </p>
    </form>
  );
}
