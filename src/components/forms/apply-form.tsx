'use client';

import { useState } from 'react';
import { CheckCircle2, Loader2 } from 'lucide-react';
import { Input, Label, Select, Textarea } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { site } from '@/lib/site';
import { rosterNiches } from '@/lib/roster';

export function ApplyForm() {
  const [status, setStatus] = useState<'idle' | 'sending' | 'done' | 'error'>('idle');
  const [error, setError] = useState('');
  const [platforms, setPlatforms] = useState<string[]>(['Instagram']);

  const toggle = (platform: string) =>
    setPlatforms((prev) => (prev.includes(platform) ? prev.filter((p) => p !== platform) : [...prev, platform]));

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus('sending');
    setError('');
    const form = new FormData(event.currentTarget);

    const payload = {
      name: String(form.get('name') ?? ''),
      email: String(form.get('email') ?? ''),
      headline: String(form.get('headline') ?? ''),
      niche: String(form.get('niche') ?? ''),
      bio: String(form.get('bio') ?? ''),
      website: String(form.get('website') ?? ''),
      audienceSize: Number(form.get('audienceSize') ?? 0) || undefined,
      avgEngagement: Number(form.get('avgEngagement') ?? 0) || undefined,
      rateMin: Number(form.get('rateMin') ?? 0) || undefined,
      rateMax: Number(form.get('rateMax') ?? 0) || undefined,
      country: String(form.get('country') ?? ''),
      platforms,
    };

    try {
      const res = await fetch('/api/creators/apply', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        throw new Error(typeof data.error === 'string' ? data.error : 'Something went wrong.');
      }
      setStatus('done');
    } catch (err) {
      setStatus('error');
      setError((err as Error).message);
    }
  }

  if (status === 'done') {
    return (
      <div className="rounded-xl border border-emerald-200 bg-emerald-50 p-6 text-center">
        <CheckCircle2 className="mx-auto h-10 w-10 text-emerald-600" aria-hidden="true" />
        <h2 className="mt-3 text-lg font-semibold text-slate-900">Application received</h2>
        <p className="mx-auto mt-2 max-w-md text-sm text-slate-700">
          We review applications weekly and will reply either way. Questions? Email{' '}
          <a href={`mailto:${site.creatorEmail}`} className="font-semibold text-emerald-800 hover:underline">
            {site.creatorEmail}
          </a>
          .
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="space-y-5">
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <Label htmlFor="name">Name</Label>
          <Input id="name" name="name" required autoComplete="name" placeholder="Maya Rodriguez" />
        </div>
        <div>
          <Label htmlFor="email">Email</Label>
          <Input id="email" name="email" type="email" required autoComplete="email" placeholder="you@email.com" />
        </div>
      </div>

      <div>
        <Label htmlFor="headline">One line about your content</Label>
        <Input id="headline" name="headline" required placeholder="Fashion & lifestyle creator turning everyday outfits into saves" />
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <Label htmlFor="niche">Primary niche</Label>
          <Select id="niche" name="niche" required defaultValue="">
            <option value="" disabled>
              Select a niche
            </option>
            {rosterNiches.map((n) => (
              <option key={n} value={n}>
                {n}
              </option>
            ))}
            <option value="Other">Other</option>
          </Select>
        </div>
        <div>
          <Label htmlFor="country">Based in</Label>
          <Input id="country" name="country" placeholder="London, UK" />
        </div>
      </div>

      <fieldset>
        <legend className="mb-2 text-sm font-medium text-slate-700">Platforms</legend>
        <div className="flex flex-wrap gap-2">
          {site.platforms.map((platform) => {
            const active = platforms.includes(platform);
            return (
              <button
                key={platform}
                type="button"
                aria-pressed={active}
                onClick={() => toggle(platform)}
                className={`rounded-full border px-3.5 py-1.5 text-sm font-medium transition ${
                  active
                    ? 'border-sky-600 bg-sky-50 text-sky-700'
                    : 'border-slate-200 bg-white text-slate-600 hover:bg-slate-50'
                }`}
              >
                {platform}
              </button>
            );
          })}
        </div>
      </fieldset>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <Label htmlFor="audienceSize">Total audience</Label>
          <Input id="audienceSize" name="audienceSize" type="number" min="0" placeholder="250000" />
        </div>
        <div>
          <Label htmlFor="avgEngagement">Average engagement %</Label>
          <Input id="avgEngagement" name="avgEngagement" type="number" step="0.1" min="0" max="100" placeholder="4.2" />
        </div>
        <div>
          <Label htmlFor="rateMin">Rate from (£ per post)</Label>
          <Input id="rateMin" name="rateMin" type="number" min="0" placeholder="1500" />
        </div>
        <div>
          <Label htmlFor="rateMax">Rate up to (£ per post)</Label>
          <Input id="rateMax" name="rateMax" type="number" min="0" placeholder="4000" />
        </div>
      </div>

      <div>
        <Label htmlFor="website">Main profile link</Label>
        <Input id="website" name="website" placeholder="https://instagram.com/yourhandle" />
      </div>

      <div>
        <Label htmlFor="bio">Tell us about your audience</Label>
        <Textarea id="bio" name="bio" placeholder="Who follows you, where they are, what they buy, and what brands you have worked with." />
      </div>

      {status === 'error' && (
        <p role="alert" className="rounded-lg bg-red-50 px-3 py-2 text-sm text-red-700">
          {error || 'Something went wrong. Please email us instead.'}
        </p>
      )}

      <div className="flex flex-col gap-3 border-t border-slate-100 pt-5 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-xs text-slate-500">Free to apply. Free to be listed. No exclusivity.</p>
        <Button type="submit" variant="secondary" size="lg" disabled={status === 'sending'}>
          {status === 'sending' && <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />}
          {status === 'sending' ? 'Submitting…' : 'Submit application'}
        </Button>
      </div>
    </form>
  );
}
