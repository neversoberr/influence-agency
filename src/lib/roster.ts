import { site } from '@/lib/site';

/**
 * Demo roster shown when no database is connected, and used to render sample
 * profiles. These are illustrative records, not real people: names are
 * fictional and every field is generated for demonstration purposes.
 */
export type DemoCreator = {
  id: string;
  name: string;
  realName?: string;
  headline: string;
  bio: string;
  niche: string;
  location: string;
  platforms: { platform: string; handle: string; followers: number; engagement: number }[];
  followers: number;
  engagement: number;
  rateMin: number;
  rateMax: number;
  audience: string;
  highlights: string[];
  availability: boolean;
  image?: string;
};

const raw: Omit<DemoCreator, 'followers' | 'engagement'>[] = [
  {
    id: 'maya-rodriguez',
    name: 'Maya Rodriguez',
    headline: 'Fashion & lifestyle creator turning everyday outfits into saves',
    bio: 'Maya builds outfit-led content for high-street and premium fashion brands. Audience skews 25–34, UK and Ireland, with strong save and share rates on carousel posts.',
    niche: 'Fashion',
    location: 'London, UK',
    platforms: [
      { platform: 'Instagram', handle: '@mayastyle', followers: 182000, engagement: 4.2 },
      { platform: 'TikTok', handle: '@mayastyle', followers: 96000, engagement: 6.1 },
    ],
    rateMin: 1800,
    rateMax: 4200,
    audience: '74% women, 25–34, UK',
    highlights: ['Outfit carousels', 'Try-on reels', 'Seasonal lookbooks'],
    availability: true,
  },
  {
    id: 'jonas-keller',
    name: 'Jonas Keller',
    headline: 'Short-form fitness content with a coaching background',
    bio: 'Former strength coach making form-check and programme content. High completion rates and an audience that buys training products.',
    niche: 'Fitness',
    location: 'Manchester, UK',
    platforms: [
      { platform: 'TikTok', handle: '@jonaskeller', followers: 412000, engagement: 5.4 },
      { platform: 'YouTube', handle: '@jonaskeller', followers: 88000, engagement: 3.1 },
    ],
    rateMin: 2400,
    rateMax: 6000,
    audience: '68% men, 18–29, UK',
    highlights: ['Form-check series', 'Programme reviews', 'Gym vlogs'],
    availability: true,
  },
  {
    id: 'priya-shah',
    name: 'Priya Shah',
    headline: 'Beauty reviews with a dermatology-adjacent lens',
    bio: 'Ingredient-first skincare and makeup reviews. Priya will not take a deal she cannot substantiate, which is why her audience trusts the recommendations.',
    niche: 'Beauty',
    location: 'Birmingham, UK',
    platforms: [
      { platform: 'YouTube', handle: '@priyashah', followers: 236000, engagement: 4.8 },
      { platform: 'Instagram', handle: '@priyashah', followers: 118000, engagement: 3.6 },
    ],
    rateMin: 3200,
    rateMax: 7500,
    audience: '81% women, 22–38, UK/EU',
    highlights: ['Ingredient breakdowns', 'Long-form reviews', 'Routine series'],
    availability: true,
  },
  {
    id: 'theo-bennett',
    name: 'Theo Bennett',
    headline: 'Food creator for kitchens that actually exist',
    bio: 'Weeknight recipes, supermarket hauls and appliance tests aimed at households cooking five nights a week.',
    niche: 'Food & Drink',
    location: 'Bristol, UK',
    platforms: [
      { platform: 'Instagram', handle: '@theocooks', followers: 143000, engagement: 4.4 },
      { platform: 'TikTok', handle: '@theocooks', followers: 267000, engagement: 5.9 },
    ],
    rateMin: 1500,
    rateMax: 3800,
    audience: '61% women, 25–44, UK',
    highlights: ['Recipe reels', 'Product integration', 'Haul formats'],
    availability: true,
  },
  {
    id: 'lena-fischer',
    name: 'Lena Fischer',
    headline: 'Travel and hotel content with honest price context',
    bio: 'City guides and hotel reviews that always mention what it costs. Strong affiliate and booking-link performance.',
    niche: 'Travel',
    location: 'Edinburgh, UK',
    platforms: [
      { platform: 'Instagram', handle: '@lenatravels', followers: 208000, engagement: 3.9 },
      { platform: 'YouTube', handle: '@lenatravels', followers: 74000, engagement: 4.2 },
    ],
    rateMin: 2200,
    rateMax: 5200,
    audience: '57% women, 25–39, UK/EU',
    highlights: ['Hotel reels', 'City guides', 'Long-form travel docs'],
    availability: false,
  },
  {
    id: 'sam-okafor',
    name: 'Sam Okafor',
    headline: 'Gaming and tech set-ups, streams and reviews',
    bio: 'Twitch-first creator covering peripherals, monitors and GPU builds, with a YouTube review library and a Discord community that asks for discount codes.',
    niche: 'Gaming',
    location: 'Leeds, UK',
    platforms: [
      { platform: 'Twitch', handle: '@samplays', followers: 154000, engagement: 7.2 },
      { platform: 'YouTube', handle: '@samplays', followers: 121000, engagement: 3.4 },
    ],
    rateMin: 1900,
    rateMax: 4800,
    audience: '79% men, 18–30, UK',
    highlights: ['Stream segments', 'Set-up builds', 'Launch-day streams'],
    availability: true,
  },
  {
    id: 'aisha-noor',
    name: 'Aisha Noor',
    headline: 'Home, interiors and renovation on a real budget',
    bio: 'Rental-friendly interiors and DIY. Aisha shoots on location and licenses stills alongside video, which suits brands wanting more than one asset.',
    niche: 'Home & Interiors',
    location: 'Glasgow, UK',
    platforms: [
      { platform: 'Instagram', handle: '@aishamakeshome', followers: 97000, engagement: 5.1 },
      { platform: 'Pinterest', handle: '@aishamakeshome', followers: 210000, engagement: 2.4 },
    ],
    rateMin: 1200,
    rateMax: 3000,
    audience: '86% women, 28–45, UK',
    highlights: ['Room makeovers', 'Product styling', 'Pinterest pin sets'],
    availability: true,
  },
  {
    id: 'marcus-hale',
    name: 'Marcus Hale',
    headline: 'Business and finance explainers for founders',
    bio: 'LinkedIn-first creator who makes short video explainers on operations, pricing and hiring. Audience is decision-makers, not consumers.',
    niche: 'Business',
    location: 'London, UK',
    platforms: [
      { platform: 'LinkedIn', handle: '@marcushale', followers: 63000, engagement: 6.8 },
      { platform: 'YouTube', handle: '@marcushale', followers: 41000, engagement: 3.2 },
    ],
    rateMin: 2600,
    rateMax: 6500,
    audience: '58% founders/operators, UK/US',
    highlights: ['Talking-head explainers', 'Carousel posts', 'Webinar hosting'],
    availability: true,
  },
  {
    id: 'ruby-chen',
    name: 'Ruby Chen',
    headline: 'Parenting content without the performance',
    bio: 'Real-world parenting products tested with two children under five. Audience converts on practical, safety-first recommendations.',
    niche: 'Parenting',
    location: 'Cardiff, UK',
    platforms: [
      { platform: 'Instagram', handle: '@rubyandtwo', followers: 76000, engagement: 4.9 },
      { platform: 'TikTok', handle: '@rubyandtwo', followers: 134000, engagement: 5.2 },
    ],
    rateMin: 1100,
    rateMax: 2800,
    audience: '92% women, 28–42, UK',
    highlights: ['Product tests', 'Day-in-the-life', 'Nursery reels'],
    availability: true,
  },
  {
    id: 'diego-santos',
    name: 'Diego Santos',
    headline: 'Tech reviews for people who keep phones for four years',
    bio: 'Long-form reviews and comparison videos focused on durability, battery and resale value rather than launch-day hype.',
    niche: 'Tech',
    location: 'Dublin, IE',
    platforms: [
      { platform: 'YouTube', handle: '@diegotech', followers: 318000, engagement: 4.1 },
      { platform: 'X', handle: '@diegotech', followers: 52000, engagement: 2.8 },
    ],
    rateMin: 3500,
    rateMax: 8200,
    audience: '72% men, 24–40, UK/IE/EU',
    highlights: ['Comparison videos', 'Long-term reviews', 'Launch coverage'],
    availability: true,
  },
  {
    id: 'nadia-petrova',
    name: 'Nadia Petrova',
    headline: 'Luxury styling and editorial partnerships',
    bio: 'Editorial-quality fashion and jewellery content for premium houses, with usage rights built into every brief.',
    niche: 'Luxury',
    location: 'Paris, FR',
    platforms: [
      { platform: 'Instagram', handle: '@nadiap', followers: 289000, engagement: 3.4 },
      { platform: 'YouTube', handle: '@nadiap', followers: 45000, engagement: 3.9 },
    ],
    rateMin: 4800,
    rateMax: 11000,
    audience: '66% women, 26–45, EU/UK',
    highlights: ['Editorial shoots', 'Campaign stills', 'Event coverage'],
    availability: false,
  },
  {
    id: 'tom-whitfield',
    name: 'Tom Whitfield',
    headline: 'Sustainability without the greenwash',
    bio: 'Repairs, second-hand hauls and product longevity tests. Tom declines briefs that cannot back up environmental claims.',
    niche: 'Sustainability',
    location: 'Norwich, UK',
    platforms: [
      { platform: 'YouTube', handle: '@tomrepairs', followers: 92000, engagement: 5.6 },
      { platform: 'Instagram', handle: '@tomrepairs', followers: 68000, engagement: 4.3 },
    ],
    rateMin: 1400,
    rateMax: 3600,
    audience: '54% women, 24–40, UK',
    highlights: ['Repair series', 'Longevity tests', 'Second-hand hauls'],
    availability: true,
  },
];

export const demoRoster: DemoCreator[] = raw.map((c) => {
  const followers = c.platforms.reduce((sum, p) => sum + p.followers, 0);
  const engagement =
    c.platforms.reduce((sum, p) => sum + p.engagement * p.followers, 0) / Math.max(followers, 1);
  return {
    ...c,
    followers,
    engagement: Math.round(engagement * 10) / 10,
  };
});

export const rosterNiches = Array.from(new Set(demoRoster.map((c) => c.niche))).sort();
export const rosterPlatforms = Array.from(
  new Set(demoRoster.flatMap((c) => c.platforms.map((p) => p.platform)))
).sort();

export function getDemoCreator(id: string) {
  return demoRoster.find((c) => c.id === id);
}

export const nicheContent: Record<string, { intro: string; why: string[] }> = {
  Fashion: {
    intro:
      'Fashion creators sell outfit decisions. The best ones make a product look wearable in a real wardrobe, not on a shoot set.',
    why: [
      'Save-heavy carousel formats with a long tail in Explore',
      'Try-on and styling content that shortens the buying decision',
      'Seasonal lookbook briefs that support retail launches',
    ],
  },
  Beauty: {
    intro:
      'Beauty audiences are the most sceptical on social. Ingredient literacy and honest negatives are what keeps a recommendation credible.',
    why: [
      'Routine and ingredient-led long-form reviews',
      'Before/after formats with enough context to be believable',
      'Creators who will disclose paid and gifted relationships',
    ],
  },
  Fitness: {
    intro:
      'Fitness creators convert when their audience believes the programme, not just the physique. Coaching background is the strongest signal.',
    why: [
      'High completion rates on short-form form checks',
      'Programme and supplement briefs with education built in',
      'Audiences that buy training products, not just follow along',
    ],
  },
  'Food & Drink': {
    intro:
      'Food content is a product demo: if the recipe needs an edit to work, the audience notices at the supermarket.',
    why: [
      'Recipe integrations where the product is genuinely used',
      'Supermarket and appliance briefs with clear price context',
      'Formats that survive repurposing on Reels and TikTok',
    ],
  },
  Travel: {
    intro:
      'Travel creators are judged on honesty about cost. Price context is the difference between a booking and a scroll.',
    why: [
      'Hotel and destination reviews with transparent pricing',
      'Affiliate and booking-link performance tracking',
      'City guide formats with evergreen search demand',
    ],
  },
  Gaming: {
    intro:
      'Gaming audiences smell a fake endorsement instantly. Stream-native integration beats a scripted ad read every time.',
    why: [
      'Live stream segments with genuine product use',
      'Launch-day coverage for peripherals and titles',
      'Discord and community follow-through after the stream',
    ],
  },
  Tech: {
    intro:
      'Tech buyers research for weeks. Comparison content and durability testing do more work than launch-day hype.',
    why: [
      'Comparison and long-term review formats',
      'Spec-led briefs where the creator can push back',
      'Content that keeps ranking in search for months',
    ],
  },
  'Home & Interiors': {
    intro:
      'Interiors content earns saves for the room and clicks for the product — if the styling looks achievable.',
    why: [
      'Room makeovers with product integration in situ',
      'Still and video asset licensing from a single shoot',
      'Pinterest formats with long-tail discovery',
    ],
  },
  Parenting: {
    intro:
      'Parenting recommendations are trusted like advice from a friend. Safety and practicality outrank aesthetics.',
    why: [
      'Real-world testing with genuine wear and tear',
      'Clear safety context in every claim',
      'Parent-to-parent tone that avoids performance',
    ],
  },
  Business: {
    intro:
      'Business creators reach decision-makers rather than consumers, which makes them useful for B2B pipeline rather than reach.',
    why: [
      'Founder-audience distribution on LinkedIn',
      'Explainer formats that survive as evergreen content',
      'Qualified lead capture instead of vanity impressions',
    ],
  },
  Luxury: {
    intro:
      'Luxury briefs are won on craft and rights. Editorial quality, exclusivity and usage terms matter more than follower count.',
    why: [
      'Editorial-grade stills and video from one production',
      'Usage and whitelisting rights negotiated up front',
      'Creators whose audience tolerates premium price points',
    ],
  },
  Sustainability: {
    intro:
      'Sustainability claims invite scrutiny. Credible creators refuse briefs they cannot substantiate, and that refusal is the value.',
    why: [
      'Repair and longevity content that proves durability',
      'Claims reviewed against substantiation before publishing',
      'Audiences that reward transparency over polish',
    ],
  },
};

export const platformContent: Record<string, { intro: string; formats: string[] }> = {
  Instagram: {
    intro:
      'Instagram remains the strongest platform for considered purchases: saves and shares compound long after the post goes live.',
    formats: ['Reels', 'Carousels', 'Stories', 'Collaborative posts', 'Broadcast channels'],
  },
  TikTok: {
    intro:
      'TikTok is a discovery engine. Content has to work with sound off and still hold attention for the first two seconds.',
    formats: ['In-feed video', 'Spark Ads', 'Live shopping', 'Search-led tutorials'],
  },
  YouTube: {
    intro:
      'YouTube content keeps working for months. Integration slots and dedicated reviews trade reach for intent.',
    formats: ['Dedicated review', '60-second integration', 'Shorts', 'Community post'],
  },
  LinkedIn: {
    intro:
      'LinkedIn reaches decision-makers. It suits B2B and employer-brand briefs far better than consumer reach plays.',
    formats: ['Talking-head video', 'Text + carousel', 'Newsletter placement', 'Event hosting'],
  },
  X: {
    intro:
      'X rewards opinion and timeliness. Best used for launch moments and creator commentary, not evergreen campaigns.',
    formats: ['Threaded posts', 'Quote posts', 'Live commentary', 'Spaces'],
  },
  Twitch: {
    intro:
      'Twitch is live and conversational. Product integration has to survive a two-hour stream without feeling like an ad break.',
    formats: ['Stream segment', 'Channel overlay', 'Raid partnership', 'Watch party'],
  },
  Pinterest: {
    intro:
      'Pinterest is a search platform. Pins keep driving traffic for years, which makes it a strong secondary channel.',
    formats: ['Idea Pins', 'Standard pins', 'Board takeovers', 'Seasonal collections'],
  },
};

export const rosterStats = {
  creators: site.platforms.length,
  niches: rosterNiches.length,
  platforms: rosterPlatforms.length,
};
