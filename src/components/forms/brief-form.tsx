'use client';

import { useState } from 'react';
import { CheckCircle2, Loader2 } from 'lucide-react';
import { Input, Label, Select, Textarea } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { site } from '@/lib/site';

const platformOptions = [...site.platforms];

const budgets = [
  { value: '3000', label: '£3,000 – £7,500' },
  { value: '7500', label: '£7,500 – £15,000' },
  { value: '15000', label: '£15,000 – £30,000' },
  { value: '30000', label: '£30,000 – £75,000' },
  { value: '75000', label: '£75,000+' },
];

export function BriefForm({ preselectedCreator }: { preselectedCreator?: string }) {
  const [status, setStatus] = useState<'idle' | 'sending' | 'done' | 'error'>('idle');
  const [error, setError] = useState('');
  const [selected, setSelected] = useState<string[]>([preselectedCreator ? 'Instagram' : 'Instagram', 'TikTok']);

  const toggle = (platform: string) =>
    setSelected((prev) => (prev.includes(platform) ? prev.filter((p) => p !== platform) : [...prev, platform]));

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus('sending');
    setError('');

    const form = new FormData(event.currentTarget);
    const payload = {
      name: String(form.get('name') ?? ''),
      email: String(form.get('email') ?? ''),
      company: String(form.get('company') ?? ''),
      website: String(form.get('website') ?? ''),
      budgetMin: Number(form.get('budget') ?? 0),
      platforms: selected,
      goals: String(form.get('goals') ?? ''),
      brief: String(form.get('brief') ?? ''),
      profileId: preselectedCreator,
    };

    try {
      const res = await fetch('/api/briefs', {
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
        <h2 className="mt-3 text-lg font-semibold text-slate-900">Brief received</h2>
        <p className="mx-auto mt-2 max-w-md text-sm text-slate-700">
          A campaign manager will reply within one working day with questions or a shortlist. If it
          is urgent, email{' '}
          <a href={`mailto:${site.email}`} className="font-semibold text-emerald-800 hover:underline">
            {site.email}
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
          <Label htmlFor="name">Your name</Label>
          <Input id="name" name="name" autoComplete="name" required placeholder="Alex Morgan" />
        </div>
        <div>
          <Label htmlFor="email">Work email</Label>
          <Input id="email" name="email" type="email" autoComplete="email" required placeholder="alex@brand.com" />
        </div>
        <div>
          <Label htmlFor="company">Company</Label>
          <Input id="company" name="company" autoComplete="organization" placeholder="Brand Co." />
        </div>
        <div>
          <Label htmlFor="website">Website</Label>
          <Input id="website" name="website" placeholder="https://" />
        </div>
      </div>

      <div>
        <Label htmlFor="budget">Budget for creator fees</Label>
        <Select id="budget" name="budget" defaultValue="7500">
          {budgets.map((b) => (
            <option key={b.value} value={b.value}>
              {b.label}
            </option>
          ))}
          <option value="0">Not decided yet</option>
        </Select>
      </div>

      <fieldset>
        <legend className="mb-2 text-sm font-medium text-slate-700">Platforms</legend>
        <div className="flex flex-wrap gap-2">
          {platformOptions.map((platform) => {
            const active = selected.includes(platform);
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

      <div>
        <Label htmlFor="goals">What should the campaign achieve?</Label>
        <Input id="goals" name="goals" placeholder="Awareness for a launch, 200 tracked sign-ups, content for paid" />
      </div>

      <div>
        <Label htmlFor="brief">Anything else we should know?</Label>
        <Textarea
          id="brief"
          name="brief"
          placeholder="Products, timing, markets, creators you already have in mind, mandatory messages, do-not-use categories…"
        />
      </div>

      {status === 'error' && (
        <p role="alert" className="rounded-lg bg-red-50 px-3 py-2 text-sm text-red-700">
          {error || 'Something went wrong. Please email us instead.'}
        </p>
      )}

      <div className="flex flex-col gap-3 border-t border-slate-100 pt-5 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-xs text-slate-500">
          We use your details only to reply to this enquiry. No list, no resale.
        </p>
        <Button type="submit" variant="secondary" size="lg" disabled={status === 'sending'}>
          {status === 'sending' && <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />}
          {status === 'sending' ? 'Sending…' : 'Send brief'}
        </Button>
      </div>
    </form>
  );
}
