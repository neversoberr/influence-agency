import Link from 'next/link';
import { Logo } from '@/components/site/logo';
import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/utils';

export type NavItem = { href: string; label: string; badge?: string };

export function DashboardShell({
  role,
  email,
  nav: items,
  active,
  title,
  subtitle,
  children,
}: {
  role: 'BRAND' | 'INFLUENCER' | 'ADMIN';
  email?: string | null;
  nav: NavItem[];
  active: string;
  title: string;
  subtitle?: string;
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen bg-slate-50">
      <header className="border-b border-slate-200 bg-white">
        <div className="container-page flex h-16 items-center justify-between gap-4">
          <div className="flex items-center gap-6">
            <Logo />
            <Badge variant="secondary">{role === 'ADMIN' ? 'Agency admin' : role === 'BRAND' ? 'Brand workspace' : 'Creator workspace'}</Badge>
          </div>
          <div className="flex items-center gap-4">
            <span className="hidden text-sm text-slate-500 sm:block">{email}</span>
            <Link href="/" className="text-sm font-medium text-slate-600 hover:text-slate-900">
              Public site
            </Link>
            <Link
              href="/api/auth/signout"
              className="rounded-lg border border-slate-200 px-3 py-1.5 text-sm font-medium text-slate-700 hover:bg-slate-50"
            >
              Sign out
            </Link>
          </div>
        </div>
      </header>

      <div className="container-page grid gap-8 py-8 lg:grid-cols-[220px_1fr]">
        <nav aria-label="Workspace" className="lg:sticky lg:top-8 lg:self-start">
          <ul className="flex gap-1 overflow-x-auto lg:flex-col">
            {items.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className={cn(
                    'flex items-center justify-between gap-2 whitespace-nowrap rounded-lg px-3 py-2 text-sm font-medium',
                    item.href === active
                      ? 'bg-slate-900 text-white'
                      : 'text-slate-600 hover:bg-white hover:text-slate-900'
                  )}
                >
                  {item.label}
                  {item.badge && (
                    <span className="rounded-full bg-sky-100 px-1.5 py-0.5 text-[11px] font-semibold text-sky-700">
                      {item.badge}
                    </span>
                  )}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
            <div>
              <h1 className="text-2xl font-bold tracking-tight text-slate-900">{title}</h1>
              {subtitle && <p className="mt-1 text-sm text-slate-600">{subtitle}</p>}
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
    <div className="mb-5 rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-800">
      <strong className="font-semibold">Demo data.</strong> No database is connected, so this
      workspace shows illustrative records. Set <code className="rounded bg-amber-100 px-1">DATABASE_URL</code>{' '}
      and run <code className="rounded bg-amber-100 px-1">npm run db:push &amp;&amp; npm run db:seed</code> to load real data.
    </div>
  );
}

export function StatCards({ stats }: { stats: { label: string; value: string; hint?: string }[] }) {
  return (
    <dl className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {stats.map((stat) => (
        <div key={stat.label} className="rounded-2xl border border-slate-200 bg-white p-5">
          <dt className="text-sm text-slate-500">{stat.label}</dt>
          <dd className="mt-1 text-2xl font-bold text-slate-900">{stat.value}</dd>
          {stat.hint && <p className="mt-1 text-xs text-slate-500">{stat.hint}</p>}
        </div>
      ))}
    </dl>
  );
}
