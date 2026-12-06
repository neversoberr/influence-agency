'use client';

import { useEffect, useRef } from 'react';
import Link from 'next/link';
import { ShortlistToggle } from '@/components/shortlist/shortlist-toggle';
import { baseFeeFor } from '@/lib/estimate';
import { formatCount, formatMoney } from '@/lib/utils';
import type { DemoCreator } from '@/lib/roster';

/**
 * Side drawer for comparing creators without losing filter state.
 * Square, flat and monochrome per the design language — no overlay blur.
 */
export function CreatorQuickView({
  creator,
  open,
  onClose,
}: {
  creator: DemoCreator | null;
  open: boolean;
  onClose: () => void;
}) {
  const panel = useRef<HTMLDivElement>(null);
  const closeButton = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    const previous = document.activeElement as HTMLElement | null;
    closeButton.current?.focus();

    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        onClose();
      }
      if (event.key !== 'Tab' || !panel.current) return;
      const focusable = panel.current.querySelectorAll<HTMLElement>(
        'a[href], button:not([disabled]), input, textarea, select'
      );
      if (focusable.length === 0) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener('keydown', onKey);
    const original = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = original;
      previous?.focus?.();
    };
  }, [open, onClose]);

  if (!creator) return null;

  return (
    <div className={open ? 'fixed inset-0 z-[80]' : 'hidden'} aria-hidden={!open}>
      <button
        type="button"
        aria-label="Close quick view"
        onClick={onClose}
        className="absolute inset-0 h-full w-full cursor-default bg-black/70"
        tabIndex={-1}
      />

      <div
        ref={panel}
        role="dialog"
        aria-modal="true"
        aria-labelledby="quick-view-title"
        className="absolute right-0 top-0 flex h-full w-full max-w-[440px] flex-col border-l border-white/15 bg-void"
      >
        <div className="flex items-center justify-between border-b border-white/15 px-4 py-3">
          <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-acid">
            GZ_QUICK_VIEW / {creator.code}
          </span>
          <button
            ref={closeButton}
            type="button"
            onClick={onClose}
            className="flex h-8 w-8 items-center justify-center border border-white/25 font-mono text-xs text-industrial transition-colors hover:border-acid hover:text-acid"
          >
            <span aria-hidden="true">✕</span>
            <span className="sr-only">Close</span>
          </button>
        </div>

        <div className="flex-1 overflow-y-auto">
          <div className="border-b border-white/15 p-5">
            <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-acid">{creator.niche}</p>
            <h2 id="quick-view-title" className="mt-2 font-sans text-3xl font-black uppercase leading-none tracking-[-0.03em] text-offwhite">
              {creator.name}
            </h2>
            <p className="mt-1 font-mono text-[10px] uppercase tracking-[0.12em] text-concrete">{creator.city}</p>
            <p className="mt-3 text-[13px] leading-relaxed text-industrial">{creator.headline}</p>

            <dl className="mt-5 grid grid-cols-3 gap-px border border-white/15 bg-white/15">
              {[
                ['AUDIENCE', formatCount(creator.followers)],
                ['ENGAGE', `${creator.engagement}%`],
                ['FROM', formatMoney(baseFeeFor(creator))],
              ].map(([label, value]) => (
                <div key={label} className="bg-void p-2.5">
                  <dt className="font-mono text-[8px] uppercase tracking-[0.14em] text-concrete">{label}</dt>
                  <dd className="mt-1 font-mono text-[12px] tabular-nums text-offwhite">{value}</dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="border-b border-white/15 p-5">
            <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-acid">GZ_PLATFORMS</p>
            <ul className="mt-3 divide-y divide-white/10 border border-white/15">
              {creator.platforms.map((p) => (
                <li key={p.platform} className="flex items-center justify-between gap-3 px-3 py-2">
                  <span className="font-mono text-[11px] uppercase tracking-[0.1em] text-offwhite">{p.platform}</span>
                  <span className="font-mono text-[10px] text-concrete">{p.handle}</span>
                  <span className="font-mono text-[10px] tabular-nums text-industrial">
                    {formatCount(p.followers)} · {p.engagement}%
                  </span>
                </li>
              ))}
            </ul>
          </div>

          <div className="border-b border-white/15 p-5">
            <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-acid">GZ_FORMATS</p>
            <ul className="mt-3 flex flex-wrap gap-1.5">
              {creator.highlights.map((h) => (
                <li key={h} className="border border-white/20 px-2 py-1 font-mono text-[9px] uppercase tracking-[0.1em] text-industrial">
                  {h}
                </li>
              ))}
            </ul>
          </div>

          <div className="p-5">
            <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-acid">GZ_RATE_CARD</p>
            <p className="mt-2 font-sans text-2xl font-black leading-none tracking-[-0.02em] text-offwhite">
              {formatMoney(creator.rateMin)}–{formatMoney(creator.rateMax)}
            </p>
            <p className="mt-1 font-mono text-[9px] uppercase tracking-[0.12em] text-concrete">PER DELIVERABLE · USAGE EXTRA</p>
            <ul className="mt-3 space-y-1.5">
              {['Usage and whitelisting quoted separately', '20% commission charged to the brand', '30-day creator payout'].map((line) => (
                <li key={line} className="flex items-start gap-2 text-[12px] text-industrial">
                  <span className="text-acid" aria-hidden="true">▸</span>
                  {line}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="border-t border-white/15 p-4">
          <div className="grid grid-cols-2 gap-2">
            <ShortlistToggle creatorId={creator.id} creatorName={creator.name} variant="full" />
            <Link
              href={`/brief?creator=${creator.id}`}
              className="flex h-12 items-center justify-center border border-acid bg-acid px-3 font-mono text-[11px] uppercase tracking-[0.14em] text-void transition-colors duration-fast hover:bg-void hover:text-acid"
            >
              Brief ↗
            </Link>
          </div>
          <Link
            href={`/creators/${creator.id}`}
            className="mt-2 flex h-9 items-center justify-center border border-white/20 font-mono text-[10px] uppercase tracking-[0.14em] text-industrial transition-colors hover:border-white/50 hover:text-offwhite"
          >
            Full profile →
          </Link>
        </div>
      </div>
    </div>
  );
}
