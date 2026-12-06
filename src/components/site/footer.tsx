import Link from 'next/link';
import { Logo } from '@/components/site/logo';
import { site } from '@/lib/site';

const columns = [
  {
    title: 'Work with us',
    links: [
      { href: '/services', label: 'Services' },
      { href: '/pricing', label: 'Rates' },
      { href: '/creators', label: 'Creator roster' },
      { href: '/brief', label: 'Send a brief' },
      { href: '/contact', label: 'Contact desk' },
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
    title: 'Studio',
    links: [
      { href: '/about', label: 'About' },
      { href: '/resources', label: 'Playbook' },
      { href: '/niches/beauty', label: 'Niches' },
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
            Influencer marketing, run properly. Vetted creators, managed campaigns, content reviewed
            before it goes out, one consolidated invoice.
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
            results. Every campaign is priced and contracted individually.
          </p>
        </div>
      </div>
    </footer>
  );
}
