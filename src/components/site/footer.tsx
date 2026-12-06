import Link from 'next/link';
import { Logo } from '@/components/site/logo';
import { site } from '@/lib/site';

const columns = [
  {
    title: 'Brands',
    links: [
      { href: '/services', label: 'Services' },
      { href: '/pricing', label: 'Pricing' },
      { href: '/influencers', label: 'Creator roster' },
      { href: '/brief', label: 'Send a brief' },
      { href: '/contact', label: 'Contact' },
    ],
  },
  {
    title: 'Creators',
    links: [
      { href: '/for-creators', label: 'How it works' },
      { href: '/creators/apply', label: 'Apply to the roster' },
      { href: '/creators/join', label: 'Creator sign-up' },
      { href: '/for-creators#faq', label: 'Creator FAQ' },
    ],
  },
  {
    title: 'Company',
    links: [
      { href: '/about', label: 'About' },
      { href: '/resources', label: 'Resources' },
      { href: '/contact', label: 'Talk to us' },
      { href: '/login', label: 'Client login' },
    ],
  },
  {
    title: 'Legal',
    links: [
      { href: '/legal/privacy', label: 'Privacy' },
      { href: '/legal/terms', label: 'Terms' },
      { href: '/legal/cookies', label: 'Cookies' },
      { href: '/legal/creator-terms', label: 'Creator terms' },
      { href: '/legal/disclosure', label: 'Disclosure policy' },
    ],
  },
];

export function SiteFooter() {
  return (
    <footer className="border-t border-slate-800 bg-slate-950 text-slate-400">
      <div className="container-page grid gap-10 py-14 lg:grid-cols-6">
        <div className="lg:col-span-2">
          <Logo invert />
          <p className="mt-4 max-w-xs text-sm leading-relaxed">
            Agency and software in one place: vetted creators, managed campaigns, one invoice.
          </p>
          <div className="mt-6 space-y-1 text-sm">
            <a href={`mailto:${site.email}`} className="block hover:text-white">
              {site.email}
            </a>
            <a href={`tel:${site.phone.replace(/\s/g, '')}`} className="block hover:text-white">
              {site.phone}
            </a>
            <span className="block">{site.address}</span>
          </div>
        </div>

        {columns.map((col) => (
          <nav key={col.title} aria-label={col.title}>
            <h2 className="mb-3 text-xs font-semibold uppercase tracking-wider text-slate-200">{col.title}</h2>
            <ul className="space-y-2 text-sm">
              {col.links.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="hover:text-white">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        ))}
      </div>

      <div className="border-t border-slate-800/80">
        <div className="container-page flex flex-col gap-3 py-6 text-xs sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} {site.legalName}. All rights reserved.
          </p>
          <p className="max-w-xl">
            Figures shown on this site are product rules or illustrative examples, not promises of
            results. Every campaign is priced and reported individually.
          </p>
        </div>
      </div>
    </footer>
  );
}
