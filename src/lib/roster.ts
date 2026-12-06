/**
 * Demo creator roster for GATEZERO. All creators are fictional; names, audiences
 * and rates are illustrative records for demonstration, not real people or claims.
 */
export type DemoCreator = {
  id: string;
  name: string;
  headline: string;
  bio: string;
  niche: string;
  city: string;
  platforms: { platform: string; handle: string; followers: number; engagement: number }[];
  followers: number;
  engagement: number;
  rateMin: number;
  rateMax: number;
  availability: boolean;
  highlights: string[];
  code: string;
};

const raw: Omit<DemoCreator, 'followers' | 'engagement' | 'code'>[] = [
  {
    id: 'mara-okafor',
    name: 'MARA OKAFOR',
    headline: 'Skin science without the snake oil',
    bio: 'Mara breaks down ingredient lists for an audience that actually buys. High save rate, low churn, and a comment section full of people asking which product to start with.',
    niche: 'Beauty',
    city: 'London, UK',
    platforms: [
      { platform: 'Instagram', handle: '@maraokafor', followers: 96000, engagement: 4.8 },
      { platform: 'TikTok', handle: '@maraokafor', followers: 142000, engagement: 6.1 },
    ],
    rateMin: 1400,
    rateMax: 3200,
    availability: true,
    highlights: ['Ingredient explainers', 'Before/after series', 'Strong save rate'],
  },
  {
    id: 'theo-vance',
    name: 'THEO VANCE',
    headline: 'Menswear that survives a real week',
    bio: 'Theo styles outfits from high-street pieces and tells you what actually lasted. Audience skews 24–34, mostly male, mostly buying.',
    niche: 'Fashion',
    city: 'Manchester, UK',
    platforms: [
      { platform: 'Instagram', handle: '@theovance', followers: 74000, engagement: 3.9 },
      { platform: 'TikTok', handle: '@theovance', followers: 118000, engagement: 5.4 },
    ],
    rateMin: 1200,
    rateMax: 2800,
    availability: true,
    highlights: ['Outfit breakdowns', 'High-street haul', 'Strong male 24–34'],
  },
  {
    id: 'priya-raman',
    name: 'PRIYA RAMAN',
    headline: 'Strength training for people who hate gyms',
    bio: 'Priya coaches beginners through their first six months of lifting. Audience is 70% female, 25–40, and converts on anything with a beginner-friendly claim.',
    niche: 'Fitness',
    city: 'Birmingham, UK',
    platforms: [
      { platform: 'Instagram', handle: '@priyaraman', followers: 88000, engagement: 5.2 },
      { platform: 'YouTube', handle: '@priyaraman', followers: 64000, engagement: 3.6 },
    ],
    rateMin: 1500,
    rateMax: 3400,
    availability: true,
    highlights: ['Beginner programmes', 'Long-form tutorials', 'Strong female 25–40'],
  },
  {
    id: 'kofi-mensah',
    name: 'KOFI MENSAH',
    headline: 'Cooking one good thing, properly',
    bio: 'Kofi makes weeknight food look achievable. Recipe-led content with a high completion rate, which is why food brands keep coming back.',
    niche: 'Food & Drink',
    city: 'Bristol, UK',
    platforms: [
      { platform: 'TikTok', handle: '@kofimensah', followers: 210000, engagement: 7.2 },
      { platform: 'Instagram', handle: '@kofimensah', followers: 61000, engagement: 4.1 },
    ],
    rateMin: 1100,
    rateMax: 2600,
    availability: true,
    highlights: ['Recipe reels', 'High completion rate', 'Broad household audience'],
  },
  {
    id: 'lena-voss',
    name: 'LENA VOSS',
    headline: 'Games criticism that respects your time',
    bio: 'Lena reviews indie titles for an audience that buys on release day. Technical setup content performs particularly well for hardware brands.',
    niche: 'Gaming',
    city: 'Berlin, DE',
    platforms: [
      { platform: 'YouTube', handle: '@lenavoss', followers: 128000, engagement: 4.4 },
      { platform: 'Twitch', handle: '@lenavoss', followers: 42000, engagement: 6.8 },
    ],
    rateMin: 1600,
    rateMax: 3800,
    availability: false,
    highlights: ['Indie reviews', 'Hardware teardowns', 'Live integration'],
  },
  {
    id: 'sam-hollis',
    name: 'SAM HOLLIS',
    headline: 'Explaining the tech you already own',
    bio: 'Sam makes practical tech content for non-specialists. Best conversion on setups, accessories and anything under £150.',
    niche: 'Tech',
    city: 'Dublin, IE',
    platforms: [
      { platform: 'YouTube', handle: '@samhollis', followers: 154000, engagement: 3.8 },
      { platform: 'Instagram', handle: '@samhollis', followers: 47000, engagement: 3.2 },
    ],
    rateMin: 1800,
    rateMax: 4200,
    availability: true,
    highlights: ['Setup builds', 'Comparison videos', 'Sub-£150 products'],
  },
  {
    id: 'noor-haddad',
    name: 'NOOR HADDAD',
    headline: 'Cheap flights, honest hotels',
    bio: 'Noor travels on a budget and says when a hotel is not worth it. High trust, which makes her the wrong choice for a weak product.',
    niche: 'Travel',
    city: 'Lisbon, PT',
    platforms: [
      { platform: 'Instagram', handle: '@noorhaddad', followers: 103000, engagement: 4.6 },
      { platform: 'TikTok', handle: '@noorhaddad', followers: 87000, engagement: 5.9 },
    ],
    rateMin: 1300,
    rateMax: 3000,
    availability: true,
    highlights: ['Destination guides', 'Hotel reviews', 'High bookmark rate'],
  },
  {
    id: 'bea-lindqvist',
    name: 'BEA LINDQVIST',
    headline: 'Small spaces, properly designed',
    bio: 'Bea renovates flats under 60m². Audience is renovating right now, which means they are buying furniture this month.',
    niche: 'Home & Interiors',
    city: 'Copenhagen, DK',
    platforms: [
      { platform: 'Instagram', handle: '@bealindqvist', followers: 79000, engagement: 4.3 },
      { platform: 'Pinterest', handle: '@bealindqvist', followers: 112000, engagement: 2.8 },
    ],
    rateMin: 1200,
    rateMax: 2900,
    availability: true,
    highlights: ['Small-space renov', 'Pinterest reach', 'In-market audience'],
  },
  {
    id: 'jules-tam',
    name: 'JULES TAM',
    headline: 'Parenting without the perfection theatre',
    bio: 'Jules writes about the unglamorous parts of raising two kids. Parents trust the recommendations because nothing is over-promised.',
    niche: 'Parenting',
    city: 'Glasgow, UK',
    platforms: [
      { platform: 'Instagram', handle: '@julestam', followers: 67000, engagement: 5.6 },
      { platform: 'TikTok', handle: '@julestam', followers: 94000, engagement: 6.3 },
    ],
    rateMin: 900,
    rateMax: 2200,
    availability: true,
    highlights: ['Honest reviews', 'Parent 28–40', 'High comment depth'],
  },
  {
    id: 'ines-costa',
    name: 'INES COSTA',
    headline: 'Money for people who were never taught it',
    bio: 'Ines explains pensions, ISAs and budgeting in plain language. Finance brands get unusually high click-through.',
    niche: 'Finance',
    city: 'Madrid, ES',
    platforms: [
      { platform: 'YouTube', handle: '@inescosta', followers: 73000, engagement: 4.9 },
      { platform: 'LinkedIn', handle: 'inescosta', followers: 38000, engagement: 3.1 },
    ],
    rateMin: 1500,
    rateMax: 3600,
    availability: false,
    highlights: ['Explainers', 'High CTR', 'Regulated-claim aware'],
  },
  {
    id: 'dee-adeyemi',
    name: 'DEE ADEYEMI',
    headline: 'New music, played properly',
    bio: 'Dee runs a weekly new-music show. Audio-first content that works for headphones, speakers and streaming brands.',
    niche: 'Music',
    city: 'Lagos, NG',
    platforms: [
      { platform: 'YouTube', handle: '@deeadeyemi', followers: 88000, engagement: 5.1 },
      { platform: 'TikTok', handle: '@deeadeyemi', followers: 121000, engagement: 6.6 },
    ],
    rateMin: 1000,
    rateMax: 2400,
    availability: true,
    highlights: ['Audio-first', 'Weekly format', 'Music discovery audience'],
  },
  {
    id: 'rosa-berg',
    name: 'ROSA BERG',
    headline: 'Secondhand first, always',
    bio: 'Rosa covers repair, resale and buying less. Audience is genuinely invested in sustainability, so greenwashing gets called out in the comments.',
    niche: 'Sustainability',
    city: 'Amsterdam, NL',
    platforms: [
      { platform: 'Instagram', handle: '@rosaberg', followers: 58000, engagement: 4.7 },
      { platform: 'Pinterest', handle: '@rosaberg', followers: 84000, engagement: 3.0 },
    ],
    rateMin: 850,
    rateMax: 2100,
    availability: true,
    highlights: ['Repair guides', 'Resale content', 'Low-tolerance for greenwash'],
  },
];

export const demoCreators: DemoCreator[] = raw.map((creator, index) => {
  const followers = creator.platforms.reduce((sum, p) => sum + p.followers, 0);
  const engagement =
    creator.platforms.reduce((sum, p) => sum + p.engagement * p.followers, 0) / Math.max(followers, 1);
  return {
    ...creator,
    followers,
    engagement: Math.round(engagement * 10) / 10,
    code: `GZ_${String(index + 1).padStart(3, '0')}`,
  };
});

export const rosterNiches = Array.from(new Set(demoCreators.map((c) => c.niche))).sort();
export const rosterPlatforms = Array.from(
  new Set(demoCreators.flatMap((c) => c.platforms.map((p) => p.platform)))
).sort();

export function getDemoCreator(id: string) {
  return demoCreators.find((c) => c.id === id);
}

export const nicheContent: Record<string, { intro: string; why: string[] }> = {
  Beauty: {
    intro:
      'Beauty is the most saturated niche on the roster and the one where audience trust does the selling. Ingredient literacy and honest before/after content outperform polished campaign posts.',
    why: [
      'Creators who explain ingredients rather than repeating the press release',
      'Audiences that save and shop from the same post',
      'Repeat purchase potential, not one-off novelty',
    ],
  },
  Fashion: {
    intro:
      'Fashion converts on fit and styling, not on the label. Creators who show the same piece worn three ways outperform campaign-first content.',
    why: [
      'Outfit-led formats with high save rates',
      'Clear audience demographics you can plan around',
      'Seasonal hooks that align with retail calendars',
    ],
  },
  Fitness: {
    intro:
      'Fitness creators sell programmes and equipment, and their audience expects proof. Beginner-friendly content converts best because it meets people where they are.',
    why: [
      'Programme-led content with measurable trial',
      'High trust on equipment and supplement claims',
      'Audiences that buy on a predictable cycle',
    ],
  },
  'Food & Drink': {
    intro:
      'Food content is judged on whether it looks achievable. Recipe formats with high completion rates drive stronger recall than static product shots.',
    why: [
      'Step-by-step formats that hold attention',
      'Broad household audience reach',
      'Strong performance for repeat-purchase products',
    ],
  },
  Gaming: {
    intro:
      'Gaming audiences are technical and sceptical. Creators who talk about performance honestly, including the drawbacks, land better than pure hype.',
    why: [
      'Hardware and accessory conversion',
      'Live integration on Twitch and YouTube',
      'Audiences that act on release-day recommendations',
    ],
  },
  Tech: {
    intro:
      'Tech is the niche where disclosure of limitations buys credibility. Comparison content converts; unboxing alone rarely does.',
    why: [
      'Comparison and setup formats',
      'Clear price bands you can brief against',
      'Audiences that research before they buy',
    ],
  },
  Travel: {
    intro:
      'Travel creators sell decisions, not dreams. A creator who tells you which hotel to skip will out-convert one who tells you every hotel is wonderful.',
    why: [
      'Destination and hotel decision content',
      'High bookmark and save rates',
      'Long consideration windows you can plan around',
    ],
  },
  'Home & Interiors': {
    intro:
      'Home audiences are usually mid-renovation, which means they are in-market right now. Room-by-room formats work better than mood boards.',
    why: [
      'In-market audiences with immediate intent',
      'Strong Pinterest distribution',
      'Room-level product integration',
    ],
  },
  Parenting: {
    intro:
      'Parents are the most sceptical audience on the roster. Under-promising and over-delivering is the only strategy that survives a second campaign.',
    why: [
      'High comment depth and trust',
      'Repeat purchase categories',
      'Brand-safe, long-form review formats',
    ],
  },
  Finance: {
    intro:
      'Finance content must be accurate before it is persuasive. Creators who can explain a product plainly, and flag the risks, outperform a hard sell every time.',
    why: [
      'Regulated-claim aware creators',
      'High click-through on explainer formats',
      'Audiences with long consideration windows',
    ],
  },
  Music: {
    intro:
      'Music creators sell through sound. Audio-first formats work for headphones, speakers and streaming, and the audience is quick to try something new.',
    why: [
      'Audio-led creative for hardware brands',
      'Weekly formats with repeat audiences',
      'Discovery-minded, early-adopting viewers',
    ],
  },
  Sustainability: {
    intro:
      'Sustainability audiences audit claims. Creators in this niche will refuse a brief that cannot be substantiated, which is exactly why they convert.',
    why: [
      'Credible claims, checked before briefing',
      'Repair and longevity angles',
      'Low tolerance for greenwashing, high trust when earned',
    ],
  },
};

export const platformContent: Record<string, { intro: string; formats: string[] }> = {
  Instagram: {
    intro:
      'Instagram is the storefront: carousels for detail, reels for reach and stories for the link. Best for beauty, fashion and home.',
    formats: ['Carousel breakdown', 'Reel', 'Story with link sticker', 'Collab post'],
  },
  TikTok: {
    intro:
      'TikTok is discovery and it has to work with sound off. Hook in the first second, proof by the fifth, call to action by the end.',
    formats: ['Hook-led short', 'Tutorial', 'Before/after', 'Spark Ad-ready cut'],
  },
  YouTube: {
    intro:
      'YouTube carries the long-form proof: reviews, comparisons and integrations that keep converting months after publication.',
    formats: ['Dedicated review', 'Integration', 'Shorts', 'Live'],
  },
  Twitch: {
    intro:
      'Twitch is real-time trust. Live integration has to be genuine to survive the chat, which is exactly why it works.',
    formats: ['Live integration', 'Stream overlay', 'Sponsored segment'],
  },
  Pinterest: {
    intro:
      'Pinterest is a search engine with a long tail. Pins keep sending traffic for months, which suits home, travel and sustainability.',
    formats: ['Idea pin', 'Product pin', 'Board takeover'],
  },
  LinkedIn: {
    intro:
      'LinkedIn works for B2B and finance, where the decision maker is the reader. Founder-led and expert-led content outperforms ads.',
    formats: ['Text post', 'Carousel document', 'Short video'],
  },
  X: {
    intro:
      'X is for commentary and speed. Best used for launches and real-time reactions rather than evergreen campaigns.',
    formats: ['Thread', 'Launch post', 'Quote reaction'],
  },
};

export const rosterStats = {
  creators: demoCreators.length,
  niches: rosterNiches.length,
  platforms: rosterPlatforms.length,
};
