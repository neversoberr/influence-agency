import Link from 'next/link';
import { Logo } from '@/components/site/logo';
import { site } from '@/lib/site';

const columns = [
  {
    title: 'Bookings',
    links: [
      { href: '/services', label: 'Services' },
      { href: '/pricing', label: 'Rates' },
      { href: '/roster', label: 'Roster' },
      { href: '/book', label: 'Request a date' },
      { href: '/contact', label: 'Contact desk' },
    ],
  },
  {
    title: 'Artists',
    links: [
      { href: '/for-artists', label: 'How it works' },
      { href: '/artists/apply', label: 'Apply to the roster' },
      { href: '/artists/join', label: 'Artist sign-up' },
      { href: '/for-artists#faq', label: 'Artist FAQ' },
    ],
  },
  {
    title: 'Studio',
    links: [
      { href: '/about', label: 'About' },
      { href: '/resources', label: 'Field notes' },
      { href: '/genres/hard-techno', label: 'Genres' },
      { href: '/login', label: 'Client login' },
    ],
  },
  {
    title: 'Legal',
    links: [
      { href: '/legal/privacy', label: 'Privacy' },
      { href: '/legal/terms', label: 'Terms' },
      { href: '/legal/cookies', label: 'Cookies' },
      { href: '/legal/artist-terms', label: 'Artist terms' },
      { href: '/legal/disclosure', label: 'Disclosure' },
    ],
  },
];

export function SiteFooter() {
  return (
    <footer className="border-t border-white/15 bg-void">
      <div className="gz-container grid gap-10 py-14 lg:grid-cols-6">
        <div className="lg:col-span-2">
          <Logo />
          <p className="mt-4 max-w-xs text-sm leading-relaxed text-industrial">
            Booking, management and campaigns for underground artists. One invoice, one point of
            contact, thirty-day payouts.
          </p>
          <div className="mt-6 space-y-1.5 font-mono text-[11px] uppercase tracking-[0.14em]">
            <a href={`mailto:${site.email}`} className="block text-industrial hover:text-acid">
              {site.email}
            </a>
            <a href={`tel:${site.phone.replace(/\s/g, '')}`} className="block text-industrial hover:text-acid">
              {site.phone}
            </a>
            <span className="block text-concrete">{site.address}</span>
          </div>
        </div>

        {columns.map((col) => (
          <nav key={col.title} aria-label={col.title}>
            <h2 className="mb-3 font-mono text-[10px] uppercase tracking-[0.2em] text-acid">{col.title}</h2>
            <ul className="space-y-2">
              {col.links.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-sm text-industrial transition-colors hover:text-offwhite">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        ))}
      </div>

      <div className="border-t border-white/15">
        <div className="gz-container flex flex-col gap-3 py-6 font-mono text-[10px] uppercase tracking-[0.14em] text-concrete sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getUTCFullYear()} {site.legalName} — ALL RIGHTS RESERVED
          </p>
          <p className="max-w-xl normal-case tracking-normal">
            Figures on this site are product rules or illustrative examples, not promises of
            results. Every booking is priced and contracted individually.
          </p>
        </div>
      </div>
    </footer>
  );
}
