/**
 * Single source of truth for marketing copy, navigation and commercial rules.
 *
 * IMPORTANT: every figure below is a *product rule or placeholder*, not a
 * verified company claim. Claims about client counts, follower totals and
 * results are deliberately written as targets/illustrations and must be
 * replaced with verified numbers before launch.
 */

export const site = {
  name: 'Influence Agency',
  shortName: 'IA',
  legalName: 'Influence Agency Ltd',
  tagline: 'The one-stop partner for influencer campaigns',
  description:
    'Influence Agency is a full-service talent agency and platform for influencer marketing: vetted creators, campaign management, deliverables approval, consolidated invoicing and creator payouts — in one place.',
  url: process.env.NEXT_PUBLIC_SITE_URL ?? 'https://influence.agency',
  email: 'hello@influence.agency',
  creatorEmail: 'creators@influence.agency',
  phone: '+44 20 7946 0000',
  address: 'London, United Kingdom',
  social: {
    linkedin: 'https://www.linkedin.com/company/influence-agency',
    instagram: 'https://www.instagram.com/influence.agency',
    tiktok: 'https://www.tiktok.com/@influence.agency',
    youtube: 'https://www.youtube.com/@influence-agency',
  },
  platforms: ['Instagram', 'TikTok', 'YouTube', 'X', 'LinkedIn', 'Twitch', 'Pinterest'],
  niches: [
    'Beauty',
    'Fashion',
    'Fitness',
    'Food & Drink',
    'Travel',
    'Gaming',
    'Tech',
    'Home & Interiors',
    'Parenting',
    'Business',
    'Luxury',
    'Sustainability',
  ],
} as const;

export const commission = {
  agency: 0.2,
  currency: 'GBP',
  paymentTerms: 30,
};

export const nav = [
  { href: '/influencers', label: 'Creators' },
  { href: '/services', label: 'Services' },
  { href: '/pricing', label: 'Pricing' },
  { href: '/for-creators', label: 'For creators' },
  { href: '/resources', label: 'Resources' },
] as const;

export type Service = {
  slug: string;
  title: string;
  summary: string;
  icon: string;
  includes: string[];
  outcome: string;
};

export const services: Service[] = [
  {
    slug: 'talent-match',
    title: 'Talent matching',
    summary:
      'Brief in, shortlist out. We match your goals to vetted creators by niche, audience, platform and budget.',
    icon: 'search',
    includes: [
      'Vetted roster across 7 platforms and 12 niches',
      'Audience and engagement screening',
      'Shortlist with rates and sample work in 48 hours',
      'Like-for-like alternatives so you always have leverage',
    ],
    outcome: 'A shortlist you can put in front of stakeholders the same week.',
  },
  {
    slug: 'campaign-management',
    title: 'Campaign management',
    summary:
      'One place for briefs, contracts, content review, go-live dates and proof of post.',
    icon: 'layout',
    includes: [
      'Campaign workspace with brief, budget and timeline',
      'Deliverable tracking from draft to approval',
      'Content review and revision rounds',
      'Live reporting on reach, engagement and spend',
    ],
    outcome: 'No more chasing creators across DMs, spreadsheets and email threads.',
  },
  {
    slug: 'single-invoice',
    title: 'One invoice, many creators',
    summary:
      'We contract with every creator and consolidate the whole campaign into a single invoice.',
    icon: 'receipt',
    includes: [
      'Consolidated invoice per campaign or per month',
      'Stripe card and bank transfer payment',
      'Creator payouts handled by us',
      'Agency commission shown transparently',
    ],
    outcome: 'One purchase order, one payment run, zero creator admin.',
  },
  {
    slug: 'creator-management',
    title: 'Creator management',
    summary:
      'For creators: representation that finds deals, negotiates rates and handles the paperwork.',
    icon: 'users',
    includes: [
      'Profile and rate-card listing in the marketplace',
      'Inbound briefs matched to your niche',
      'Rate negotiation and contract review',
      'Payouts within 30 days of approved work',
    ],
    outcome: 'You make content. We handle the business side.',
  },
  {
    slug: 'measurement',
    title: 'Measurement',
    summary:
      'What actually moved: reach, engagement, CPM, cost per click and cost per acquisition.',
    icon: 'chart',
    includes: [
      'UTM and tracking-link setup per creator',
      'Benchmarks against previous campaigns',
      'Post-campaign report within 5 working days',
      'AI-search and organic visibility tracking',
    ],
    outcome: 'A report your finance team accepts, not a screenshot deck.',
  },
  {
    slug: 'compliance',
    title: 'Compliance & brand safety',
    summary:
      'Disclosures, usage rights and content checks — so a good campaign never becomes a legal problem.',
    icon: 'shield',
    includes: [
      'ASA-compliant #ad disclosure checks',
      'Usage and whitelisting rights in every contract',
      'Exclusivity and category-conflict screening',
      'Audience authenticity checks against inflated followers',
    ],
    outcome: 'Campaigns that pass legal review the first time.',
  },
];

export type Plan = {
  slug: string;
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

/** Product pricing rules — change these in one place, everything follows. */
export const plans: Plan[] = [
  {
    slug: 'self-serve',
    name: 'Self-serve',
    priceMonthly: 0,
    priceLabel: 'Free',
    cadence: 'no monthly fee',
    summary: 'Browse the roster, build a shortlist and send a brief. You pay only the creators you book.',
    seats: 1,
    features: [
      'Full talent marketplace access',
      '2 briefs per month',
      'Standard contracts',
      'Consolidated invoice per campaign',
      'Email support in 2 working days',
    ],
    cta: 'Start free',
    href: '/brief',
  },
  {
    slug: 'managed',
    name: 'Managed',
    priceMonthly: 499,
    priceLabel: '£499',
    cadence: 'per month',
    summary: 'A named campaign manager runs sourcing, contracts, content review and reporting end to end.',
    seats: 3,
    features: [
      'Everything in Self-serve',
      'Unlimited briefs and shortlists',
      'Dedicated campaign manager',
      'Content review and revision handling',
      'Consolidated monthly invoicing',
      'Campaign reporting within 5 days',
      'Priority creator booking',
    ],
    cta: 'Book a walkthrough',
    href: '/contact?plan=managed',
    highlight: true,
  },
  {
    slug: 'agency',
    name: 'Agency partner',
    priceMonthly: 1499,
    priceLabel: '£1,499',
    cadence: 'per month',
    summary: 'For in-house teams and agencies running always-on creator programmes across markets.',
    seats: 10,
    features: [
      'Everything in Managed',
      'Multi-brand workspaces',
      'API and CSV exports',
      'Quarterly strategy reviews',
      'Custom commission and payment terms',
      'Named finance contact',
      'SLA-backed response times',
    ],
    cta: 'Talk to sales',
    href: '/contact?plan=agency',
  },
];

export const creatorPlan = {
  name: 'Free for creators',
  summary:
    'Listing, briefs, contracts and payouts are free. We take a commission from the brand side — never from your fee.',
  points: [
    'Free profile and rate card',
    'Briefs matched to your niche',
    'Contracts reviewed before you sign',
    'Payout within 30 days of approval',
    'No sign-up or listing fees',
  ],
  commissionNote: 'Agency commission is charged to the brand. Your quoted rate is what you are paid.',
};

export type Step = { title: string; body: string };

export const brandSteps: Step[] = [
  {
    title: 'Share one brief',
    body: 'Goals, platforms, budget, timing. Five minutes of typing — no discovery call required.',
  },
  {
    title: 'Get a shortlist in 48h',
    body: 'Vetted creators with rates, audience data and sample work, plus like-for-like backups.',
  },
  {
    title: 'Approve the plan',
    body: 'We contract every creator under your master agreement and lock the go-live calendar.',
  },
  {
    title: 'Review content, then relax',
    body: 'Deliverables pass through review before publishing, so nothing goes live unchecked.',
  },
  {
    title: 'Pay once, get one report',
    body: 'A single consolidated invoice and a performance report within five working days.',
  },
];

export const creatorSteps: Step[] = [
  {
    title: 'Apply in 5 minutes',
    body: 'Your niche, platforms, audience size and rate range. We review applications weekly.',
  },
  {
    title: 'Get matched to briefs',
    body: 'Only briefs that fit your niche, platform mix and rate — no spray-and-pray outreach.',
  },
  {
    title: 'Approve the deal',
    body: 'You see the fee, deliverables and usage rights before anything is signed.',
  },
  {
    title: 'Publish and submit',
    body: 'Upload the live link in your dashboard when the content goes live.',
  },
  {
    title: 'Get paid in 30 days',
    body: 'Approved work is paid within 30 days. Every campaign shows your payout status.',
  },
];

export const differentiators = [
  {
    title: 'Agency and software in one',
    body: 'Human campaign managers backed by a workspace that tracks briefs, deliverables, invoices and payouts.',
    icon: 'sparkles',
  },
  {
    title: 'Vetted roster, not a directory',
    body: 'Creators are screened for audience authenticity, engagement quality and brand fit before listing.',
    icon: 'shield',
  },
  {
    title: 'One invoice, one payment',
    body: 'We contract every creator, so brands get a single consolidated invoice instead of twenty.',
    icon: 'receipt',
  },
  {
    title: 'Creators keep their rate',
    body: 'Commission is charged to the brand, not deducted from the creator fee.',
    icon: 'users',
  },
  {
    title: 'Proof of post and reporting',
    body: 'Every deliverable is linked, timestamped and reported against the brief.',
    icon: 'chart',
  },
  {
    title: 'Compliance built in',
    body: 'Disclosure, usage rights and exclusivity checks are part of the contract, not an afterthought.',
    icon: 'badge',
  },
];

export type Faq = { question: string; answer: string };

export const faqs: Faq[] = [
  {
    question: 'How does pricing work?',
    answer:
      'Brands pay creators their agreed rate plus an agency commission, and can add a monthly Managed or Agency partner plan for a dedicated campaign manager and unlimited briefs. Creators are never charged a listing or sign-up fee, and commission is never deducted from their fee.',
  },
  {
    question: 'How fast can a campaign go live?',
    answer:
      'Most brands receive a shortlist within two working days of sending a brief. Typical time from brief to first post is 7–14 days, depending on content review rounds and creator availability.',
  },
  {
    question: 'Do you require a minimum campaign spend?',
    answer:
      'No minimum on the self-serve plan — you can book a single creator for a single post. Managed plans are designed for brands running at least one campaign a month.',
  },
  {
    question: 'Who contracts with the creators?',
    answer:
      'We do. You sign one master agreement with the agency, and we contract each creator individually. That means one consolidated invoice, and we handle creator payouts and any rate negotiation.',
  },
  {
    question: 'Can you work with creators we already know?',
    answer:
      'Yes. You can nominate existing creators in the brief; we will vet them, contract them under the same terms and manage the campaign alongside the roster.',
  },
  {
    question: 'What platforms do you cover?',
    answer:
      'Instagram, TikTok, YouTube, X, LinkedIn, Pinterest and Twitch, with long-form video, short-form video, static posts, stories, live appearances and whitelisting available as deliverables.',
  },
  {
    question: 'How do you measure performance?',
    answer:
      'Every campaign gets UTM-tracked links and a reporting pack covering reach, engagement, CPM, click-through and conversions where tracking is available. Reports are issued within five working days of the campaign closing.',
  },
  {
    question: 'How are creators vetted?',
    answer:
      'We review audience authenticity, engagement quality, content quality, category conflicts and past brand behaviour before listing a creator. Creators with inflated or purchased followers are not accepted.',
  },
  {
    question: 'Is there a contract lock-in?',
    answer:
      'The self-serve plan has no commitment. Managed and Agency partner plans are monthly and can be cancelled with 30 days notice.',
  },
  {
    question: 'Do you handle usage rights and whitelisting?',
    answer:
      'Yes. Usage rights, paid amplification and whitelisting are agreed in writing per creator before content is published, with the licence period and territories stated in the contract.',
  },
];

/**
 * Illustrative testimonials. Placeholder copy only — replace with approved,
 * attributable customer quotes before publishing.
 */
export const testimonials: { quote: string; name: string; role: string; company: string }[] = [
  {
    quote:
      'We stopped running campaigns out of a spreadsheet. One brief, a shortlist in two days, and one invoice at the end of the month.',
    name: 'Head of Social',
    role: 'DTC skincare brand',
    company: 'Sample customer',
  },
  {
    quote:
      'The content review step is the difference. Nothing goes live that we have not seen, and disclosure is handled for us.',
    name: 'Brand Marketing Lead',
    role: 'Sports nutrition brand',
    company: 'Sample customer',
  },
  {
    quote:
      'As a creator, I finally know when I am getting paid. The briefs match my niche and the rate is what was quoted.',
    name: 'Beauty creator',
    role: '182K on Instagram',
    company: 'Roster creator',
  },
];

/** Placeholder proof points — replace with verified figures before launch. */
export const proofPoints = [
  { value: '48h', label: 'Typical shortlist turnaround' },
  { value: '7', label: 'Platforms covered' },
  { value: '30 days', label: 'Standard creator payout terms' },
  { value: '1', label: 'Consolidated invoice per campaign' },
];

export const trustLogos = ['Sample Brand Co.', 'Northwind', 'Lumen Studio', 'Field & Form', 'Kite', 'Ardent'];

export const resources = [
  {
    slug: 'influencer-campaign-brief-template',
    title: 'The one-page influencer campaign brief',
    description:
      'The exact fields we require before matching creators: objective, audience, platforms, deliverables, budget and success metric.',
    category: 'Template',
    readTime: '6 min',
  },
  {
    slug: 'creator-rate-cards-explained',
    title: 'Creator rate cards, explained',
    description:
      'What a follower tier is worth per post, how usage rights change the price, and how to spot an inflated quote.',
    category: 'Pricing',
    readTime: '8 min',
  },
  {
    slug: 'fake-follower-checklist',
    title: 'The fake follower checklist',
    description:
      'Nine signals we check before listing a creator — from engagement-to-follower ratios to comment quality.',
    category: 'Vetting',
    readTime: '5 min',
  },
  {
    slug: 'measuring-influencer-roi',
    title: 'Measuring influencer ROI without kidding yourself',
    description:
      'CPM, CPA, incrementality and the reporting fields that make finance teams pay attention.',
    category: 'Measurement',
    readTime: '9 min',
  },
  {
    slug: 'disclosure-rules-uk',
    title: 'UK influencer disclosure rules in practice',
    description:
      'ASA and CMA expectations for #ad and #gifted content, and how our contracts enforce them.',
    category: 'Compliance',
    readTime: '7 min',
  },
  {
    slug: 'always-on-creator-programme',
    title: 'Building an always-on creator programme',
    description:
      'How to move from one-off campaigns to a repeatable roster, cadence and budget model.',
    category: 'Strategy',
    readTime: '10 min',
  },
];
