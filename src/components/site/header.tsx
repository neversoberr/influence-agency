'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import { Logo } from '@/components/site/logo';
import { nav, site } from '@/lib/site';
import { useShortlist } from '@/components/shortlist/shortlist-provider';
import { cn } from '@/lib/utils';

export function SiteHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const shortlist = useShortlist();

  useEffect(() => setOpen(false), [pathname]);

  return (
    <>
      {/* Utility strip: dense technical metadata, per design language */}
      <div className="border-b border-white/15 bg-void">
        <div className="gz-container flex h-8 items-center justify-between gap-4">
          <p className="gz-label truncate">
            {site.registered} <span className="mx-2 text-acid">/</span> BRIEFS OPEN{' '}
            <span className="mx-2 text-acid">/</span> EU + UK
          </p>
          <p className="gz-label hidden shrink-0 items-center gap-2 sm:flex">
            <span className="inline-block h-1.5 w-1.5 animate-blink bg-acid" aria-hidden="true" />
            LONDON {new Date().getUTCFullYear()}
          </p>
        </div>
      </div>

      <header className="sticky top-0 z-50 border-b border-white/15 bg-void">
        <div className="gz-container flex h-16 items-center justify-between gap-6">
          <Logo />

          <nav aria-label="Primary" className="hidden items-center gap-1 lg:flex">
            {nav.map((item) => {
              const active = pathname === item.href || pathname.startsWith(`${item.href}/`);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={active ? 'page' : undefined}
                  className={cn(
                    'px-3 py-2 font-mono text-[11px] uppercase tracking-[0.16em] transition-colors duration-fast',
                    active ? 'text-acid' : 'text-industrial hover:text-offwhite'
                  )}
                >
                  {active && <span className="mr-1 text-acid">/</span>}
                  {item.label}
                </Link>
              );
            })}
          </nav>

          <div className="hidden items-center gap-3 lg:flex">
            <Link
              href="/shortlist"
              className="group flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.16em] text-industrial transition-colors hover:text-acid"
            >
              Shortlist
              {shortlist.ready && shortlist.count > 0 && (
                <span className="flex h-4 min-w-4 items-center justify-center bg-acid px-1 font-mono text-[9px] tabular-nums text-void">
                  {shortlist.count}
                </span>
              )}
            </Link>
            <Link
              href="/login"
              className="font-mono text-[11px] uppercase tracking-[0.16em] text-industrial transition-colors hover:text-offwhite"
            >
              Log in
            </Link>
            <Link
              href="/brief"
              className="group inline-flex h-10 items-center gap-2 border border-acid bg-acid px-4 font-mono text-[11px] uppercase tracking-[0.16em] text-void transition-colors duration-fast hover:bg-void hover:text-acid"
            >
              Send a brief
              <span aria-hidden="true" className="transition-transform duration-fast group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                ↗
              </span>
            </Link>
          </div>

          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            className="flex h-10 w-10 flex-col items-center justify-center gap-[5px] border border-white/25 text-offwhite transition-colors hover:border-acid hover:text-acid lg:hidden"
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? 'Close menu' : 'Open menu'}
          >
            <span className={cn('block h-px w-4 bg-current transition-transform duration-fast', open && 'translate-y-[3px] rotate-45')} />
            <span className={cn('block h-px w-4 bg-current transition-transform duration-fast', open && '-translate-y-[3px] -rotate-45')} />
          </button>
        </div>
      </header>

      {open && (
        <div id="mobile-nav" className="border-b border-white/15 bg-void lg:hidden">
          <nav aria-label="Mobile" className="gz-container flex flex-col divide-y divide-white/10 py-2">
            {nav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="flex items-center justify-between py-3 font-mono text-[12px] uppercase tracking-[0.16em] text-industrial hover:text-acid"
              >
                {item.label}
                <span aria-hidden="true">↗</span>
              </Link>
            ))}
            <Link
              href="/shortlist"
              className="flex items-center justify-between py-3 font-mono text-[12px] uppercase tracking-[0.16em] text-industrial hover:text-acid"
            >
              Shortlist{shortlist.ready && shortlist.count > 0 ? ` (${shortlist.count})` : ''}
              <span aria-hidden="true">↗</span>
            </Link>
            <div className="flex gap-2 pb-4 pt-2">
              <Link
                href="/login"
                className="flex-1 border border-white/25 py-3 text-center font-mono text-[11px] uppercase tracking-[0.16em] text-industrial"
              >
                Log in
              </Link>
              <Link
                href="/brief"
                className="flex-1 bg-acid py-3 text-center font-mono text-[11px] uppercase tracking-[0.16em] text-void"
              >
                Send a brief
              </Link>
            </div>
          </nav>
        </div>
      )}
    </>
  );
}
