import Link from 'next/link';
import type { Metadata } from 'next';
import {
  ArrowRight,
  BadgeCheck,
  BarChart3,
  Check,
  ClipboardList,
  HeartHandshake,
  LayoutDashboard,
  Receipt,
  Search,
  ShieldCheck,
  Sparkles,
  Users,
} from 'lucide-react';
import { SiteHeader } from '@/components/site/header';
import { SiteFooter } from '@/components/site/footer';
import { Badge } from '@/components/ui/badge';
import {
  brandSteps,
  creatorSteps,
  differentiators,
  faqs,
  plans,
  proofPoints,
  services,
  site,
} from '@/lib/site';
import { faqSchema, pageMetadata, productSchema, serviceSchema } from '@/lib/seo';
import { JsonLd } from '@/components/seo/json-ld';

export const metadata: Metadata = pageMetadata({
  title: 'Influencer Marketing Agency & Creator Platform',
  description:
    'One partner for influencer campaigns: vetted creators, managed campaigns, content review, consolidated invoicing and creator payouts. Send one brief and get a shortlist in 48 hours.',
  path: '/',
  keywords: [
    'influencer marketing agency',
    'influencer agency',
    'creator marketplace',
    'influencer campaign management',
  ],
});

const icons = {
  search: Search,
  layout: LayoutDashboard,
  receipt: Receipt,
  users: Users,
  chart: BarChart3,
  shield: ShieldCheck,
  sparkles: Sparkles,
  badge: BadgeCheck,
} as const;

function Icon({ name, className = 'h-5 w-5' }: { name: keyof typeof icons; className?: string }) {
  const Cmp = icons[name] ?? Sparkles;
  return <Cmp className={className} aria-hidden="true" />;
}

const audienceCards = [
  {
    href: '/for-brands',
    eyebrow: 'For brands & agencies',
    title: 'Book creators without the spreadsheet',
    body: 'One brief, a vetted shortlist in 48 hours, content review before anything goes live, and a single consolidated invoice at the end.',
    points: ['Vetted roster', 'Managed campaigns', 'One invoice'],
    cta: 'See how it works for brands',
  },
  {
    href: '/for-creators',
    eyebrow: 'For creators',
    title: 'Get paid work that fits your niche',
    body: 'Free to join. Briefs matched to your audience, rates you agree to, contracts reviewed, and payouts within 30 days of approval.',
    points: ['No listing fees', 'Rate stays yours', '30-day payouts'],
    cta: 'Join the roster',
  },
];

export default function HomePage() {
  const featured = services.slice(0, 6);

  return (
    <>
      <SiteHeader />
      <main id="main">
        {/* Hero */}
        <section className="relative overflow-hidden border-b border-slate-200 bg-gradient-to-b from-slate-50 via-white to-white">
          <div className="pointer-events-none absolute -right-32 -top-32 h-96 w-96 rounded-full bg-sky-100/60 blur-3xl" />
          <div className="pointer-events-none absolute -left-24 top-40 h-72 w-72 rounded-full bg-indigo-100/50 blur-3xl" />
          <div className="container-page relative grid gap-12 py-16 lg:grid-cols-2 lg:items-center lg:py-24">
            <div>
              <span className="eyebrow">
                <Sparkles className="mr-1.5 h-3.5 w-3.5" aria-hidden="true" />
                Agency + software in one
              </span>
              <h1 className="h1 mt-5">
                Influencer campaigns,
                <span className="text-sky-600"> handled end to end</span>
              </h1>
              <p className="lead mt-5 max-w-xl">
                {site.name} is a talent agency and a campaign workspace. We find the creators, run
                the campaign, review the content, pay the creators and send you one invoice.
              </p>

              <ul className="mt-7 space-y-2.5">
                {[
                  'Vetted creators across Instagram, TikTok, YouTube, LinkedIn and more',
                  'Shortlist within 48 hours of your brief',
                  'Content reviewed before it goes live',
                  'One consolidated invoice, one payment',
                ].map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-slate-700">
                    <Check className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600" aria-hidden="true" />
                    <span className="text-sm sm:text-base">{item}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-9 flex flex-col gap-3 sm:flex-row">
                <Link
                  href="/brief"
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-sky-600 px-6 py-3.5 text-base font-semibold text-white shadow-sm transition hover:bg-sky-700"
                >
                  Send a brief — free
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <Link
                  href="/influencers"
                  className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-6 py-3.5 text-base font-medium text-slate-700 transition hover:bg-slate-50"
                >
                  Browse the roster
                </Link>
              </div>

              <p className="mt-4 text-sm text-slate-500">
                No minimum spend on self-serve. Creators are never charged to be listed.
              </p>
            </div>

            {/* Product preview */}
            <div className="relative">
              <div className="rounded-3xl border border-slate-200 bg-white p-5 shadow-xl">
                <div className="flex items-center justify-between border-b border-slate-100 pb-4">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">Campaign</p>
                    <p className="font-semibold text-slate-900">Spring launch — 6 creators</p>
                  </div>
                  <Badge variant="success">Active</Badge>
                </div>
                <div className="grid grid-cols-3 gap-3 py-4">
                  {[
                    { label: 'Budget', value: '£24,000' },
                    { label: 'Deliverables', value: '14 / 18' },
                    { label: 'Approved', value: '11' },
                  ].map((stat) => (
                    <div key={stat.label} className="rounded-xl bg-slate-50 p-3">
                      <p className="text-xs text-slate-500">{stat.label}</p>
                      <p className="text-lg font-semibold text-slate-900">{stat.value}</p>
                    </div>
                  ))}
                </div>
                <ul className="space-y-2">
                  {[
                    { name: 'Maya R.', platform: 'Instagram', status: 'Approved', variant: 'success' as const },
                    { name: 'Jonas K.', platform: 'TikTok', status: 'In review', variant: 'warning' as const },
                    { name: 'Priya S.', platform: 'YouTube', status: 'Scheduled', variant: 'sky' as const },
                  ].map((row) => (
                    <li
                      key={row.name}
                      className="flex items-center justify-between rounded-xl border border-slate-100 px-3 py-2.5"
                    >
                      <div className="flex items-center gap-2.5">
                        <span className="flex h-8 w-8 items-center justify-center rounded-full bg-slate-100 text-xs font-bold text-slate-600">
                          {row.name.slice(0, 1)}
                        </span>
                        <div>
                          <p className="text-sm font-medium text-slate-900">{row.name}</p>
                          <p className="text-xs text-slate-500">{row.platform}</p>
                        </div>
                      </div>
                      <Badge variant={row.variant}>{row.status}</Badge>
                    </li>
                  ))}
                </ul>
                <div className="mt-4 flex items-center justify-between rounded-xl bg-slate-900 px-4 py-3 text-white">
                  <span className="text-sm">Consolidated invoice</span>
                  <span className="text-sm font-semibold">£24,000 · due 30 days</span>
                </div>
              </div>
              <div className="absolute -bottom-6 -left-4 hidden rounded-2xl border border-slate-200 bg-white px-4 py-3 shadow-lg sm:block">
                <p className="text-xs text-slate-500">Shortlist turnaround</p>
                <p className="text-xl font-bold text-slate-900">48 hours</p>
              </div>
            </div>
          </div>
        </section>

        {/* Proof points */}
        <section aria-label="How we work" className="border-b border-slate-200 bg-white">
          <div className="container-page grid grid-cols-2 gap-6 py-10 sm:grid-cols-4">
            {proofPoints.map((point) => (
              <div key={point.label}>
                <p className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">{point.value}</p>
                <p className="mt-1 text-sm text-slate-600">{point.label}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Two audiences */}
        <section className="section">
          <div className="container-page">
            <div className="mx-auto max-w-2xl text-center">
              <h2 className="h2">One platform, two audiences</h2>
              <p className="lead mt-3">
                Brands get campaigns run for them. Creators get paid work without the admin.
              </p>
            </div>
            <div className="mt-12 grid gap-6 lg:grid-cols-2">
              {audienceCards.map((card) => (
                <div
                  key={card.href}
                  className="flex flex-col rounded-3xl border border-slate-200 bg-white p-8 shadow-sm"
                >
                  <p className="text-xs font-semibold uppercase tracking-wider text-sky-600">{card.eyebrow}</p>
                  <h3 className="mt-3 text-2xl font-bold text-slate-900">{card.title}</h3>
                  <p className="mt-3 text-slate-600">{card.body}</p>
                  <ul className="mt-5 flex flex-wrap gap-2">
                    {card.points.map((p) => (
                      <li key={p} className="rounded-full bg-slate-100 px-3 py-1 text-xs font-medium text-slate-700">
                        {p}
                      </li>
                    ))}
                  </ul>
                  <Link
                    href={card.href}
                    className="mt-7 inline-flex items-center gap-2 text-sm font-semibold text-sky-700 hover:text-sky-800"
                  >
                    {card.cta}
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Services */}
        <section id="services" className="section border-y border-slate-200 bg-slate-50">
          <div className="container-page">
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div className="max-w-2xl">
                <h2 className="h2">Six things that make one partner enough</h2>
                <p className="lead mt-3">
                  Every campaign runs through the same six workstreams — managed by people, tracked
                  in the platform.
                </p>
              </div>
              <Link href="/services" className="text-sm font-semibold text-sky-700 hover:text-sky-800">
                All services →
              </Link>
            </div>

            <div className="card-grid mt-12">
              {featured.map((service) => (
                <div key={service.slug} className="rounded-2xl border border-slate-200 bg-white p-6">
                  <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-sky-50 text-sky-700">
                    <Icon name={service.icon as keyof typeof icons} />
                  </span>
                  <h3 className="mt-4 text-lg font-semibold text-slate-900">{service.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">{service.summary}</p>
                  <p className="mt-4 border-t border-slate-100 pt-4 text-sm font-medium text-slate-900">
                    {service.outcome}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* How it works */}
        <section className="section">
          <div className="container-page grid gap-14 lg:grid-cols-2">
            {[
              { title: 'How it works for brands', steps: brandSteps, href: '/for-brands', cta: 'Brand overview' },
              { title: 'How it works for creators', steps: creatorSteps, href: '/for-creators', cta: 'Creator overview' },
            ].map((group) => (
              <div key={group.title}>
                <h2 className="h2">{group.title}</h2>
                <ol className="mt-8 space-y-6">
                  {group.steps.map((step, i) => (
                    <li key={step.title} className="flex gap-4">
                      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-slate-900 text-sm font-bold text-white">
                        {i + 1}
                      </span>
                      <div>
                        <p className="font-semibold text-slate-900">{step.title}</p>
                        <p className="mt-1 text-sm leading-relaxed text-slate-600">{step.body}</p>
                      </div>
                    </li>
                  ))}
                </ol>
                <Link
                  href={group.href}
                  className="mt-8 inline-flex items-center gap-2 text-sm font-semibold text-sky-700 hover:text-sky-800"
                >
                  {group.cta}
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            ))}
          </div>
        </section>

        {/* Why us */}
        <section className="section border-y border-slate-200 bg-slate-50">
          <div className="container-page">
            <div className="mx-auto max-w-2xl text-center">
              <h2 className="h2">Built for the parts that usually go wrong</h2>
              <p className="lead mt-3">
                Rate disputes, ghosting, missing disclosures, twenty invoices. Each one has a
                defined process here.
              </p>
            </div>
            <div className="card-grid mt-12">
              {differentiators.map((item) => (
                <div key={item.title} className="rounded-2xl border border-slate-200 bg-white p-6">
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-slate-900 text-white">
                    <Icon name={item.icon as keyof typeof icons} className="h-5 w-5" />
                  </span>
                  <h3 className="mt-4 font-semibold text-slate-900">{item.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">{item.body}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Pricing teaser */}
        <section className="section">
          <div className="container-page">
            <div className="mx-auto max-w-2xl text-center">
              <h2 className="h2">Start free, add a manager when you need one</h2>
              <p className="lead mt-3">
                Creators are paid their rate plus commission. Managed plans add campaign managers
                and unlimited briefs.
              </p>
            </div>
            <div className="mt-12 grid gap-6 lg:grid-cols-3">
              {plans.map((plan) => (
                <div
                  key={plan.slug}
                  className={`flex flex-col rounded-3xl border p-7 ${
                    plan.highlight
                      ? 'border-sky-300 bg-sky-50/40 shadow-md ring-1 ring-sky-200'
                      : 'border-slate-200 bg-white'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <h3 className="font-semibold text-slate-900">{plan.name}</h3>
                    {plan.highlight && <Badge variant="sky">Most popular</Badge>}
                  </div>
                  <p className="mt-4 flex items-baseline gap-1">
                    <span className="text-3xl font-bold text-slate-900">{plan.priceLabel}</span>
                    <span className="text-sm text-slate-500">{plan.cadence}</span>
                  </p>
                  <p className="mt-3 text-sm text-slate-600">{plan.summary}</p>
                  <ul className="mt-5 flex-1 space-y-2">
                    {plan.features.slice(0, 4).map((f) => (
                      <li key={f} className="flex items-start gap-2 text-sm text-slate-700">
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" aria-hidden="true" />
                        {f}
                      </li>
                    ))}
                  </ul>
                  <Link
                    href={plan.href}
                    className={`mt-6 inline-flex items-center justify-center rounded-xl px-4 py-2.5 text-sm font-semibold ${
                      plan.highlight
                        ? 'bg-sky-600 text-white hover:bg-sky-700'
                        : 'border border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
                    }`}
                  >
                    {plan.cta}
                  </Link>
                </div>
              ))}
            </div>
            <p className="mt-6 text-center text-sm text-slate-500">
              <Link href="/pricing" className="font-semibold text-sky-700 hover:text-sky-800">
                See the full pricing comparison →
              </Link>
            </p>
          </div>
        </section>

        {/* FAQ */}
        <section id="faq" className="section border-y border-slate-200 bg-slate-50">
          <div className="container-page grid gap-10 lg:grid-cols-[1fr_1.4fr]">
            <div>
              <h2 className="h2">Questions we get every week</h2>
              <p className="lead mt-3">
                Still unsure? Email{' '}
                <a href={`mailto:${site.email}`} className="font-semibold text-sky-700 hover:underline">
                  {site.email}
                </a>{' '}
                and a human answers.
              </p>
              <Link
                href="/faq"
                className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-sky-700 hover:text-sky-800"
              >
                Read the full FAQ
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
            <div className="divide-y divide-slate-200 rounded-2xl border border-slate-200 bg-white">
              {faqs.slice(0, 6).map((faq) => (
                <details key={faq.question} className="group px-5 py-4">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-medium text-slate-900">
                    {faq.question}
                    <span className="text-slate-400 transition group-open:rotate-45">+</span>
                  </summary>
                  <p className="mt-3 text-sm leading-relaxed text-slate-600">{faq.answer}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="section">
          <div className="container-page">
            <div className="relative overflow-hidden rounded-3xl bg-slate-900 px-6 py-14 text-center sm:px-12">
              <div className="pointer-events-none absolute inset-x-0 -top-24 mx-auto h-64 w-64 rounded-full bg-sky-500/20 blur-3xl" />
              <HeartHandshake className="mx-auto h-10 w-10 text-sky-400" aria-hidden="true" />
              <h2 className="mt-4 text-3xl font-bold text-white sm:text-4xl">Send one brief. Get a real shortlist.</h2>
              <p className="mx-auto mt-3 max-w-xl text-slate-300">
                Tell us the goal, budget and platforms. You get vetted creators with rates and
                audience data within two working days.
              </p>
              <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
                <Link
                  href="/brief"
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-white px-6 py-3.5 text-base font-semibold text-slate-900 hover:bg-slate-100"
                >
                  <ClipboardList className="h-4 w-4" aria-hidden="true" />
                  Start a brief
                </Link>
                <Link
                  href="/contact"
                  className="inline-flex items-center justify-center rounded-xl border border-slate-700 px-6 py-3.5 text-base font-medium text-white hover:bg-slate-800"
                >
                  Book a 15-minute call
                </Link>
              </div>
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />

      <JsonLd
        data={[
          serviceSchema(services.map((s) => ({ name: s.title, description: s.summary, slug: s.slug }))),
          faqSchema(faqs),
          productSchema(plans.map((p) => ({ name: p.name, summary: p.summary, priceMonthly: p.priceMonthly }))),
        ]}
      />
    </>
  );
}
