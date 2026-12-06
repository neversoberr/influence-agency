export type Block =
  | { type: 'p'; text: string }
  | { type: 'h2'; text: string }
  | { type: 'h3'; text: string }
  | { type: 'ul'; items: string[] }
  | { type: 'ol'; items: string[] }
  | { type: 'callout'; text: string }
  | { type: 'table'; head: string[]; rows: string[][] };

export type Article = {
  slug: string;
  title: string;
  description: string;
  category: string;
  readTime: string;
  updated: string;
  blocks: Block[];
};

export const articles: Article[] = [
  {
    slug: 'influencer-campaign-brief-template',
    title: 'The one-page influencer campaign brief',
    description:
      'The exact fields we require before matching creators: objective, audience, platforms, deliverables, budget and success metric.',
    category: 'Template',
    readTime: '6 min',
    updated: '2026-11-02',
    blocks: [
      {
        type: 'p',
        text: 'A brief that runs to twelve pages usually hides one important thing: nobody has decided what the campaign is for. The brief below fits on one page and is what we actually use to build a shortlist. If a field is blank, we ask — we do not guess, because guessing is how brands end up paying for reach they did not need.',
      },
      { type: 'h2', text: 'The six fields that matter' },
      {
        type: 'table',
        head: ['Field', 'What to write', 'Why it changes the shortlist'],
        rows: [
          ['Objective', 'One of: awareness, consideration, conversion, content supply', 'Awareness buys reach; conversion buys intent and tracking. They are rarely the same creators.'],
          ['Audience', 'Age band, gender split if relevant, market, and what they already buy', 'Niche match matters less than audience match. A fitness creator with a 90% male audience is wrong for a prenatal vitamin.'],
          ['Platforms', 'Named platforms and formats, not "social"', 'A TikTok-first brief and a YouTube-first brief have different costs, timelines and measurement.'],
          ['Deliverables', 'Count, format and where it publishes', 'Three stories and one reel is a different budget to one dedicated video.'],
          ['Budget', 'Total for creator fees, separate from production and media', 'Creators quote against budget. An unstated budget returns unusable shortlists.'],
          ['Success metric', 'One number you will judge the campaign on', 'Without it, every report is a story.'],
        ],
      },
      { type: 'h2', text: 'Copy-paste brief' },
      {
        type: 'callout',
        text: 'Objective: [awareness / consideration / conversion / content]\nAudience: [age, market, purchase behaviour]\nPlatforms: [platform + format]\nDeliverables: [count and type]\nBudget: £[x] for creator fees\nTiming: live by [date]\nMust-say: [claims, hashtags, disclaimers]\nMust-not: [competitors, categories, tones]\nSuccess metric: [one number]',
      },
      { type: 'h2', text: 'What to leave out' },
      {
        type: 'ul',
        items: [
          'A brand deck. Creators do not read it, and it does not change the shortlist.',
          'Scripted copy. Give the mandatory message and let the creator write the rest — scripted content underperforms on every platform we measure.',
          'More than two rounds of revisions in the brief. If you need three, the creative direction is not settled yet.',
          'A creator list you have already decided on unless you want us to contract and manage them — which is fine, just say so.',
        ],
      },
      { type: 'h2', text: 'The timing question' },
      {
        type: 'p',
        text: 'Most brands underestimate the gap between approval and publication. Realistically: two working days for a shortlist, three to five for contracting, two to three for content production, then a review round. That is roughly two weeks from a signed brief. If the campaign has a hard launch date, work backwards from the content go-live, not from the brief.',
      },
      {
        type: 'callout',
        text: 'Rule of thumb: if the brief arrives less than ten working days before the launch date, either the budget needs to flex for rush rates or the date needs to move.',
      },
    ],
  },
  {
    slug: 'creator-rate-cards-explained',
    title: 'Creator rate cards, explained',
    description:
      'What a follower tier is worth per post, how usage rights change the price, and how to spot an inflated quote.',
    category: 'Pricing',
    readTime: '8 min',
    updated: '2026-10-18',
    blocks: [
      {
        type: 'p',
        text: 'There is no single market rate for an influencer post, and anyone quoting one is selling something. What does exist is a structure: a base fee for the deliverable, plus priced add-ons for rights, exclusivity and urgency. Understand the structure and quotes become comparable.',
      },
      { type: 'h2', text: 'The base fee' },
      {
        type: 'p',
        text: 'Base fees track audience size, but not linearly. A creator with 50,000 engaged followers often charges a similar base to one with 150,000 with weaker engagement, because brands are buying attention rather than follower counts.',
      },
      {
        type: 'table',
        head: ['Tier', 'Followers', 'Typical base per post (UK, 2026)', 'What buyers actually get'],
        rows: [
          ['Nano', '1K–10K', '£100–£500', 'Highest engagement rates, strongest local trust, limited reach'],
          ['Micro', '10K–50K', '£300–£1,500', 'Best cost per engagement for most consumer categories'],
          ['Mid', '50K–250K', '£800–£4,000', 'Reliable production quality, predictable performance'],
          ['Macro', '250K–1M', '£3,000–£10,000', 'Reach plays, launch moments, diminishing engagement'],
          ['Mega', '1M+', '£10,000+', 'Brand campaigns and media value, rarely direct response'],
        ],
      },
      {
        type: 'callout',
        text: 'These are planning ranges, not quotes. Actual rates depend on niche, format, exclusivity, the creator\'s booking calendar and how badly they want the brand. A luxury fashion creator charges multiples of a general lifestyle creator at the same follower count.',
      },
      { type: 'h2', text: 'The add-ons that actually move the price' },
      {
        type: 'ol',
        items: [
          'Usage rights. Organic-only content is the cheapest. Paid amplification, brand-owned channels, and out-of-home use are priced separately and often cost more than the original post.',
          'Exclusivity. "Do not work with a competitor for 90 days" has a real opportunity cost. Expect 20–50% on top, more in narrow categories.',
          'Whitelisting. Running the creator\'s handle as an ad account is a licence, not a post. Price it as such.',
          'Rush delivery. Under five working days to publish is a premium, and a reasonable one.',
          'Production cost. Photography, travel and props are sometimes included, sometimes not. Ask.',
        ],
      },
      { type: 'h2', text: 'Spotting an inflated quote' },
      {
        type: 'ul',
        items: [
          'The quote is a round number with no breakdown. A professional creator can tell you what the base fee, rights and exclusivity are worth separately.',
          'Engagement rate is under 1% on a mid-tier account. You are being quoted for followers, not attention.',
          'Follower growth shows vertical spikes. Purchased audiences look like a step change, not a curve.',
          'The creator will not share a recent sample of performance. Every serious creator has one.',
          'The rate is identical across every platform. Format work is not the same work.',
        ],
      },
      { type: 'h2', text: 'What "fair" looks like' },
      {
        type: 'p',
        text: 'A fair rate is one where the creator is paid for the work and the rights you need, and where the brand pays for attention it can measure. In practice, the most reliable predictor of a good campaign is not the cheapest quote — it is the creator who pushes back on a brief that will not work for their audience. That creator is protecting your money as well as their reputation.',
      },
    ],
  },
  {
    slug: 'fake-follower-checklist',
    title: 'The fake follower checklist',
    description:
      'Nine signals we check before listing a creator — from engagement-to-follower ratios to comment quality.',
    category: 'Vetting',
    readTime: '5 min',
    updated: '2026-09-27',
    blocks: [
      {
        type: 'p',
        text: 'Inflated audiences are the most common reason a creator application is declined, and the easiest way for a brand to waste a budget. No single metric proves authenticity, but a pattern of signals does. These are the checks we run before a creator joins the roster.',
      },
      { type: 'h2', text: 'The nine checks' },
      {
        type: 'ol',
        items: [
          'Engagement rate against follower count. Under 1% on a mid-tier account is a flag; over 15% on a large account is also a flag.',
          'Comment quality. "🔥🔥" repeated by accounts with no posts is a purchased-engagement pattern. Real comments reference the content.',
          'Follower growth history. Organic growth is a curve. Purchased growth is a staircase.',
          'Follower-to-following ratio. Not decisive, but a 1:1 ratio on a large account usually means follow-for-follow.',
          'Audience geography. If the creator posts in the UK and 60% of the audience is in three unrelated countries, something is off.',
          'Engagement timing. A burst of likes eleven seconds after posting, then nothing for two hours, is not human.',
          'Story views versus followers. Views at 40% of followers on a mid-tier account are suspiciously high.',
          'Content consistency. Twelve posts in ninety days with wildly different quality is often a repost account.',
          'Brand history. Ask which brands have booked them and whether the content is still live.',
        ],
      },
      { type: 'h2', text: 'Signals that are not evidence' },
      {
        type: 'ul',
        items: [
          'Low engagement alone. Some genuinely large accounts have low engagement — it is a pricing issue, not proof of fraud.',
          'A private account. Privacy is not deception.',
          'Fewer followers than last year. People lose followers after a viral moment.',
          'No website. Many strong creators operate entirely inside one platform.',
        ],
      },
      {
        type: 'callout',
        text: 'Practical test: ask for a screenshot of insights for the last three posts. A creator with a real audience produces it in minutes. A creator with a purchased audience changes the subject.',
      },
    ],
  },
  {
    slug: 'measuring-influencer-roi',
    title: 'Measuring influencer ROI without kidding yourself',
    description: 'CPM, CPA, incrementality and the reporting fields that make finance teams pay attention.',
    category: 'Measurement',
    readTime: '9 min',
    updated: '2026-11-14',
    blocks: [
      {
        type: 'p',
        text: 'Most influencer reporting measures activity, not effect: impressions, likes, "reach" claimed by the platform, and a collage of screenshots. Finance teams do not reject influencer marketing because it does not work. They reject it because the reporting cannot distinguish working from not working.',
      },
      { type: 'h2', text: 'Pick the metric before the campaign' },
      {
        type: 'table',
        head: ['Objective', 'Primary metric', 'What to ignore'],
        rows: [
          ['Awareness', 'Cost per thousand reached (CPM) on tracked content', 'Likes, follower growth'],
          ['Consideration', 'Cost per engaged session on site, or saves per 1,000 impressions', 'Raw impressions'],
          ['Conversion', 'Cost per acquisition with a tracked code or link', 'Reach and "engagement rate"'],
          ['Content supply', 'Cost per usable asset, plus paid-media performance of that asset', 'Organic reach'],
        ],
      },
      { type: 'h2', text: 'The three things that break attribution' },
      {
        type: 'ol',
        items: [
          'No unique tracking. One UTM for the whole campaign tells you the campaign worked, not which creator did. Every creator gets their own link or code.',
          'Platform-reported reach. Instagram reach and Google Analytics users are different numbers measured differently. Do not add them together.',
          'No baseline. If you cannot say what the number would have been without the campaign, you cannot claim the campaign caused the lift.',
        ],
      },
      { type: 'h2', text: 'A reporting pack finance will accept' },
      {
        type: 'ul',
        items: [
          'Spend, split into creator fees and commission, per creator.',
          'Tracked sessions, conversions and revenue per creator.',
          'CPM and CPA against the previous campaign and against paid social benchmarks.',
          'Content that will be reused and where, since that changes the asset value.',
          'One paragraph on what you would do differently, written by the person who ran it.',
        ],
      },
      { type: 'h2', text: 'On incrementality' },
      {
        type: 'p',
        text: 'True incrementality testing — holdouts, geo splits, matched-market controls — needs volume most campaigns do not have. Be honest about that. A well-run creator campaign with per-creator tracking and a clear baseline is more credible than a pseudo-scientific uplift claim, and it is far more likely to be repeated.',
      },
      {
        type: 'callout',
        text: 'If the campaign is genuinely unmeasurable, say so up front and set a qualitative success criterion — for example, a content library the paid team will use for the next quarter. That is a defensible objective; "brand awareness" with no measure is not.',
      },
    ],
  },
  {
    slug: 'disclosure-rules-uk',
    title: 'UK influencer disclosure rules in practice',
    description: 'ASA and CMA expectations for #ad and #gifted content, and how our contracts enforce them.',
    category: 'Compliance',
    readTime: '7 min',
    updated: '2026-08-30',
    blocks: [
      {
        type: 'p',
        text: 'Disclosure failures are the fastest way to turn a good campaign into a legal problem, and they are almost always caused by process rather than intent. This is the operating summary we use; it is not legal advice, and you should take your own view for your category.',
      },
      { type: 'h2', text: 'When a post is an ad' },
      {
        type: 'ul',
        items: [
          'You paid the creator, in money or in product, and you control the content. That is an ad.',
          'You only sent free product, with no control over content. That is still advertising under UK rules — "gifted" is not an exemption.',
          'You gave a brief or approval rights. That is control, and it makes the content an ad even without payment.',
          'You are an employee posting about your employer. Different rules apply; check separately.',
        ],
      },
      { type: 'h2', text: 'What good disclosure looks like' },
      {
        type: 'ul',
        items: [
          'Use "Ad" or "#ad" — clearly, in the first two lines or on the image where it cannot be missed.',
          'Do not hide it in a block of hashtags. A wall of thirty tags is not prominent.',
          'Do not rely on platform-paid-partnership labels alone for video; state it in the content as well.',
          'Use "Gifted" only where no payment or control exists, and it still needs to be prominent.',
          'Do not use ambiguous tags like "#sp", "#collab" or "#partner" as the only disclosure.',
        ],
      },
      { type: 'h2', text: 'How our contracts handle it' },
      {
        type: 'ol',
        items: [
          'The contract states the disclosure wording, its placement and who is responsible for it.',
          'Content review includes a disclosure check before anything is published.',
          'Creators are told they will not be penalised for refusing a claim they cannot substantiate.',
          'Usage rights and paid amplification are agreed in writing before publication, with territory and duration.',
          'Every deliverable is archived with the live link and a timestamp, so there is a record if a complaint arrives.',
        ],
      },
      {
        type: 'callout',
        text: 'The most common failure we see is a "we will add #ad later" note in a brief that never reaches the creator. The disclosure instruction belongs in the contract and in the content calendar, not in a deck.',
      },
    ],
  },
  {
    slug: 'always-on-creator-programme',
    title: 'Building an always-on creator programme',
    description: 'How to move from one-off campaigns to a repeatable roster, cadence and budget model.',
    category: 'Strategy',
    readTime: '10 min',
    updated: '2026-12-01',
    blocks: [
      {
        type: 'p',
        text: 'One-off campaigns are expensive because every one re-pays the discovery, negotiation and onboarding costs. An always-on programme amortises those costs by keeping a small roster under contract and running a predictable cadence.',
      },
      { type: 'h2', text: 'The structure that works' },
      {
        type: 'ol',
        items: [
          'A core roster of 6–12 creators under light exclusivity, booked quarterly. These carry the brand message and produce consistent assets.',
          'A testing slot for 3–5 new creators each month. New creators are how you find next quarter\'s core roster.',
          'A fixed monthly cadence — for example four posts a week — instead of a burst every launch. Consistent presence beats spikes for most consumer categories.',
          'A content library: every campaign produces assets the paid team can reuse. This is often worth more than the organic reach.',
        ],
      },
      { type: 'h2', text: 'Budget model' },
      {
        type: 'table',
        head: ['Line', 'Share of monthly budget', 'Notes'],
        rows: [
          ['Core roster retainers', '50–60%', 'Predictable output, best rates negotiated quarterly'],
          ['Testing new creators', '15–20%', 'Higher cost per post, valuable for discovery'],
          ['Paid amplification of best content', '15–25%', 'Usually the highest-return line in the plan'],
          ['Production and travel', '5–10%', 'Only where the brief needs it'],
        ],
      },
      { type: 'h2', text: 'What changes operationally' },
      {
        type: 'ul',
        items: [
          'Contracts become master agreements with schedules, not one-off documents.',
          'Invoicing moves to monthly consolidation, which is why finance stops complaining.',
          'Reporting becomes a monthly comparison rather than a post-campaign story.',
          'Creator relationships become an asset: the best creators get booked before they are expensive.',
        ],
      },
      { type: 'h2', text: 'When always-on is wrong' },
      {
        type: 'p',
        text: 'Always-on does not suit every business. If you have one launch a year, or a product with a narrow seasonal window, campaign bursts are more efficient. The test is whether you can commit to a cadence for at least two quarters — if not, run campaigns, measure them properly, and revisit.',
      },
      {
        type: 'callout',
        text: 'Practical starting point: a six-creator core roster, one post each per month, one monthly testing slot, and 20% of budget reserved for amplifying the best-performing content. Review at 90 days.',
      },
    ],
  },
];

export function getArticle(slug: string) {
  return articles.find((a) => a.slug === slug);
}
