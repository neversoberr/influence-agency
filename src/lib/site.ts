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
  tagline: 'Booking, management and campaigns for underground artists.',
  description:
    'GATEZERO is a talent agency and campaign platform for underground electronic culture: vetted DJs, producers and live acts, managed bookings, contracted campaigns and one consolidated invoice.',
  url: process.env.NEXT_PUBLIC_SITE_URL ?? 'https://gatezero.co',
  email: 'bookings@gatezero.co',
  creatorEmail: 'artists@gatezero.co',
  phone: '+44 20 7946 0000',
  address: 'Unit 04, Tunnels Arch, London, United Kingdom',
  social: {
    instagram: 'https://www.instagram.com/gatezero',
    tiktok: 'https://www.tiktok.com/@gatezero',
    youtube: 'https://www.youtube.com/@gatezero',
    soundcloud: 'https://soundcloud.com/gatezero',
    bandcamp: 'https://gatezero.bandcamp.com',
  },
  platforms: ['Instagram', 'TikTok', 'SoundCloud', 'YouTube', 'Bandcamp', 'Twitch', 'Resident Advisor'],
  genres: [
    'Hard Techno',
    'Acid',
    'Electro',
    'Breakbeat',
    'Jungle',
    'Dub Techno',
    'Industrial',
    'Ambient',
    'Hyperpop',
    'Bass',
    'Trance',
    'Experimental',
  ],
} as const;

export const commission = {
  agency: 0.2,
  currency: 'GBP',
  paymentTerms: 30,
};

export const nav = [
  { href: '/roster', label: 'Roster' },
  { href: '/services', label: 'Services' },
  { href: '/pricing', label: 'Rates' },
  { href: '/for-artists', label: 'For artists' },
  { href: '/resources', label: 'Field notes' },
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
    slug: 'booking',
    code: 'GZ_SRV_01',
    title: 'Booking',
    summary:
      'Clubs, festivals, warehouses and brands book directly from a vetted roster. We handle the rider, the fee and the paperwork.',
    icon: 'calendar',
    includes: [
      'Direct booking desk across EU and UK',
      'Rider, tech spec and travel handled',
      'Contract issued before announcement',
      'Deposit and balance chased for you',
    ],
    outcome: 'A confirmed date and a signed contract, not a maybe.',
  },
  {
    slug: 'management',
    code: 'GZ_SRV_02',
    title: 'Management',
    summary:
      'Career direction for artists who need someone answering emails at 2am. Release strategy, brand deals and rate setting.',
    icon: 'compass',
    includes: [
      'Release calendar and label liaison',
      'Fee and rate-card setting',
      'Brand partnership negotiation',
      'Monthly career review',
    ],
    outcome: 'You play. We run the business.',
  },
  {
    slug: 'campaigns',
    code: 'GZ_SRV_03',
    title: 'Campaigns',
    summary:
      'Brand and label campaigns run through underground artists: content, live integration and paid amplification.',
    icon: 'target',
    includes: [
      'Brief to shortlist in 48 hours',
      'Artist-picked, not label-forced',
      'Content review before anything drops',
      'Tracking links and post-campaign report',
    ],
    outcome: 'Underground reach with a report your brand team can defend.',
  },
  {
    slug: 'production',
    code: 'GZ_SRV_04',
    title: 'Production',
    summary:
      'Full-width visual assets for the roster: studio sessions, live capture, artist portraits and release artwork direction.',
    icon: 'camera',
    includes: [
      'Live set and studio capture',
      'Artist portraits on hard flash',
      'Release artwork direction',
      'Asset licensing agreed up front',
    ],
    outcome: 'Assets that look like the night felt.',
  },
  {
    slug: 'ticketing',
    code: 'GZ_SRV_05',
    title: 'Ticketing & events',
    summary:
      'We build and promote the night: line-up, ticketing, promoter partnerships and door data.',
    icon: 'ticket',
    includes: [
      'Line-up curation from the roster',
      'Ticket tiers and sales reporting',
      'Promoter and venue liaison',
      'Post-event audience data',
    ],
    outcome: 'A room that fills, with data on who came.',
  },
  {
    slug: 'clearance',
    code: 'GZ_SRV_06',
    title: 'Clearance & rights',
    summary:
      'Usage, sync, exclusivity and territory rights agreed in writing — so a good record never becomes a legal problem.',
    icon: 'lock',
    includes: [
      'Usage and sync licensing',
      'Territory and exclusivity windows',
      'Sample and remix clearance liaison',
      'Contracts reviewed before signing',
    ],
    outcome: 'Rights that hold up when someone asks.',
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
    summary: 'Browse the roster, request a date or send a campaign brief. You pay only for the artists you book.',
    seats: 1,
    features: [
      'Full roster access',
      '2 booking requests per month',
      'Standard contract templates',
      'Consolidated invoice per booking',
      'Email support in 2 working days',
    ],
    cta: 'Request a date',
    href: '/book',
  },
  {
    slug: 'night-shift',
    code: 'GZ_PLAN_01',
    name: 'Night shift',
    priceMonthly: 499,
    priceLabel: '£499',
    cadence: 'per month',
    summary: 'A named booking manager runs sourcing, contracts, content review and reporting end to end.',
    seats: 3,
    features: [
      'Everything in Open gate',
      'Unlimited booking requests',
      'Dedicated booking manager',
      'Content review and revision handling',
      'Consolidated monthly invoicing',
      'Campaign report within 5 days',
      'Priority artist holds',
    ],
    cta: 'Book a walkthrough',
    href: '/contact?plan=night-shift',
    highlight: true,
  },
  {
    slug: 'residency',
    code: 'GZ_PLAN_02',
    name: 'Residency',
    priceMonthly: 1499,
    priceLabel: '£1,499',
    cadence: 'per month',
    summary: 'For promoters, labels and brands running always-on artist programmes across markets.',
    seats: 10,
    features: [
      'Everything in Night shift',
      'Multi-brand workspaces',
      'API and CSV exports',
      'Quarterly strategy reviews',
      'Custom commission and payment terms',
      'Named finance contact',
      'SLA-backed response times',
    ],
    cta: 'Talk to the desk',
    href: '/contact?plan=residency',
  },
];

export const artistPlan = {
  name: 'Free for artists',
  summary:
    'Get listed, get booked, get paid. We take commission from the booker — never from your fee.',
  points: [
    'Free profile, rate card and press kit',
    'Booking requests matched to your sound',
    'Contracts reviewed before you sign',
    'Fee paid within 30 days of the date',
    'No sign-up, listing or exclusivity fee',
  ],
  commissionNote: 'Commission is charged to the booker. Your quoted fee is what you are paid.',
};

export type Step = { code: string; title: string; body: string };

export const bookerSteps: Step[] = [
  {
    code: 'GZ_01',
    title: 'Send the date',
    body: 'Venue, date, budget, capacity and the sound you want. Five minutes, no discovery call required.',
  },
  {
    code: 'GZ_02',
    title: 'Shortlist in 48h',
    body: 'Available artists with fees, riders, recent sets and like-for-like alternatives.',
  },
  {
    code: 'GZ_03',
    title: 'Contract & hold',
    body: 'We issue the contract, confirm tech spec and travel, and hold the date properly.',
  },
  {
    code: 'GZ_04',
    title: 'Assets & promotion',
    body: 'Announcement assets, artist handles and set links delivered ready to post.',
  },
  {
    code: 'GZ_05',
    title: 'One invoice, one report',
    body: 'A single consolidated invoice after the date, with reach and campaign data where relevant.',
  },
];

export const artistSteps: Step[] = [
  {
    code: 'GZ_01',
    title: 'Apply in 5 minutes',
    body: 'Genre, platforms, audience and your fee range. We review applications every week.',
  },
  {
    code: 'GZ_02',
    title: 'Get matched to dates',
    body: 'Only requests that fit your sound, travel range and fee — no spray-and-pray outreach.',
  },
  {
    code: 'GZ_03',
    title: 'Approve the deal',
    body: 'You see the fee, set length, rider and usage rights before anything is signed.',
  },
  {
    code: 'GZ_04',
    title: 'Play the date',
    body: 'Tech spec confirmed, travel handled, contract in your inbox before you leave.',
  },
  {
    code: 'GZ_05',
    title: 'Get paid in 30 days',
    body: 'Fee paid within 30 days of the date. Every booking shows payout status.',
  },
];

export const differentiators = [
  {
    code: 'GZ_001',
    title: 'Agency, not a directory',
    body: 'Artists are vetted — sound, draw, professionalism and audience — before they appear on the roster.',
    icon: 'shield',
  },
  {
    code: 'GZ_002',
    title: 'One invoice, many artists',
    body: 'We contract every artist, so promoters get a single consolidated invoice instead of nine.',
    icon: 'receipt',
  },
  {
    code: 'GZ_003',
    title: 'Artists keep their fee',
    body: 'Commission is charged to the booker. It is never deducted from the artist fee.',
    icon: 'wallet',
  },
  {
    code: 'GZ_004',
    title: 'Paid within 30 days',
    body: 'Artist fees are paid on 30-day terms. Late payment is how you lose the good ones.',
    icon: 'clock',
  },
  {
    code: 'GZ_005',
    title: 'Hard data, no vibes',
    body: 'Draw, reach, ticket sales and campaign performance reported per booking, not per anecdote.',
    icon: 'chart',
  },
  {
    code: 'GZ_006',
    title: 'Rights in writing',
    body: 'Usage, sync, exclusivity and territory agreed in the contract — before the announcement.',
    icon: 'lock',
  },
];

export type Faq = { question: string; answer: string };

export const faqs: Faq[] = [
  {
    question: 'How do booking fees work?',
    answer:
      'The artist fee is agreed with the artist, and booking commission is charged to the booker on top and itemised on the invoice. Artists are never charged a listing fee and commission is never deducted from their fee.',
  },
  {
    question: 'How fast can a date be confirmed?',
    answer:
      'Most bookers receive an availability shortlist within two working days. A typical date is confirmed 7–14 days after the request, depending on contract and rider turnaround.',
  },
  {
    question: 'Is there a minimum spend?',
    answer:
      'No minimum on Open gate — you can book one artist for one night. Night shift and Residency are built for promoters and brands running regular programming.',
  },
  {
    question: 'Who contracts the artists?',
    answer:
      'We do. You sign one master agreement with GATEZERO, and we contract each artist individually. That gives you one consolidated invoice and means we handle rider negotiation, travel and payouts.',
  },
  {
    question: 'Can we book artists we already know?',
    answer:
      'Yes. Nominate them in the request; we will vet, contract and manage them under the same terms, alongside the roster.',
  },
  {
    question: 'What genres and platforms?',
    answer:
      'Hard techno, acid, electro, breakbeat, jungle, dub techno, industrial, ambient, hyperpop, bass, trance and experimental. Promotion runs across Instagram, TikTok, SoundCloud, YouTube, Bandcamp, Twitch and Resident Advisor.',
  },
  {
    question: 'Do you run brand campaigns too?',
    answer:
      'Yes. Campaigns route through the same roster: artist-picked content, live integration and paid amplification, with tracking and a post-campaign report within five working days.',
  },
  {
    question: 'How are artists vetted?',
    answer:
      'We review recorded sets, draw and ticket history, professionalism, audience authenticity and past behaviour before listing an artist. Inflated numbers are the most common reason an application is declined.',
  },
  {
    question: 'Is there lock-in?',
    answer:
      'Open gate has no commitment. Night shift and Residency are monthly and can be cancelled with 30 days notice.',
  },
  {
    question: 'Do you handle usage and sync rights?',
    answer:
      'Yes. Usage, sync, exclusivity and territory windows are agreed in writing per artist before announcement, with the licence period and territories stated in the contract.',
  },
];

/**
 * Illustrative quotes. Placeholder copy only — replace with approved,
 * attributable quotes before publishing.
 */
export const testimonials = [
  {
    quote:
      'We stopped running line-ups out of a group chat. One request, a shortlist in two days, one invoice after the night.',
    name: 'Promoter',
    role: 'Warehouse series, London',
    company: 'Sample promoter',
  },
  {
    quote:
      'The contract and rider were sorted before we announced. Nothing landed on us at soundcheck.',
    name: 'Venue booker',
    role: '400-cap room, Berlin',
    company: 'Sample venue',
  },
  {
    quote:
      'As an artist I finally know what I am being paid and when. The dates match my sound and the fee is the fee.',
    name: 'Producer / DJ',
    role: 'Hard techno, 42K monthly listeners',
    company: 'Roster artist',
  },
];

/** Placeholder proof points — replace with verified figures before launch. */
export const proofPoints = [
  { code: 'GZ_A', value: '48H', label: 'Shortlist turnaround' },
  { code: 'GZ_B', value: '07', label: 'Promotion platforms' },
  { code: 'GZ_C', value: '30D', label: 'Artist payout terms' },
  { code: 'GZ_D', value: '01', label: 'Invoice per booking' },
];

export const trustLogos = ['TUNNELS', 'BAHN', 'FREQ', 'SECTION 8', 'NOCTURNE', 'GRID'];

export const resources = [
  {
    slug: 'booking-brief-template',
    title: 'The one-page booking request',
    description:
      'The exact fields we require before sending availability: date, capacity, budget, sound, set length and curfew.',
    category: 'Template',
    readTime: '6 min',
  },
  {
    slug: 'artist-fee-cards',
    title: 'Artist fee cards, explained',
    description:
      'What a set is worth per tier, how travel and rider change the fee, and how to spot an inflated quote.',
    category: 'Fees',
    readTime: '8 min',
  },
  {
    slug: 'fake-draw-checklist',
    title: 'The fake draw checklist',
    description:
      'Nine signals we check before listing an artist — from ticket history to playlist placement.',
    category: 'Vetting',
    readTime: '5 min',
  },
  {
    slug: 'measuring-underground-campaigns',
    title: 'Measuring underground campaigns',
    description:
      'Ticket links, CPM, redemption and incrementality: reporting that survives a brand finance review.',
    category: 'Measurement',
    readTime: '9 min',
  },
  {
    slug: 'rights-and-disclosure-uk',
    title: 'Rights and disclosure in practice',
    description:
      'Usage windows, exclusivity, sync and paid-partnership disclosure — the rules we contract for.',
    category: 'Rights',
    readTime: '7 min',
  },
  {
    slug: 'always-on-artist-programme',
    title: 'Building an always-on artist programme',
    description: 'How to move from one-off nights to a repeatable roster, cadence and budget model.',
    category: 'Strategy',
    readTime: '10 min',
  },
];

export const manifesto = [
  'NO RULES.',
  'NO LIMITS.',
  'AN UNDERGROUND MOVEMENT.',
];

export const marqueeWords = [
  'GATEZERO',
  'BOOKINGS OPEN',
  'HARD TECHNO',
  'ACID',
  'NO RULES',
  'UNDERGROUND',
  'ARTISTS FIRST',
  '30-DAY PAYOUTS',
];
