import Link from 'next/link';
import type { Metadata } from 'next';
import { Mail, MessageSquare, Phone } from 'lucide-react';
import { SiteHeader } from '@/components/site/header';
import { SiteFooter } from '@/components/site/footer';
import { BreadcrumbTrail } from '@/components/site/breadcrumb';
import { BriefForm } from '@/components/forms/brief-form';
import { site } from '@/lib/site';
import { breadcrumbSchema, pageMetadata } from '@/lib/seo';
import { JsonLd } from '@/components/seo/json-ld';

export const metadata: Metadata = pageMetadata({
  title: 'Contact',
  description:
    'Talk to a campaign manager about an influencer campaign, a creator programme or a partnership. Email, phone or send a brief.',
  path: '/contact',
});

export default function ContactPage() {
  return (
    <>
      <SiteHeader />
      <main id="main">
        <div className="border-b border-slate-200 bg-slate-50">
          <div className="container-page py-6">
            <BreadcrumbTrail items={[{ name: 'Home', path: '/' }, { name: 'Contact', path: '/contact' }]} />
          </div>
        </div>

        <section className="container-page grid gap-12 py-12 lg:grid-cols-[1fr_1.3fr] lg:py-16">
          <div>
            <h1 className="h2">Talk to a human</h1>
            <p className="lead mt-3">
              Whether you are briefing a first campaign or reviewing an always-on programme, the
              quickest path is a short brief — we reply with a shortlist rather than a sales deck.
            </p>

            <div className="mt-8 space-y-3">
              <a
                href={`mailto:${site.email}`}
                className="flex items-start gap-3 rounded-2xl border border-slate-200 bg-white p-5 hover:border-sky-300"
              >
                <Mail className="mt-0.5 h-5 w-5 text-sky-600" aria-hidden="true" />
                <div>
                  <p className="font-semibold text-slate-900">Brands &amp; agencies</p>
                  <p className="text-sm text-slate-600">{site.email}</p>
                </div>
              </a>
              <a
                href={`mailto:${site.creatorEmail}`}
                className="flex items-start gap-3 rounded-2xl border border-slate-200 bg-white p-5 hover:border-sky-300"
              >
                <MessageSquare className="mt-0.5 h-5 w-5 text-sky-600" aria-hidden="true" />
                <div>
                  <p className="font-semibold text-slate-900">Creators</p>
                  <p className="text-sm text-slate-600">{site.creatorEmail}</p>
                </div>
              </a>
              <a
                href={`tel:${site.phone.replace(/\s/g, '')}`}
                className="flex items-start gap-3 rounded-2xl border border-slate-200 bg-white p-5 hover:border-sky-300"
              >
                <Phone className="mt-0.5 h-5 w-5 text-sky-600" aria-hidden="true" />
                <div>
                  <p className="font-semibold text-slate-900">Phone</p>
                  <p className="text-sm text-slate-600">
                    {site.phone} · Mon–Fri, 09:00–18:00 UK
                  </p>
                </div>
              </a>
            </div>

            <p className="mt-6 text-sm text-slate-500">
              Creators: the fastest route is the{' '}
              <Link href="/creators/apply" className="font-medium text-sky-700 hover:underline">
                application form
              </Link>
              , which is reviewed weekly.
            </p>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-7">
            <h2 className="h3">Send a brief</h2>
            <p className="mt-1.5 text-sm text-slate-600">
              This is the same form as the brief page — shortlists come back within two working days.
            </p>
            <div className="mt-6">
              <BriefForm />
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
      <JsonLd
        data={breadcrumbSchema([
          { name: 'Home', path: '/' },
          { name: 'Contact', path: '/contact' },
        ])}
      />
    </>
  );
}
