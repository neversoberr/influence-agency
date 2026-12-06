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
    slug: 'campaign-brief-template',
    title: 'The one-page campaign brief',
    description:
      'The exact fields we need before a shortlist: objective, audience, platforms, deliverables, budget and success metric.',
    category: 'Template',
    readTime: '6 min',
    updated: '2026-11-02',
    blocks: [
      {
        type: 'p',
        text: 'A brief that runs to twelve pages usually hides one thing: nobody decided what the campaign is for. The brief below fits on one page and is what we actually use to build a shortlist. If a field is blank we ask rather than guess, because guessing is how brands end up paying for reach they did not need.',
      },
      { type: 'h2', text: 'The six fields that matter' },
      {
        type: 'table',
        head: ['Field', 'What to write', 'Why it changes the shortlist'],
        rows: [
          [
            'Objective',
            'One of: awareness, consideration, conversion, content supply',
            'Awareness buys reach; conversion buys intent and tracking. They are rarely the same creators.',
          ],
          [
            'Audience',
            'Age band, gender split if relevant, market, and what they already buy',
            'Niche match matters less than audience match. A fitness creator with a 90% male audience is wrong for a prenatal vitamin.',
          ],
          [
            'Platforms',
            'Where the content lives, and where the paid media will run',
            'Creator, platform and format have to agree. A TikTok creator filmed for Instagram Reels still reads as TikTok.',
          ],
          [
            'Deliverables',
            'Exact formats and counts: 2 reels, 1 carousel, 3 story frames',
            'A price per post is meaningless without a count. Vague deliverables produce vague quotes.',
          ],
          [
            'Budget',
            'Total campaign budget including usage and paid amplification',
            'Creator fees, usage and whitelisting are three separate costs. A budget that omits two is not a budget.',
          ],
          [
            'Success metric',
            'One number that decides whether the campaign worked',
            'Pick it before the shortlist. Retro-fitting a metric to the results is how reporting loses credibility.',
          ],
        ],
      },
      { type: 'h2', text: 'What not to include' },
      {
        type: 'ul',
        items: [
          'A list of forty creators you want — it reads as "find me anyone", and slows the reply.',
          'Follower screenshots. They are not an audience signal and we will check engagement quality anyway.',
          '"Exposure" or "future campaigns" as part of the fee. We do not ask creators to work for either.',
          'A budget marked TBC. Send the real range, even if it is low. Low and honest gets a better shortlist than high and vague.',
        ],
      },
      {
        type: 'callout',
        text: 'If you are not sure what your budget buys, send it anyway. We would rather tell you that £2,000 gets three mid-tier creators than send a shortlist you cannot afford.',
      },
      { type: 'h2', text: 'Copy-paste template' },
      {
        type: 'p',
        text: 'Objective / audience / markets / platforms / deliverables with counts / total budget including usage and amplification / success metric / hard launch date / anything the content must or must not say. That is the whole brief. It takes four minutes to write and it is the difference between a shortlist in two days and a week of emails.',
      },
    ],
  },
  {
    slug: 'creator-rate-cards',
    title: 'Creator rate cards, explained',
    description:
      'What a deliverable is worth per tier, how usage and exclusivity change the number, and how to spot an inflated quote.',
    category: 'Rates',
    readTime: '8 min',
    updated: '2026-10-18',
    blocks: [
      {
        type: 'p',
        text: 'A rate is not a follower count with a multiplier applied. It is audience, format, usage, exclusivity and how much of the creator\'s month you are taking. Anyone quoting from a spreadsheet of follower counts is guessing, and the invoice will show it.',
      },
      { type: 'h2', text: 'The four things a rate is made of' },
      {
        type: 'table',
        head: ['Component', 'Typically', 'Notes'],
        rows: [
          ['Creator fee', '60–75% of the total', 'Per deliverable. Format, count and exclusivity move it.'],
          ['Usage rights', '10–25%', 'Organic only, paid media, or perpetual. Each is a different price.'],
          ['Whitelisting / paid amplification', '10–20%', 'Running ads from the creator handle. Priced separately, always.'],
          ['Agency commission', '15–20%', 'Charged to the brand on top, not deducted from the creator.'],
        ],
      },
      { type: 'h3', text: 'Why the same creator costs different amounts' },
      {
        type: 'ul',
        items: [
          'Format: a short-form video costs more than a static, and a three-part series costs more than either.',
          'Usage: organic-only is cheap. Paid media for 12 months in three territories is not.',
          'Exclusivity: a category lockout limits what the creator can take, and is priced in.',
          'Timing: a two-week turnaround is a different booking from a six-week one.',
          'Whitelisting: ads from the creator handle require authorisation, admin and a fee.',
        ],
      },
      { type: 'h2', text: 'Spotting an inflated quote' },
      {
        type: 'ol',
        items: [
          'The quote is a round number with no breakdown. Ask for fee, usage and amplification separately.',
          'The rate is justified by reach rather than engagement. Reach is not attention.',
          'There is a "management fee" that appears from nowhere and is not disclosed as commission.',
          'The creator has no evidence of past performance. Ask for one campaign report, anonymised if needed.',
          'Usage is quoted after you agree the fee. It should be in the first quote.',
        ],
      },
      {
        type: 'callout',
        text: 'A transparent quote is one you can read in thirty seconds: creator fee, usage, amplification, commission, total. If you cannot find all five lines, ask for them in writing before you sign anything.',
      },
      { type: 'h2', text: 'What creators should do' },
      {
        type: 'p',
        text: 'Set a floor, not a fantasy. Work out what a deliverable actually costs you — shoot days, editing, the free product you never got, the week you cannot post for a competitor — then treat that as the minimum. Creators who quote one flat number for every brief end up either underpriced on usage or unbookable on smaller budgets.',
      },
    ],
  },
  {
    slug: 'fake-audience-checklist',
    title: 'The fake audience checklist',
    description: 'Nine signals we check before listing a creator — from growth patterns to comment quality.',
    category: 'Vetting',
    readTime: '5 min',
    updated: '2026-09-27',
    blocks: [
      {
        type: 'p',
        text: 'Follower counts are the cheapest thing in this industry to buy. Attention is the most expensive thing to fake, because faking it means selling something. That gap is where brands lose money, so vetting on attention rather than reach is the single highest-value thing an agency can do.',
      },
      { type: 'h2', text: 'The nine checks' },
      {
        type: 'ol',
        items: [
          'Growth pattern: steady or spiky around real events, not a smooth vertical line.',
          'Engagement rate vs audience size: 12% on 300K followers is a red flag, not a triumph.',
          'Comment quality: real questions and scene-specific references beat generic emoji.',
          'Audience geography: concentrated where the creator actually has reach and relevance.',
          'Content history: a coherent body of work, not thirty identical posts uploaded last month.',
          'Brand history: past partnerships that produced content you can find and judge.',
          'Platform specifics: plays-to-followers ratio, saves, shares and watch time, not just likes.',
          'Link and code performance: any tracked campaign data from previous work.',
          'Reliability: delivery history from other agencies or brands. Ask directly.',
        ],
      },
      { type: 'h3', text: 'What honest growth looks like' },
      {
        type: 'p',
        text: 'Organic growth is lumpy. It spikes around a strong post, a collab or a launch, then flattens. It is concentrated in the markets the creator actually speaks to and it comes with comments from people who already follow them. Bought growth is smooth, geographically meaningless, and it does not convert to clicks, codes or sales — which is the only thing the brand is buying.',
      },
      {
        type: 'callout',
        text: 'If a creator declines to share any performance data for a campaign they claim performed well, treat that as an answer. Every legitimate agency has this data and will share it in aggregate.',
      },
      { type: 'h2', text: 'For creators applying to the roster' },
      {
        type: 'p',
        text: 'Bring real numbers, even modest ones. A creator with 8,000 engaged followers and documented sell-through is more bookable than one with 200,000 followers and no evidence of a single conversion. We would rather list five honest creators than fifty speculative ones, because a brand that gets burned once does not come back.',
      },
    ],
  },
  {
    slug: 'measuring-creator-roi',
    title: 'Measuring creator ROI',
    description:
      'Tracking links, promo codes, CPM, CPA and incrementality: reporting that survives a finance review.',
    category: 'Measurement',
    readTime: '9 min',
    updated: '2026-11-14',
    blocks: [
      {
        type: 'p',
        text: 'Creator campaigns are easy to run and hard to defend. The content looks great, everyone enjoys the launch, and then someone in finance asks what it did. The reporting below is what we send, in this order, because it answers that question in the first line.',
      },
      { type: 'h2', text: 'Ranked by usefulness' },
      {
        type: 'table',
        head: ['Metric', 'What it tells you', 'How we get it'],
        rows: [
          ['Tracked conversions', 'Whether the campaign sold anything', 'Unique links and codes per creator and channel'],
          ['Cost per acquisition', 'Efficiency against creator fees plus media', 'Total campaign cost ÷ tracked conversions'],
          ['Code redemption', 'Whether an offer actually moved people', 'Single-use codes reported back by the store'],
          ['Content performance', 'Which formats and hooks travelled', 'Platform analytics, pulled per asset'],
          ['Saves and shares', 'Intent signals that outlive the campaign', 'Platform analytics'],
          ['Reach and CPM', 'Cost of distribution, for benchmarking', 'Platform impressions ÷ spend'],
          ['Assisted conversions', 'Where the creator appeared in the path', 'Post-purchase survey or UTM chain'],
        ],
      },
      { type: 'h3', text: 'On incrementality' },
      {
        type: 'p',
        text: 'Most "lift" claims in this space are a before-and-after comparison with no control, which proves nothing. Honest incrementality needs either a holdout or a matched comparison — for example the same creative in two comparable audiences with one creator and one without. If a campaign cannot support that, say so in the report rather than implying causality.',
      },
      { type: 'h2', text: 'The three-line summary we put at the top' },
      {
        type: 'ol',
        items: [
          'What we spent, in total, including fees, usage and media.',
          'What it produced, in tracked conversions or redemptions.',
          'What we would change, in one sentence.',
        ],
      },
      {
        type: 'callout',
        text: 'If the numbers are bad, the report still goes out. A bad result with a clear explanation buys the next campaign; a good-looking number that falls apart under scrutiny ends the relationship.',
      },
      { type: 'h2', text: 'What to fix before launch' },
      {
        type: 'ul',
        items: [
          'One tracked link and one code per creator per channel, agreed before content is shot.',
          'The store or venue briefed on code redemption reporting before the campaign goes live.',
          'A defined success metric written into the brief, not added to the report.',
          'A content review step so nothing goes out that misrepresents the creator or the brand.',
        ],
      },
    ],
  },
  {
    slug: 'disclosure-in-practice',
    title: 'Disclosure in practice',
    description:
      'Usage windows, whitelisting, exclusivity and paid-partnership disclosure — the rules we contract for.',
    category: 'Compliance',
    readTime: '7 min',
    updated: '2026-08-30',
    blocks: [
      {
        type: 'p',
        text: 'A good campaign becomes a legal problem when nobody wrote down who owns the footage. This is not theoretical: content gets reused in paid media nobody licensed, exclusivity clauses nobody read kill the next deal, and a disclosure buried in a hashtag block gets flagged. Below is what we contract for, and why.',
      },
      { type: 'h2', text: 'The four rights that need writing down' },
      {
        type: 'table',
        head: ['Right', 'What it covers', 'What we put in the contract'],
        rows: [
          ['Usage', 'Where content can appear, and for how long', 'Named channels, territories and a fixed licence period with an end date'],
          ['Whitelisting', 'Running paid media from the creator handle', 'Named platforms, a spend window and a separate fee'],
          ['Exclusivity', 'What the creator cannot promote nearby or meanwhile', 'A named competitor list, a date window, priced into the fee'],
          ['Edit / derivative', 'Whether the brand can re-cut or re-version content', 'Agreed edits only, with creator approval on material changes'],
        ],
      },
      { type: 'h3', text: 'On disclosure' },
      {
        type: 'p',
        text: 'Paid partnerships must be clearly identifiable. In practice that means a visible label on the content — "ad", "paid partnership", or the platform\'s own disclosure tool — not a hashtag buried in a caption or a mention in a pinned comment. The test is whether a reasonable person would know it was paid without hunting for it.',
      },
      {
        type: 'ul',
        items: [
          'Disclosure must appear before or with the content, not after.',
          'Platform tools count, but only when they render visibly.',
          'Gifts and free product are commercial relationships when there is an expectation of content.',
          'Creator-led content still needs brand sign-off on claims, not just on aesthetics.',
        ],
      },
      {
        type: 'callout',
        text: 'We will not run a campaign that requires undisclosed promotion. It puts the creator at risk, it puts the brand at risk, and it is not worth the fee.',
      },
      { type: 'h2', text: 'Territory and the EU' },
      {
        type: 'p',
        text: 'If a campaign runs across the UK and EU, the licence needs to say so. Territory language copied from a US template often grants worldwide rights by default, which is almost never what the creator intended and almost always underprices the work. Name the countries, name the period, and price it accordingly.',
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
        text: 'One-off campaigns are expensive because every one restarts the same conversation: who is available, what do they cost, who signs the contract. An always-on programme front-loads that work once. The difference in cost per asset is not marginal — it is the difference between a programme that survives its second year and one that does not.',
      },
      { type: 'h2', text: 'The three decisions' },
      {
        type: 'ol',
        items: [
          'Cadence: how many assets a month, in which formats, at what interval. Monthly is the minimum for momentum; quarterly is not a programme, it is four campaigns.',
          'Roster shape: two or three anchor creators who recur, plus rotating guests. Anchors build recognition; guests create the reason to watch again.',
          'Budget model: a fixed annual creator budget, split by month, with a contingency for usage rights and amplification. Per-campaign negotiation every time is how budgets escape.',
        ],
      },
      { type: 'h3', text: 'A workable first year' },
      {
        type: 'table',
        head: ['Quarter', 'What to run', 'What to measure'],
        rows: [
          ['Q1', 'Two anchors, two guest slots, one UGC batch for paid', 'Cost per asset, completion rate, first tracked conversions'],
          ['Q2', 'Same anchors, new guests, one niche experiment', 'Whether the experiment found a new audience or diluted the message'],
          ['Q3', 'One collaboration with an adjacent brand or creator', 'Cross-audience overlap and blended cost per acquisition'],
          ['Q4', 'Anchor-heavy run plus a always-on UGC library', 'Repeat conversion rate and creative refresh rate'],
        ],
      },
      { type: 'h2', text: 'What usually goes wrong' },
      {
        type: 'ul',
        items: [
          'Too many niches too fast. An account that cannot describe its audience cannot build a habit.',
          'No anchor creator. Every campaign becomes a new audience acquisition problem.',
          'Budget spent on one big name instead of three good ones. The big name sells once; the three build the programme.',
          'No data. If you do not record which asset converted, year two is year one again.',
          'Contracts after content. Signed usage terms before the post goes live, every time.',
        ],
      },
      {
        type: 'callout',
        text: 'A programme is a contract with your audience: same standard, same cadence, same tone. The creators can change. The promise cannot.',
      },
      { type: 'h2', text: 'How GATEZERO runs it' },
      {
        type: 'p',
        text: 'Programme clients get a named campaign manager, a rolling twelve-month content calendar with holds, a consolidated monthly invoice and quarterly reviews against the metrics above. Creator contracts, usage rights and amplification are handled under one master agreement, so the operational work drops from per-campaign to per-quarter.',
      },
    ],
  },
];

export function getArticle(slug: string) {
  return articles.find((a) => a.slug === slug);
}

export const articleCategories = Array.from(new Set(articles.map((a) => a.category)));
