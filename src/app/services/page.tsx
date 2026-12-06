import Link from 'next/link';
import type { Metadata } from 'next';
import { ArrowRight, BarChart3, BadgeCheck, LayoutDashboard, Receipt, Search, ShieldCheck, Sparkles, Users } from 'lucide-react';
import { SiteHeader } from '@/components/site/header';
import { SiteFooter } from '@/components/site/footer';
import { services, site } from '@/lib/site';
import { breadcrumbSchema, pageMetadata, serviceSchema } from '@/lib/seo';
import { JsonLd } from '@/components/seo/json-ld';

export const metadata: Metadata = pageMetadata({
  title: 'Influencer marketing services',
  description:
    'Talent matching, campaign management, consolidated invoicing, creator management, measurement and compliance — the six workstreams behind every campaign we run.',
  path: '/services',
});

const icons = {
  search: Search,
  layout: LayoutDashboard,
  receipt: Receipt,
  users: Users,
  chart: BarChart3,
  shield: ShieldCheck,
} as const;

const deliverables = [
  { item: 'Creator shortlist with rates and audience data', detail: 'Within 2 working days of the brief' },
  { item: 'Contract per creator under your master agreement', detail: 'Signed before any content is produced' },
  { item: 'Content review with revision rounds', detail: 'Two rounds included, tracked in the workspace' },
  { item: 'Proof of post', detail: 'Live links and timestamps per deliverable' },
  { item: 'Consolidated invoice', detail: 'One invoice per campaign or per month' },
  { item: 'Performance report', detail: 'Within 5 working days of campaign close' },
];

export default function ServicesPage() {
  return (
    <>
      <SiteHeader />
      <main id="main">
        <section className="border-b border-slate-200 bg-gradient-to-b from-slate-50 to-white">
          <div className="container-page py-16 lg:py-20">
            <span className="eyebrow">Services</span>
            <h1 className="h1 mt-5 max-w-3xl">Everything between “we should try influencers” and a report</h1>
            <p className="lead mt-5 max-w-2xl">
              Six workstreams run on every campaign. Some clients take all six as a managed service;
              others take talent matching and run the rest themselves.
            </p>
          </div>
        </section>

        <section className="section">
          <div className="container-page space-y-6">
            {services.map((service, index) => {
              const Icon = icons[service.icon as keyof typeof icons] ?? Sparkles;
              return (
                <article
                  key={service.slug}
                  id={service.slug}
                  className="grid gap-8 rounded-3xl border border-slate-200 bg-white p-7 lg:grid-cols-[1fr_1.2fr] lg:p-10"
                >
                  <div>
                    <div className="flex items-center gap-3">
                      <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-sky-50 text-sky-700">
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </span>
                      <span className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                        0{index + 1}
                      </span>
                    </div>
                    <h2 className="mt-4 text-2xl font-bold text-slate-900">{service.title}</h2>
                    <p className="mt-3 leading-relaxed text-slate-600">{service.summary}</p>
                    <p className="mt-5 rounded-xl bg-slate-50 p-4 text-sm font-medium text-slate-900">
                      {service.outcome}
                    </p>
                  </div>
                  <div>
                    <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                      What is included
                    </h3>
                    <ul className="mt-4 grid gap-3 sm:grid-cols-2">
                      {service.includes.map((item) => (
                        <li
                          key={item}
                          className="flex gap-2 rounded-xl border border-slate-100 p-3 text-sm text-slate-700"
                        >
                          <BadgeCheck className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" aria-hidden="true" />
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                </article>
              );
            })}
          </div>
        </section>

        <section className="section border-y border-slate-200 bg-slate-50">
          <div className="container-page grid gap-10 lg:grid-cols-[1fr_1.4fr]">
            <div>
              <h2 className="h2">What lands in your inbox</h2>
              <p className="lead mt-3">
                Deliverables per campaign. Nothing here is aspirational — each item is part of the
                contract.
              </p>
              <Link
                href="/brief"
                className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-sky-700 hover:text-sky-800"
              >
                Start with a brief
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
            <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white">
              <table className="w-full text-left text-sm">
                <thead className="bg-slate-50 text-xs uppercase tracking-wide text-slate-500">
                  <tr>
                    <th className="px-5 py-3 font-medium">Deliverable</th>
                    <th className="px-5 py-3 font-medium">Standard</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {deliverables.map((row) => (
                    <tr key={row.item}>
                      <td className="px-5 py-4 font-medium text-slate-900">{row.item}</td>
                      <td className="px-5 py-4 text-slate-600">{row.detail}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>

        <section className="section">
          <div className="container-page rounded-3xl border border-slate-200 bg-white p-8 sm:p-12">
            <div className="grid gap-8 lg:grid-cols-2 lg:items-center">
              <div>
                <h2 className="h2">Need a bespoke scope?</h2>
                <p className="lead mt-3">
                  Multi-market rollouts, always-on programmes, creator events and whitelisting are
                  quoted individually. Tell us the shape of the programme and we will price it.
                </p>
              </div>
              <div className="flex flex-col gap-3 sm:flex-row lg:justify-end">
                <Link
                  href="/contact"
                  className="inline-flex items-center justify-center rounded-xl bg-slate-900 px-6 py-3.5 font-semibold text-white hover:bg-slate-800"
                >
                  Talk to us
                </Link>
                <a
                  href={`mailto:${site.email}`}
                  className="inline-flex items-center justify-center rounded-xl border border-slate-200 px-6 py-3.5 font-medium text-slate-700 hover:bg-slate-50"
                >
                  Email {site.email}
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
      <JsonLd
        data={[
          serviceSchema(services.map((s) => ({ name: s.title, description: s.summary, slug: s.slug }))),
          breadcrumbSchema([
            { name: 'Home', path: '/' },
            { name: 'Services', path: '/services' },
          ]),
        ]}
      />
    </>
  );
}
