'use client';

import { useState } from 'react';
import { useSearchParams } from 'next/navigation';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Input, Select, Textarea, Label } from '@/components/ui/input';

type Props = {
  artists: { id: string; name: string }[];
  genres: string[];
};

const budgets = [
  'Under £2,000',
  '£2,000 – £5,000',
  '£5,000 – £10,000',
  '£10,000 – £25,000',
  '£25,000+',
];

export function BookingForm({ artists, genres }: Props) {
  const searchParams = useSearchParams();
  const presetArtist = searchParams.get('artist') ?? '';
  const presetGenre = searchParams.get('genre') ?? '';

  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [error, setError] = useState<string | null>(null);

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = Object.fromEntries(new FormData(form).entries());
    setStatus('loading');
    setError(null);

    try {
      const res = await fetch('/api/requests', {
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
        <h2 className="gz-h2 mt-5 text-3xl">Request received</h2>
        <p className="mt-2 text-sm leading-relaxed text-industrial">
          The desk replies within two working days with availability, fees and riders. Check your
          inbox — including spam, because that is where it usually goes.
        </p>
        <div className="mt-6 flex flex-wrap gap-2">
          <Button variant="acid" asChild>
            <Link href="/roster">Back to roster</Link>
          </Button>
          <Button variant="outline" onClick={() => setStatus('idle')}>
            Send another date
          </Button>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="space-y-4" aria-describedby={error ? 'form-error' : undefined}>
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <Label htmlFor="name">Your name *</Label>
          <Input id="name" name="name" required autoComplete="name" placeholder="JORDAN LEE" />
        </div>
        <div>
          <Label htmlFor="email">Email *</Label>
          <Input id="email" name="email" type="email" required autoComplete="email" placeholder="YOU@VENUE.CO" />
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <Label htmlFor="company">Venue / promoter / brand</Label>
          <Input id="company" name="company" placeholder="TUNNELS ARCH" />
        </div>
        <div>
          <Label htmlFor="date">Date of the night</Label>
          <Input id="date" name="date" type="date" />
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <Label htmlFor="capacity">Capacity</Label>
          <Input id="capacity" name="capacity" type="number" min={1} placeholder="800" />
        </div>
        <div>
          <Label htmlFor="budget">Budget *</Label>
          <Select id="budget" name="budget" required defaultValue="">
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
          <Label htmlFor="genre">Sound / genre</Label>
          <Select id="genre" name="genre" defaultValue={presetGenre}>
            <option value="">OPEN / ANYTHING</option>
            {genres.map((g) => (
              <option key={g} value={g.toLowerCase().replace(/[^a-z0-9]+/g, '-')}>
                {g.toUpperCase()}
              </option>
            ))}
          </Select>
        </div>
        <div>
          <Label htmlFor="artist">Artist you have in mind</Label>
          <Select id="artist" name="artist" defaultValue={presetArtist}>
            <option value="">RECOMMEND FOR ME</option>
            {artists.map((a) => (
              <option key={a.id} value={a.id}>
                {a.name}
              </option>
            ))}
          </Select>
        </div>
      </div>

      <div>
        <Label htmlFor="message">Anything else? *</Label>
        <Textarea
          id="message"
          name="message"
          required
          rows={4}
          minLength={20}
          placeholder="SET LENGTH, CURFEW, ROOM, SOUND SYSTEM, WHO ELSE IS ON THE BILL…"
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
          I agree to GATEZERO contacting me about this request. See the{' '}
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
        {status === 'loading' ? 'Sending…' : 'Send the request ↗'}
      </Button>

      <p className="text-center font-mono text-[9px] uppercase tracking-[0.14em] text-concrete">
        No obligation · No card required · Reply in 2 working days
      </p>
    </form>
  );
}
