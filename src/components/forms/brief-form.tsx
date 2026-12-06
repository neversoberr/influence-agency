'use client';

import { useMemo, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Input, Select, Textarea, Label } from '@/components/ui/input';
import { useShortlist } from '@/components/shortlist/shortlist-provider';

type Props = {
  creators: { id: string; name: string }[];
  niches: string[];
};

const budgets = [
  'Under £2,000',
  '£2,000 – £5,000',
  '£5,000 – £10,000',
  '£10,000 – £25,000',
  '£25,000+',
];

const objectives = ['Awareness', 'Consideration', 'Conversion', 'Content supply', 'Product launch'];

export function BriefForm({ creators, niches }: Props) {
  const searchParams = useSearchParams();
  const shortlist = useShortlist();
  const presetCreator = searchParams.get('creator') ?? '';
  const presetNiche = searchParams.get('niche') ?? '';
  const presetBudget = searchParams.get('budget') ?? '';
  const presetEstimate = searchParams.get('estimate') ?? '';
  const [attached, setAttached] = useState<string[]>(
    (searchParams.get('creators') ?? '').split(',').filter(Boolean).slice(0, 24)
  );

  const nameById = useMemo(
    () => new Map(creators.map((c) => [c.id, c.name])),
    [creators]
  );
  const attachedNames = attached.map((id) => nameById.get(id) ?? id);

  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [error, setError] = useState<string | null>(null);

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data: Record<string, string> = Object.fromEntries(
      new FormData(form).entries()
    ) as Record<string, string>;
    if (attached.length > 0) {
      data.creators = attachedNames.join(', ');
      data.creator = data.creator || attached[0];
      if (!data.message.includes(attachedNames[0])) {
        data.message = `${data.message}\n\nShortlisted creators: ${attachedNames.join(', ')}.`;
      }
    }
    if (presetEstimate) {
      data.estimate = presetEstimate;
      data.message = `${data.message}\n\nIndicative estimate from the planner: ${presetEstimate}.`;
    }
    setStatus('loading');
    setError(null);

    try {
      const res = await fetch('/api/briefs', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });
      const json = await res.json().catch(() => ({}));
      if (!res.ok || json.ok !== true) {
        throw new Error(json.error ?? 'Something went wrong. Email the desk instead.');
      }
      setStatus('success');
      form.reset();
    } catch (err) {
      setStatus('error');
      setError(err instanceof Error ? err.message : 'Something went wrong.');
    }
  }

  if (status === 'success') {
    return (
      <div className="py-6" role="status" aria-live="polite">
        <div className="flex h-12 w-12 items-center justify-center border border-acid bg-acid font-mono text-lg text-void">
          ✓
        </div>
        <h2 className="gz-h2 mt-5 text-3xl">Brief received</h2>
        <p className="mt-2 text-sm leading-relaxed text-industrial">
          The desk replies within two working days with a matched shortlist, rates and recent work.
          Check your inbox — including spam, because that is where it usually goes.
        </p>
        <div className="mt-6 flex flex-wrap gap-2">
          <Button variant="acid" asChild>
            <Link href="/creators">Back to creators</Link>
          </Button>
          <Button variant="outline" onClick={() => setStatus('idle')}>
            Send another brief
          </Button>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="space-y-4" aria-describedby={error ? 'form-error' : undefined}>
      {(attached.length > 0 || presetEstimate) && (
        <div className="border border-acid/60 bg-acid/[0.06] p-3">
          <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-acid">
            GZ_ATTACHED{attached.length > 0 ? ` / ${String(attached.length).padStart(2, '0')} CREATORS` : ''}
          </p>
          {attached.length > 0 && (
            <ul className="mt-2 flex flex-wrap gap-1.5">
              {attached.map((id) => (
                <li key={id}>
                  <button
                    type="button"
                    onClick={() => setAttached((list) => list.filter((x) => x !== id))}
                    className="group flex items-center gap-1.5 border border-white/25 px-2 py-1 font-mono text-[9px] uppercase tracking-[0.1em] text-industrial transition-colors hover:border-red-400 hover:text-red-400"
                    aria-label={`Detach ${nameById.get(id) ?? id}`}
                  >
                    {nameById.get(id) ?? id}
                    <span aria-hidden="true" className="text-concrete group-hover:text-red-400">✕</span>
                  </button>
                </li>
              ))}
            </ul>
          )}
          {presetEstimate && (
            <p className="mt-2 font-mono text-[9px] uppercase tracking-[0.1em] text-concrete">
              INDICATIVE ESTIMATE: {presetEstimate}
            </p>
          )}
          <p className="mt-2 font-mono text-[9px] uppercase tracking-[0.1em] text-concrete">
            SENT WITH THE BRIEF · REMOVE ANY YOU DO NOT WANT QUOTED
          </p>
        </div>
      )}

      {shortlist.ready && shortlist.count > 0 && attached.length === 0 && (
        <button
          type="button"
          onClick={() => setAttached(shortlist.ids.slice(0, 24))}
          className="flex w-full items-center justify-between border border-white/25 px-3 py-2.5 text-left font-mono text-[10px] uppercase tracking-[0.12em] text-industrial transition-colors hover:border-acid hover:text-acid"
        >
          <span>Attach my shortlist ({shortlist.count})</span>
          <span aria-hidden="true">+</span>
        </button>
      )}
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <Label htmlFor="name">Your name *</Label>
          <Input id="name" name="name" required autoComplete="name" placeholder="JORDAN LEE" />
        </div>
        <div>
          <Label htmlFor="email">Work email *</Label>
          <Input id="email" name="email" type="email" required autoComplete="email" placeholder="YOU@BRAND.COM" />
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <Label htmlFor="company">Brand / agency</Label>
          <Input id="company" name="company" placeholder="NOCTURNE" />
        </div>
        <div>
          <Label htmlFor="website">Website</Label>
          <Input id="website" name="website" type="url" placeholder="HTTPS://BRAND.COM" />
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <Label htmlFor="objective">Objective *</Label>
          <Select id="objective" name="objective" required defaultValue="">
            <option value="" disabled>
              SELECT ONE
            </option>
            {objectives.map((o) => (
              <option key={o} value={o.toLowerCase()}>
                {o.toUpperCase()}
              </option>
            ))}
          </Select>
        </div>
        <div>
          <Label htmlFor="budget">Budget *</Label>
          <Select id="budget" name="budget" required defaultValue={presetBudget}>
            <option value="" disabled>
              SELECT A RANGE
            </option>
            {budgets.map((b) => (
              <option key={b} value={b}>
                {b.toUpperCase()}
              </option>
            ))}
          </Select>
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <Label htmlFor="niche">Niche</Label>
          <Select id="niche" name="niche" defaultValue={presetNiche}>
            <option value="">OPEN / ANYTHING</option>
            {niches.map((n) => (
              <option key={n} value={n.toLowerCase().replace(/[^a-z0-9]+/g, '-')}>
                {n.toUpperCase()}
              </option>
            ))}
          </Select>
        </div>
        <div>
          <Label htmlFor="creator">Creator you have in mind</Label>
          <Select id="creator" name="creator" defaultValue={presetCreator}>
            <option value="">RECOMMEND FOR ME</option>
            {creators.map((c) => (
              <option key={c.id} value={c.id}>
                {c.name}
              </option>
            ))}
          </Select>
        </div>
      </div>

      <div>
        <Label htmlFor="message">The brief *</Label>
        <Textarea
          id="message"
          name="message"
          required
          rows={5}
          minLength={20}
          placeholder="AUDIENCE, DELIVERABLES, PLATFORMS, TIMING, SUCCESS METRIC…"
        />
      </div>

      <div className="flex items-start gap-3 border border-white/15 bg-white/[0.02] p-3">
        <input
          id="consent"
          name="consent"
          type="checkbox"
          required
          className="mt-0.5 h-4 w-4 shrink-0 appearance-none border border-white/40 bg-transparent checked:border-acid checked:bg-acid"
        />
        <label htmlFor="consent" className="text-[12px] leading-relaxed text-industrial">
          I agree to GATEZERO contacting me about this brief. See the{' '}
          <Link href="/legal/privacy" className="text-acid underline underline-offset-2">
            privacy policy
          </Link>
          . *
        </label>
      </div>

      {error && (
        <p id="form-error" role="alert" className="border-l-2 border-red-500 pl-3 text-[13px] text-red-400">
          {error}
        </p>
      )}

      <Button type="submit" variant="acid" size="lg" className="w-full" disabled={status === 'loading'}>
        {status === 'loading' ? 'Sending…' : 'Send the brief ↗'}
      </Button>

      <p className="text-center font-mono text-[9px] uppercase tracking-[0.14em] text-concrete">
        No obligation · No card required · Reply in 2 working days
      </p>
    </form>
  );
}
