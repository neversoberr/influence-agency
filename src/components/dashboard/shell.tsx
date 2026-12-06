import Link from 'next/link';
import { Logo } from '@/components/site/logo';
import { statusVariant } from '@/components/ui/badge';
import { cn } from '@/lib/utils';

export type NavItem = { href: string; label: string; badge?: string };

const roleLabel: Record<string, string> = {
  BRAND: 'BRAND WORKSPACE',
  INFLUENCER: 'CREATOR WORKSPACE',
  CREATOR: 'CREATOR WORKSPACE',
  ADMIN: 'DESK ADMIN',
};

/** Dark, dense workspace chrome — technical metadata header, no rounded chips. */
export function DashboardShell({
  role,
  email,
  nav: items,
  active,
  title,
  subtitle,
  children,
}: {
  role: 'BRAND' | 'INFLUENCER' | 'CREATOR' | 'ADMIN';
  email?: string | null;
  nav: NavItem[];
  active: string;
  title: string;
  subtitle?: string;
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen bg-void text-offwhite">
      <div className="border-b border-white/15">
        <div className="gz-container flex h-8 items-center justify-between gap-4">
          <p className="gz-label truncate">
            GATEZERO® <span className="mx-2 text-acid">/</span> {roleLabel[role] ?? 'WORKSPACE'}
          </p>
          <p className="gz-label flex items-center gap-2">
            <span className="inline-block h-1.5 w-1.5 animate-blink bg-acid" aria-hidden="true" />
            LIVE
          </p>
        </div>
      </div>

      <header className="border-b border-white/15">
        <div className="gz-container flex h-14 items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <Logo />
            <span className="hidden border border-white/20 px-2 py-1 font-mono text-[9px] uppercase tracking-[0.16em] text-industrial sm:block">
              {roleLabel[role] ?? 'WORKSPACE'}
            </span>
          </div>
          <div className="flex items-center gap-4">
            {email && (
              <span className="hidden font-mono text-[10px] uppercase tracking-[0.14em] text-concrete sm:block">
                {email}
              </span>
            )}
            <Link
              href="/"
              className="font-mono text-[10px] uppercase tracking-[0.16em] text-industrial transition-colors hover:text-acid"
            >
              Public site
            </Link>
            <Link
              href="/api/auth/signout"
              className="border border-white/25 px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.16em] text-industrial transition-colors duration-fast hover:border-acid hover:text-acid"
            >
              Sign out
            </Link>
          </div>
        </div>
      </header>

      <div className="gz-container grid gap-8 py-8 lg:grid-cols-[220px_1fr]">
        <nav aria-label="Workspace" className="lg:sticky lg:top-6 lg:self-start">
          <p className="gz-label mb-3 hidden lg:block">GZ_NAV</p>
          <ul className="flex gap-px overflow-x-auto border border-white/15 bg-white/15 lg:flex-col">
            {items.map((item) => {
              const isActive = item.href === active;
              return (
                <li key={item.href} className="min-w-max flex-1 lg:min-w-0">
                  <Link
                    href={item.href}
                    aria-current={isActive ? 'page' : undefined}
                    className={cn(
                      'flex h-11 items-center justify-between gap-2 whitespace-nowrap px-3 font-mono text-[10px] uppercase tracking-[0.14em] transition-colors duration-fast',
                      isActive
                        ? 'bg-acid text-void'
                        : 'bg-void text-industrial hover:bg-white/[0.04] hover:text-offwhite'
                    )}
                  >
                    <span className="flex items-center gap-2">
                      {isActive && <span aria-hidden="true">▸</span>}
                      {item.label}
                    </span>
                    {item.badge && (
                      <span
                        className={cn(
                          'px-1.5 py-0.5 text-[9px] tabular-nums',
                          isActive ? 'bg-void text-acid' : 'bg-white/10 text-acid'
                        )}
                      >
                        {item.badge}
                      </span>
                    )}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        <div>
          <div className="flex flex-col justify-between gap-3 border-b border-white/15 pb-5 sm:flex-row sm:items-end">
            <div>
              <h1 className="font-sans text-2xl font-black uppercase leading-none tracking-[-0.02em] text-offwhite sm:text-3xl">
                {title}
              </h1>
              {subtitle && <p className="mt-2 font-mono text-[10px] uppercase tracking-[0.14em] text-concrete">{subtitle}</p>}
            </div>
          </div>
          <div className="mt-6">{children}</div>
        </div>
      </div>
    </div>
  );
}

export function DemoBanner() {
  return (
    <div className="mb-5 flex flex-col gap-1 border-l-2 border-acid bg-white/[0.03] px-4 py-3 sm:flex-row sm:items-center sm:justify-between">
      <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-acid">GZ_DEMO / ILLUSTRATIVE RECORDS</p>
      <p className="text-[12px] text-industrial">
        No database connected. Set{' '}
        <code className="border border-white/20 px-1 font-mono text-[11px] text-offwhite">DATABASE_URL</code> and seed
        to load real data.
      </p>
    </div>
  );
}

export function StatCards({ stats }: { stats: { label: string; value: string; hint?: string }[] }) {
  return (
    <dl className="grid grid-cols-2 gap-px border border-white/15 bg-white/15 lg:grid-cols-4">
      {stats.map((stat) => (
        <div key={stat.label} className="bg-void p-4">
          <dt className="font-mono text-[9px] uppercase tracking-[0.16em] text-concrete">{stat.label}</dt>
          <dd className="mt-2 font-sans text-2xl font-black leading-none tracking-[-0.03em] text-offwhite">{stat.value}</dd>
          {stat.hint && <p className="mt-1.5 font-mono text-[9px] uppercase tracking-[0.12em] text-concrete">{stat.hint}</p>}
        </div>
      ))}
    </dl>
  );
}

/** Inline status chip for tables — uses the shared status → variant map. */
export function StatusBadge({ status }: { status: string }) {
  const variant = statusVariant(status);
  const tone =
    variant === 'success'
      ? 'border-acid/60 text-acid'
      : variant === 'warning'
        ? 'border-amber-400/50 text-amber-300'
        : variant === 'danger'
          ? 'border-red-500/50 text-red-400'
          : variant === 'acid'
            ? 'border-acid bg-acid text-void'
            : 'border-white/20 text-concrete';
  return (
    <span className={cn('inline-flex border px-2 py-1 font-mono text-[9px] uppercase leading-none tracking-[0.14em]', tone)}>
      {status.replace(/_/g, ' ')}
    </span>
  );
}
