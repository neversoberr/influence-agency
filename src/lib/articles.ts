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
    slug: 'booking-request-template',
    title: 'The one-page booking request',
    description:
      'The exact fields we need before we can send availability: date, capacity, budget, sound, set length and curfew.',
    category: 'Template',
    readTime: '6 min',
    updated: '2026-11-02',
    blocks: [
      {
        type: 'p',
        text: 'Nine out of ten booking enquiries we get are missing the one thing that decides everything: budget. The second most common gap is the curfew, which quietly changes the fee because it changes what set the artist can actually play. The template below fits on one page and is the one we work from. If a field is blank we ask rather than guess, because guessing is how promoters end up with a hold they cannot honour.',
      },
      { type: 'h2', text: 'The six fields that matter' },
      {
        type: 'table',
        head: ['Field', 'What to write', 'Why it changes the shortlist'],
        rows: [
          [
            'Date + status',
            'Exact date, plus whether the venue is confirmed',
            'Unconfirmed dates still get a shortlist, but availability moves fastest on confirmed ones.',
          ],
          [
            'Capacity + sold-through',
            'Room capacity and how many tickets you sold at the last comparable night',
            'Draw is matched to actual sales, not capacity. A 900-cap room selling 300 is a 300 room.',
          ],
          [
            'Budget',
            'Total artist budget, including travel',
            'Fees, travel and rider are one number. A budget that excludes travel is not a budget.',
          ],
          [
            'Sound',
            'One primary genre plus two references, ideally with set links',
            'Genre words are wide. Two recorded sets narrow it in a way adjectives never do.',
          ],
          [
            'Set length + slot',
            'Opener, middle or closer, and how many hours',
            'A closer is a different booking from a peak-time set, often a different artist entirely.',
          ],
          [
            'Curfew + tech',
            'Hard curfew, sound restrictions, what is in the booth',
            'A 2am curfew with a noise limiter is a different brief from a 6am warehouse.',
          ],
        ],
      },
      { type: 'h2', text: 'What not to include' },
      {
        type: 'ul',
        items: [
          'A list of twelve artists you want — it reads as "find me anyone", and slows the reply.',
          'Follower screenshots. They are not a draw signal and we will check ticket history anyway.',
          '"Exposure" or "future bookings" as part of the fee. We do not ask artists to work for either.',
          'A budget marked TBC. Send the real range, even if it is low. Low and honest gets a better shortlist than high and vague.',
        ],
      },
      {
        type: 'callout',
        text: 'If you are not sure what your budget buys, send it anyway. We would rather tell you that £1,500 gets you one mid-tier artist than send a shortlist you cannot afford.',
      },
      { type: 'h2', text: 'Copy-paste template' },
      {
        type: 'p',
        text: 'Date / venue / capacity / last comparable attendance / total artist budget including travel / primary genre plus two set links / set length and slot / curfew and sound restrictions / who else is on the bill / anything the room needs to know. That is the whole email. It takes four minutes to write and it is the difference between a reply in two days and a reply in two weeks.',
      },
    ],
  },
  {
    slug: 'artist-fee-cards',
    title: 'Artist fee cards, explained',
    description:
      'What a set is worth per tier, how travel and rider change the number, and how to spot an inflated quote.',
    category: 'Fees',
    readTime: '8 min',
    updated: '2026-10-18',
    blocks: [
      {
        type: 'p',
        text: 'A fee is not a follower count with a multiplier applied. It is draw, plus travel, plus rider, plus timing, plus how many other people want that date. Anyone who quotes from a spreadsheet of follower counts is guessing, and you will feel it at the door.',
      },
      { type: 'h2', text: 'The four things a fee is made of' },
      {
        type: 'table',
        head: ['Component', 'Typically', 'Notes'],
        rows: [
          ['Artist fee', '70–85% of the total', 'Negotiated per date. Set length, slot and exclusivity all move it.'],
          ['Travel', '5–15%', 'Flights, trains, transfers, overnight. Often the most underestimated line.'],
          ['Rider / backline', '0–10%', 'Booth gear, monitors, hospitality. Some artists carry their own; most do not.'],
          ['Agent commission', '15–20%', 'Charged to the booker on top, not deducted from the artist.'],
        ],
      },
      { type: 'h3', text: 'Why the same artist costs different amounts' },
      {
        type: 'ul',
        items: [
          'Slot: a closing set at 5am costs more than an opener at 11pm, and rightly so.',
          'Exclusivity: a radius clause around your date limits the artist and is priced in.',
          'Timing: a Saturday in June is not a Thursday in February.',
          'Travel: a two-hour train is a different booking from a 6am flight and a hotel.',
          'Usage: if you want to film and use the set commercially, that is a separate licence.',
        ],
      },
      { type: 'h2', text: 'Spotting an inflated quote' },
      {
        type: 'ol',
        items: [
          'The quote is a round number with no breakdown. Ask for artist fee, travel and rider separately.',
          'The fee is justified by reach rather than draw. Reach is not attendance.',
          'There is a "booking fee" that appears from nowhere and is not disclosed as commission.',
          'The artist has no event history you can check. Resident Advisor profiles exist for a reason.',
          'Travel is quoted after you agree the fee. It should be in the first quote.',
        ],
      },
      {
        type: 'callout',
        text: 'A transparent quote is one you can read in thirty seconds: artist fee, travel, rider, commission, total. If you cannot find all five lines, ask for them in writing before you sign anything.',
      },
      { type: 'h2', text: 'What artists should do' },
      {
        type: 'p',
        text: 'Set a floor, not a fantasy. Work out what a date actually costs you — travel, gear, a night of your life — add what you need to earn, and treat that as the minimum. Then let the agent negotiate upward on the dates that can bear it. Artists who quote one flat number for every booking end up either underpriced in the big rooms or unbookable in the small ones.',
      },
    ],
  },
  {
    slug: 'fake-draw-checklist',
    title: 'The fake draw checklist',
    description:
      'Nine signals we check before listing an artist — from ticket history to playlist placement.',
    category: 'Vetting',
    readTime: '5 min',
    updated: '2026-09-27',
    blocks: [
      {
        type: 'p',
        text: 'Follower counts are the cheapest thing in this industry to buy. Draw is the most expensive thing to fake, because faking it means filling a room. That gap is where promoters lose money, so vetting on draw rather than reach is the single highest-value thing a booking desk can do.',
      },
      { type: 'h2', text: 'The nine checks' },
      {
        type: 'ol',
        items: [
          'Ticket history: platform sales for the last three comparable events, not screenshots of a sold-out room.',
          'Event listings: does the artist appear on venue and promoter listings for the dates they claim?',
          'Set archive: recorded sets with real play counts, uploaded over time rather than in one batch.',
          'Audience geography: followers concentrated in cities they actually play is a good sign; 80% from a market with no dates is not.',
          'Engagement shape: consistent comment threads with actual scene accounts beat spikes on single posts.',
          'Playlist placement: editorial playlists they can evidence, not just user playlists with 40 followers.',
          'Peer bookings: have other credible promoters booked them, and would they again? Ask directly.',
          'Rider history: an artist with a real tech spec has played rooms that required one.',
          'Contract behaviour: cancellations, no-shows and late riders are recorded by every booker in the scene. Ask.',
        ],
      },
      { type: 'h3', text: 'What honest growth looks like' },
      {
        type: 'p',
        text: 'Organic growth is lumpy. It spikes around a release, a filmed set or a strong booking, then flattens. It is concentrated in cities the artist plays and it comes with comments from people who were in the room. Bought growth is smooth, geographic noise with no scene context, and it does not convert to ticket sales — which is the only metric that matters to a promoter.',
      },
      {
        type: 'callout',
        text: 'If an artist declines to share ticket data for a date they claim sold out, treat that as an answer. Every legitimate booking desk has this data and will share it in aggregate.',
      },
      { type: 'h2', text: 'For artists applying to the roster' },
      {
        type: 'p',
        text: 'Bring real numbers, even modest ones. An artist with 4,000 followers and documented 250-cap sell-outs is more bookable than one with 60,000 followers and no evidence of a room. We would rather list five honest artists than fifty speculative ones, because a promoter who gets burned once does not come back.',
      },
    ],
  },
  {
    slug: 'measuring-underground-campaigns',
    title: 'Measuring underground campaigns',
    description:
      'Ticket links, CPM, redemption and incrementality — reporting that survives a finance review.',
    category: 'Measurement',
    readTime: '9 min',
    updated: '2026-11-14',
    blocks: [
      {
        type: 'p',
        text: 'Brand campaigns through underground artists are easy to run and hard to defend. The content looks great, everyone enjoys the aftermovie, and then someone in finance asks what it did. The reporting below is what we send, in this order, because it answers that question in the first line.',
      },
      { type: 'h2', text: 'Ranked by usefulness' },
      {
        type: 'table',
        head: ['Metric', 'What it tells you', 'How we get it'],
        rows: [
          ['Ticket sales on tracked links', 'Whether the booking shifted attendance', 'Unique links per artist and per channel'],
          ['Cost per ticket sold', 'Efficiency against the artist fee', 'Total campaign cost ÷ tracked tickets'],
          ['Redemption / code use', 'Whether an offer actually moved people', 'Single-use codes reported back by the venue'],
          ['Content performance', 'Which formats travelled', 'Platform analytics, pulled per asset'],
          ['Saves and shares', 'Intent signals that outlive the campaign', 'Platform analytics'],
          ['Reach and CPM', 'Cost of distribution, for benchmarking', 'Platform impressions ÷ spend'],
          ['Assisted conversions', 'Where the artist appeared in the path', 'Post-purchase survey or UTM chain'],
        ],
      },
      { type: 'h3', text: 'On incrementality' },
      {
        type: 'p',
        text: 'Most "lift" claims in this space are a before-and-after comparison with no control, which proves nothing. Honest incrementality needs either a holdout or a matched comparison — for example the same promotion in two comparable cities with one artist and one without. If a campaign cannot support that, say so in the report rather than implying causality.',
      },
      { type: 'h2', text: 'The three-line summary we put at the top' },
      {
        type: 'ol',
        items: [
          'What we spent, in total, including fees and production.',
          'What it produced, in tracked tickets or redemptions.',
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
          'One tracked link per artist per channel, agreed before content is shot.',
          'The venue briefed on codes and redemption reporting before tickets go live.',
          'A defined success metric written into the brief, not added to the report.',
          'A content review step so nothing goes out that misrepresents the artist or the brand.',
        ],
      },
    ],
  },
  {
    slug: 'rights-and-disclosure-uk',
    title: 'Rights and disclosure in practice',
    description:
      'Usage windows, exclusivity, sync and paid-partnership disclosure — the rules we contract for.',
    category: 'Rights',
    readTime: '7 min',
    updated: '2026-08-30',
    blocks: [
      {
        type: 'p',
        text: 'A good record becomes a legal problem when nobody wrote down who owns the footage. This is not a theoretical risk: filmed sets get used in brand content, remixes get uploaded without clearance, and an exclusivity clause nobody read kills a tour. Below is what we contract for, and why.',
      },
      { type: 'h2', text: 'The four rights that need writing down' },
      {
        type: 'table',
        head: ['Right', 'What it covers', 'What we put in the contract'],
        rows: [
          ['Usage', 'Where footage and audio can appear, and for how long', 'Named channels, territories, and a fixed licence period with an end date'],
          ['Exclusivity', 'What the artist cannot do nearby or at the same time', 'A radius and a date window, priced into the fee'],
          ['Sync', 'Pairing existing recordings with visual media', 'Separate licence, separate fee, per project rather than blanket'],
          ['Remix / edit', 'Whether the booker can alter the set or track', 'Usually no, unless explicitly licensed and credited'],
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
          'Artist-led content still needs brand sign-off on claims, not just on aesthetics.',
        ],
      },
      {
        type: 'callout',
        text: 'We will not book an artist into a campaign that requires undisclosed promotion. It puts the artist at risk, it puts the brand at risk, and it is not worth the fee.',
      },
      { type: 'h2', text: 'Territory and the EU' },
      {
        type: 'p',
        text: 'If a campaign runs across the UK and EU, the licence needs to say so. Territory language copied from a US template often grants worldwide rights by default, which is almost never what the artist intended and almost always underprices the work. Name the countries, name the period, and price it accordingly.',
      },
    ],
  },
  {
    slug: 'always-on-artist-programme',
    title: 'Building an always-on artist programme',
    description: 'How to move from one-off nights to a repeatable roster, cadence and budget model.',
    category: 'Strategy',
    readTime: '10 min',
    updated: '2026-12-01',
    blocks: [
      {
        type: 'p',
        text: 'One-off bookings are expensive because every one restarts the same conversation: who is available, what do they cost, who signs the contract. An always-on programme front-loads that work once. The difference in cost per night is not marginal — it is the difference between a series that survives its second year and one that does not.',
      },
      { type: 'h2', text: 'The three decisions' },
      {
        type: 'ol',
        items: [
          'Cadence: how many nights a year, on which nights, at what interval. Monthly is the minimum for momentum; quarterly is not a programme, it is four bookings.',
          'Roster shape: two or three anchors who recur, plus rotating guests. Anchors build the audience habit; guests create the reason to come back.',
          'Budget model: a fixed annual artist budget, split by night, with a contingency. Per-night negotiation every time is how budgets escape.',
        ],
      },
      { type: 'h3', text: 'A workable first year' },
      {
        type: 'table',
        head: ['Quarter', 'What to run', 'What to measure'],
        rows: [
          ['Q1', 'Two anchor artists, two guest slots, one filmed night', 'Attendance vs capacity, cost per ticket, first-time vs returning'],
          ['Q2', 'Same anchors, new guests, one genre experiment', 'Whether the experiment moved a new audience or split the room'],
          ['Q3', 'One collaboration night with another promoter', 'Cross-audience overlap and shared cost per ticket'],
          ['Q4', 'Anchor-heavy run, filmed, one brand campaign', 'Tracked campaign tickets and repeat attendance rate'],
        ],
      },
      { type: 'h2', text: 'What usually goes wrong' },
      {
        type: 'ul',
        items: [
          'Too many genres too fast. A room that cannot describe itself cannot build a habit.',
          'No anchor artist. Every night becomes a new audience acquisition problem.',
          'Budget spent on one big name instead of three good ones. The big name sells once; the three build the series.',
          'No data. If you do not record who came and what they paid, year two is year one again.',
          'Contracts on the night. Signed contracts before announcement, every time.',
        ],
      },
      {
        type: 'callout',
        text: 'A programme is a contract with your audience: same room, same night, same standard. The artists can change. The promise cannot.',
      },
      { type: 'h2', text: 'How GATEZERO runs it' },
      {
        type: 'p',
        text: 'Residency clients get a named booking manager, a rolling twelve-month calendar with holds, a consolidated monthly invoice and quarterly reviews against the metrics above. Artist contracts, riders and travel are handled under one master agreement, so the operational work drops from per-night to per-quarter.',
      },
    ],
  },
];

export function getArticle(slug: string) {
  return articles.find((a) => a.slug === slug);
}

export const articleCategories = Array.from(new Set(articles.map((a) => a.category)));
