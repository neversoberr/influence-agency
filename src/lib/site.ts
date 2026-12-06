/**
 * GATEZERO — single source of truth for brand copy, navigation and commercial rules.
 *
 * IMPORTANT: figures marked as placeholders are product rules or illustrations,
 * never verified claims. Replace them with real numbers before launch.
 */

export const site = {
  name: 'GATEZERO',
  wordmark: 'GATEZERO',
  mark: 'GZ',
  registered: 'GATEZERO®',
  legalName: 'GATEZERO Ltd',
  tagline: 'Influencer marketing, run properly.',
  description:
    'GATEZERO is an influencer marketing agency and campaign platform. Vetted creators, managed campaigns, approved content and one consolidated invoice — with creator payouts in 30 days.',
  url: process.env.NEXT_PUBLIC_SITE_URL ?? 'https://gatezero.co',
  email: 'campaigns@gatezero.co',
  creatorEmail: 'creators@gatezero.co',
  phone: '+44 20 7946 0000',
  address: 'Unit 04, Tunnels Arch, London, United Kingdom',
  social: {
    instagram: 'https://www.instagram.com/gatezero',
    tiktok: 'https://www.tiktok.com/@gatezero',
    youtube: 'https://www.youtube.com/@gatezero',
    linkedin: 'https://www.linkedin.com/company/gatezero',
  },
  platforms: ['Instagram', 'TikTok', 'YouTube', 'Twitch', 'Pinterest', 'LinkedIn', 'X'],
  niches: [
    'Beauty',
    'Fashion',
    'Fitness',
    'Food & Drink',
    'Gaming',
    'Tech',
    'Travel',
    'Home & Interiors',
    'Parenting',
    'Finance',
    'Music',
    'Sustainability',
  ],
} as const;

export const commission = {
  agency: 0.2,
  currency: 'GBP',
  paymentTerms: 30,
};

export const nav = [
  { href: '/creators', label: 'Creators' },
  { href: '/discovery', label: 'Discovery' },
  { href: '/planner', label: 'Planner' },
  { href: '/services', label: 'Services' },
  { href: '/pricing', label: 'Rates' },
  { href: '/for-brands', label: 'For brands' },
  { href: '/resources', label: 'Playbook' },
] as const;

export type Service = {
  slug: string;
  code: string;
  title: string;
  summary: string;
  icon: string;
  includes: string[];
  outcome: string;
};

export const services: Service[] = [
  {
    slug: 'sourcing',
    code: 'GZ_SRV_01',
    title: 'Creator sourcing',
    summary:
      'A vetted shortlist of creators who actually match the audience you are buying, with rates and audience data attached.',
    icon: 'search',
    includes: [
      'Shortlist within 48 hours of the brief',
      'Audience authenticity checked, not assumed',
      'Rate cards and usage rights confirmed up front',
      'Two like-for-like alternatives per creator',
    ],
    outcome: 'A shortlist you can defend in a planning meeting.',
  },
  {
    slug: 'campaigns',
    code: 'GZ_SRV_02',
    title: 'Campaign management',
    summary:
      'Briefing, contracting, content review, scheduling and sign-off — run by people who chase the deliverables so you do not.',
    icon: 'target',
    includes: [
      'Contracts issued before any content is made',
      'Structured content review with revision rounds',
      'Publishing schedule and deadline tracking',
      'Creator comms handled end to end',
    ],
    outcome: 'Campaigns that land on time, in the agreed format.',
  },
  {
    slug: 'ugc',
    code: 'GZ_SRV_03',
    title: 'UGC studio',
    summary:
      'Creator-made assets you own outright and can run as paid media, licensed for a stated period and territory.',
    icon: 'camera',
    includes: [
      'Creator-led video and stills for paid social',
      'Full usage rights, agreed in writing',
      'Multiple hooks and variants per concept',
      'Raw files delivered, not just final cuts',
    ],
    outcome: 'Ad creative that looks native and performs like it.',
  },
  {
    slug: 'amplification',
    code: 'GZ_SRV_04',
    title: 'Paid amplification',
    summary:
      'Whitelisting and Spark Ads run from the creator handle, with the media buying handled and reported by us.',
    icon: 'chart',
    includes: [
      'Creator authorisation and whitelisting set up',
      'Meta, TikTok and YouTube media buying',
      'Creative testing across hooks and audiences',
      'Spend, CPM and CPA reported per asset',
    ],
    outcome: 'Organic content with paid distribution behind it.',
  },
  {
    slug: 'measurement',
    code: 'GZ_SRV_05',
    title: 'Measurement',
    summary:
      'Tracking links, promo codes and post-purchase data, reported in a format your finance team will accept.',
    icon: 'activity',
    includes: [
      'Unique tracking per creator and channel',
      'Promo code redemption reporting',
      'Incrementality where it can be measured honestly',
      'Post-campaign report within 5 working days',
    ],
    outcome: 'Numbers that survive a finance review.',
  },
  {
    slug: 'compliance',
    code: 'GZ_SRV_06',
    title: 'Compliance',
    summary:
      'Disclosure, claims and usage rights checked before publication — not after a regulator or a platform flags it.',
    icon: 'shield',
    includes: [
      'Ad disclosure checked at content review',
      'Claim substantiation with the brand',
      'Usage and exclusivity windows in writing',
      'ASA and platform policy guidance',
    ],
    outcome: 'Content that can go out without a legal call.',
  },
];

export type Plan = {
  slug: string;
  code: string;
  name: string;
  priceMonthly: number;
  priceLabel: string;
  cadence: string;
  summary: string;
  seats: number;
  features: string[];
  cta: string;
  href: string;
  highlight?: boolean;
};

/** Product pricing rules — change here, everything follows. */
export const plans: Plan[] = [
  {
    slug: 'open-gate',
    code: 'GZ_PLAN_00',
    name: 'Open gate',
    priceMonthly: 0,
    priceLabel: '£0',
    cadence: 'no monthly fee',
    summary: 'Browse creators, send a brief and run a single campaign. You pay commission on what you book.',
    seats: 1,
    features: [
      'Full creator roster access',
      '2 briefs per month',
      'Standard campaign contracts',
      'Consolidated invoice per campaign',
      'Email support in 2 working days',
    ],
    cta: 'Send a brief',
    href: '/brief',
  },
  {
    slug: 'always-on',
    code: 'GZ_PLAN_01',
    name: 'Always on',
    priceMonthly: 499,
    priceLabel: '£499',
    cadence: 'per month',
    summary: 'A named campaign manager runs sourcing, contracting, content review and reporting end to end.',
    seats: 3,
    features: [
      'Everything in Open gate',
      'Unlimited briefs and revisions',
      'Dedicated campaign manager',
      'Content review with revision handling',
      'Consolidated monthly invoicing',
      'Report within 5 working days',
      'Priority creator holds',
    ],
    cta: 'Book a walkthrough',
    href: '/contact?plan=always-on',
    highlight: true,
  },
  {
    slug: 'programme',
    code: 'GZ_PLAN_02',
    name: 'Programme',
    priceMonthly: 1499,
    priceLabel: '£1,499',
    cadence: 'per month',
    summary: 'For brands and agencies running always-on creator programmes across multiple markets.',
    seats: 10,
    features: [
      'Everything in Always on',
      'Multi-brand workspaces',
      'API and CSV exports',
      'Quarterly strategy reviews',
      'Custom commission and payment terms',
      'Named finance contact',
      'SLA-backed response times',
    ],
    cta: 'Talk to the desk',
    href: '/contact?plan=programme',
  },
];

export const creatorPlan = {
  name: 'Free for creators',
  summary:
    'Get listed, get briefed, get paid. Commission is charged to the brand — never taken out of your fee.',
  points: [
    'Free profile, rate card and media kit',
    'Briefs matched to your audience, not your follower count',
    'Contracts reviewed before you accept',
    'Fee paid within 30 days of content approval',
    'No sign-up, listing or exclusivity fee',
  ],
  commissionNote: 'Commission is charged to the brand. Your quoted rate is what you are paid.',
};

export type Step = { code: string; title: string; body: string };

export const brandSteps: Step[] = [
  {
    code: 'GZ_01',
    title: 'Send the brief',
    body: 'Objective, audience, platforms, deliverables, budget and success metric. Ten minutes, no discovery call.',
  },
  {
    code: 'GZ_02',
    title: 'Shortlist in 48h',
    body: 'Matched creators with audience data, rates, recent work and like-for-like alternatives.',
  },
  {
    code: 'GZ_03',
    title: 'Contract & book',
    body: 'We contract each creator and hold their dates. Usage rights agreed before anything is made.',
  },
  {
    code: 'GZ_04',
    title: 'Review & publish',
    body: 'Content reviewed for claims, disclosure and brand fit. Revision rounds included.',
  },
  {
    code: 'GZ_05',
    title: 'One invoice, one report',
    body: 'A single consolidated invoice after approval, with reach, engagement and tracked conversions.',
  },
];

export const creatorSteps: Step[] = [
  {
    code: 'GZ_01',
    title: 'Apply in 5 minutes',
    body: 'Niche, platforms, audience and your rate range. We review applications weekly.',
  },
  {
    code: 'GZ_02',
    title: 'Get matched to briefs',
    body: 'Only briefs that fit your audience and your rate — no spray-and-pray outreach.',
  },
  {
    code: 'GZ_03',
    title: 'Approve the deal',
    body: 'You see the fee, deliverables, usage rights and exclusivity before anything is signed.',
  },
  {
    code: 'GZ_04',
    title: 'Deliver the content',
    body: 'Draft, review, publish. Revisions are agreed in the contract, not argued in the DMs.',
  },
  {
    code: 'GZ_05',
    title: 'Get paid in 30 days',
    body: 'Fee paid within 30 days of approval. Every campaign shows payout status.',
  },
];

export const differentiators = [
  {
    code: 'GZ_001',
    title: 'An agency, not a directory',
    body: 'Creators are vetted on audience authenticity, content quality and reliability before they appear on the roster.',
    icon: 'shield',
  },
  {
    code: 'GZ_002',
    title: 'One invoice, many creators',
    body: 'We contract every creator, so brands get a single consolidated invoice instead of forty.',
    icon: 'receipt',
  },
  {
    code: 'GZ_003',
    title: 'Creators keep their fee',
    body: 'Commission is charged to the brand. It is never deducted from the creator fee.',
    icon: 'wallet',
  },
  {
    code: 'GZ_004',
    title: 'Paid within 30 days',
    body: 'Creator fees are paid on 30-day terms from approval. Late payment is how you lose the good ones.',
    icon: 'clock',
  },
  {
    code: 'GZ_005',
    title: 'Hard data, no vibes',
    body: 'Reach, engagement, tracked conversions and cost per acquisition reported per creator, not per anecdote.',
    icon: 'chart',
  },
  {
    code: 'GZ_006',
    title: 'Rights in writing',
    body: 'Usage, whitelisting, exclusivity and territory agreed in the contract — before the content is made.',
    icon: 'lock',
  },
];

export type Faq = { question: string; answer: string };

export const faqs: Faq[] = [
  {
    question: 'How does commission work?',
    answer:
      'Creator fees are agreed per campaign, and 20% agency commission is charged to the brand on top, itemised on the invoice. Creators are never charged a listing fee and commission is never deducted from their fee.',
  },
  {
    question: 'How fast can we get a shortlist?',
    answer:
      'Briefs received before 4pm on a working day get a shortlist within 48 hours. Typical campaigns go live 10–14 days after brief, depending on content review and creator availability.',
  },
  {
    question: 'Is there a minimum spend?',
    answer:
      'No minimum on Open gate — you can run a single campaign with one creator. Always on and Programme are built for brands running regular campaigns.',
  },
  {
    question: 'Who contracts the creators?',
    answer:
      'We do. You sign one master agreement with GATEZERO, and we contract each creator individually. That gives you one consolidated invoice and means we handle briefs, negotiations, chasers and payouts.',
  },
  {
    question: 'Can we work with creators we already know?',
    answer:
      'Yes. Nominate them in the brief and we will vet, contract and manage them under the same terms, alongside the roster.',
  },
  {
    question: 'Which platforms and niches?',
    answer:
      'Instagram, TikTok, YouTube, Twitch, Pinterest, LinkedIn and X, across beauty, fashion, fitness, food and drink, gaming, tech, travel, home, parenting, finance, music and sustainability.',
  },
  {
    question: 'Do you produce UGC as well as campaigns?',
    answer:
      'Yes. The UGC studio produces creator-made assets for paid social, with full usage rights agreed in writing and raw files delivered, not just final cuts.',
  },
  {
    question: 'How are creators vetted?',
    answer:
      'We review content quality, audience authenticity, engagement patterns, past campaign reliability and brand safety before listing a creator. Inflated metrics are the most common reason an application is declined.',
  },
  {
    question: 'How is performance measured?',
    answer:
      'Tracking links and promo codes are issued per creator and per channel. We report reach, engagement, clicks, conversions, cost per acquisition and redemption, plus incrementality where it can be measured honestly.',
  },
  {
    question: 'Is there lock-in?',
    answer:
      'Open gate has no commitment. Always on and Programme are monthly and can be cancelled with 30 days notice.',
  },
];

/**
 * Illustrative quotes. Placeholder copy only — replace with approved,
 * attributable quotes before publishing.
 */
export const testimonials = [
  {
    quote:
      'We stopped running campaigns out of six spreadsheets. One brief, a shortlist in two days, one invoice at the end.',
    name: 'Brand lead',
    role: 'DTC skincare, London',
    company: 'Sample brand',
  },
  {
    quote:
      'The content came back approved, labelled and on time. Nothing landed on us the day before launch.',
    name: 'Social manager',
    role: 'Sports nutrition, Manchester',
    company: 'Sample brand',
  },
  {
    quote:
      'As a creator I finally know what I am being paid and when. The briefs match my audience and the rate is the rate.',
    name: 'Creator',
    role: 'Beauty, 84K followers',
    company: 'Roster creator',
  },
];

/** Placeholder proof points — replace with verified figures before launch. */
export const proofPoints = [
  { code: 'GZ_A', value: '48H', label: 'Shortlist turnaround' },
  { code: 'GZ_B', value: '07', label: 'Platforms covered' },
  { code: 'GZ_C', value: '30D', label: 'Creator payout terms' },
  { code: 'GZ_D', value: '01', label: 'Invoice per campaign' },
];

export const trustLogos = ['NOCTURNE', 'FIELDWORK', 'ARCA', 'STUDIO 8', 'PLAIN', 'KESTREL'];

export const resources = [
  {
    slug: 'campaign-brief-template',
    title: 'The one-page campaign brief',
    description:
      'The exact fields we need before a shortlist: objective, audience, platforms, deliverables, budget and success metric.',
    category: 'Template',
    readTime: '6 min',
  },
  {
    slug: 'creator-rate-cards',
    title: 'Creator rate cards, explained',
    description:
      'What a deliverable is worth per tier, how usage and exclusivity change the number, and how to spot an inflated quote.',
    category: 'Rates',
    readTime: '8 min',
  },
  {
    slug: 'fake-audience-checklist',
    title: 'The fake audience checklist',
    description:
      'Nine signals we check before listing a creator — from growth patterns to comment quality.',
    category: 'Vetting',
    readTime: '5 min',
  },
  {
    slug: 'measuring-creator-roi',
    title: 'Measuring creator ROI',
    description:
      'Tracking links, promo codes, CPM, CPA and incrementality: reporting that survives a finance review.',
    category: 'Measurement',
    readTime: '9 min',
  },
  {
    slug: 'disclosure-in-practice',
    title: 'Disclosure in practice',
    description:
      'Usage windows, whitelisting, exclusivity and paid-partnership disclosure — the rules we contract for.',
    category: 'Compliance',
    readTime: '7 min',
  },
  {
    slug: 'always-on-creator-programme',
    title: 'Building an always-on creator programme',
    description: 'How to move from one-off campaigns to a repeatable roster, cadence and budget model.',
    category: 'Strategy',
    readTime: '10 min',
  },
];

export const manifesto = ['NO GUESSWORK.', 'NO WASTED SPEND.', 'CREATOR-LED, ALWAYS.'];

export const marqueeWords = [
  'GATEZERO',
  'BRIEFS OPEN',
  'CREATOR-LED',
  'NO GUESSWORK',
  'PERFORMANCE',
  'AUDIENCE FIRST',
  '30-DAY PAYOUTS',
];
