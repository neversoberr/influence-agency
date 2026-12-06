import { DEFAULT_BRIEF } from './search';
import type { CampaignBrief } from './types';

/**
 * Natural-language brief parser.
 *
 * Deterministic on purpose: a regex/taxonomy pass a user can read and correct,
 * rather than a model call whose reasoning is invisible. Every extraction is
 * returned with the phrase it came from so the UI can show "we read this as…"
 * before a search runs. Anything not found stays at the documented default and
 * is flagged as assumed rather than silently filled in.
 */

export type Extraction = {
  field: keyof CampaignBrief | 'cities' | 'languages';
  value: string;
  evidence: string;
  assumed: boolean;
};

export type ParsedBrief = {
  brief: CampaignBrief;
  extractions: Extraction[];
  unmatched: string[];
};

const CITIES = [
  'Mumbai', 'Delhi', 'New Delhi', 'Bengaluru', 'Bangalore', 'Hyderabad', 'Chennai', 'Kolkata', 'Pune',
  'Ahmedabad', 'Jaipur', 'Surat', 'Lucknow', 'Kanpur', 'Nagpur', 'Indore', 'Bhopal', 'Chandigarh',
  'Kochi', 'Coimbatore', 'Visakhapatnam', 'Patna', 'Guwahati', 'Bhubaneswar', 'Thiruvananthapuram',
];

const LANGUAGES = ['Hindi', 'English', 'Marathi', 'Tamil', 'Telugu', 'Bengali', 'Gujarati', 'Kannada', 'Malayalam', 'Punjabi', 'Odia', 'Urdu'];

const NICHES: { match: RegExp; value: string }[] = [
  { match: /\bfashion|styling|outfit|apparel|streetwear\b/i, value: 'Fashion' },
  { match: /\bbeauty|skincare|makeup|cosmetic\b/i, value: 'Beauty' },
  { match: /\bfitness|gym|workout|wellness\b/i, value: 'Fitness & Wellbeing' },
  { match: /\bfood|recipe|cooking|restaurant\b/i, value: 'Food & Drink' },
  { match: /\btech|gadget|smartphone\b/i, value: 'Tech' },
  { match: /\btravel|destination|hotel\b/i, value: 'Travel' },
  { match: /\bhome|interior|decor\b/i, value: 'Home & Interiors' },
  { match: /\bgaming|esports|streamer\b/i, value: 'Gaming' },
];

const KEYWORD_LIBRARY = [
  'affordable fashion', 'budget fashion', 'budget outfits', 'outfit ideas', 'styling tips', 'styling',
  'outfit combinations', 'daily wear', 'everyday outfits', 'wardrobe essentials', 'fashion inspiration',
  'college outfits', 'office outfits', 'minimal fashion', 'streetwear', 'ethnic wear', 'fashion haul',
  'fashion trends', 'under 2000', 'budget friendly',
];

const HASHTAG_LIBRARY = [
  '#affordablefashion', '#budgetfashion', '#outfitideas', '#indianfashion', '#fashionreels',
  '#stylingtips', '#ootdindia', '#fashioninspiration', '#streetwearindia', '#ethnicwear',
];

function followers(text: string): { min: number; max: number; evidence: string } | null {
  const compact = (raw: string) => {
    const n = Number(raw.replace(/[^\d.]/g, ''));
    if (!Number.isFinite(n)) return NaN;
    if (/k/i.test(raw)) return Math.round(n * 1_000);
    if (/m/i.test(raw)) return Math.round(n * 1_000_000);
    return Math.round(n);
  };
  const range = text.match(/(\d[\d,.]*\s*[kKmM]?)\s*(?:-|–|to)\s*(\d[\d,.]*\s*[kKmM]?)\s*(?:followers|follows)?/);
  if (range && /follow/i.test(text)) {
    const min = compact(range[1]);
    const max = compact(range[2]);
    if (Number.isFinite(min) && Number.isFinite(max) && max > min) {
      return { min, max, evidence: range[0] };
    }
  }
  const above = text.match(/(?:over|above|at least|more than)\s*(\d[\d,.]*\s*[kKmM]?)\s*followers/i);
  if (above) return { min: compact(above[1]), max: 1_000_000, evidence: above[0] };
  return null;
}

export function parseBrief(text: string): ParsedBrief {
  const brief: CampaignBrief = { ...DEFAULT_BRIEF, keywords: [], hashtags: [], cities: [], languages: [] };
  const extractions: Extraction[] = [];
  const lower = text.toLowerCase();

  const range = followers(text);
  if (range) {
    brief.followers = { min: range.min, max: range.max };
    extractions.push({ field: 'followers', value: `${range.min}–${range.max}`, evidence: range.evidence, assumed: false });
  } else {
    extractions.push({
      field: 'followers',
      value: `${DEFAULT_BRIEF.followers.min}–${DEFAULT_BRIEF.followers.max}`,
      evidence: 'no follower range in the brief',
      assumed: true,
    });
  }

  if (/\bindia|indian|bharat\b/i.test(text)) {
    brief.country = 'IN';
    extractions.push({ field: 'country', value: 'IN', evidence: text.match(/\bindia[n]?|bharat/i)?.[0] ?? 'India', assumed: false });
  } else {
    extractions.push({ field: 'country', value: 'IN', evidence: 'no country stated, defaulted to India', assumed: true });
  }

  const foundCities = CITIES.filter((city) => new RegExp(`\\b${city}\\b`, 'i').test(lower));
  brief.cities = Array.from(new Set(foundCities));
  if (foundCities.length) {
    extractions.push({ field: 'cities', value: foundCities.join(', '), evidence: foundCities.join(', '), assumed: false });
  }

  const foundLanguages = LANGUAGES.filter((lang) => new RegExp(`\\b${lang}\\b`, 'i').test(lower));
  brief.languages = foundLanguages;
  if (foundLanguages.length) {
    extractions.push({ field: 'languages', value: foundLanguages.join(', '), evidence: foundLanguages.join(', '), assumed: false });
  }

  const niches = NICHES.filter((n) => n.match.test(text)).map((n) => n.value);
  if (niches.length) {
    brief.niches = Array.from(new Set(niches));
    extractions.push({ field: 'niches', value: brief.niches.join(', '), evidence: niches.join(', '), assumed: false });
  } else {
    extractions.push({ field: 'niches', value: DEFAULT_BRIEF.niches.join(', '), evidence: 'no niche stated, defaulted to Fashion', assumed: true });
  }

  const keywords = KEYWORD_LIBRARY.filter((k) => lower.includes(k));

  // Keyword expansion: a brief that says "affordable outfits" implies the phrases
  // creators actually write. This widens recall without weakening the ranking,
  // because each phrase still has to match something in the content.
  const expand = (test: RegExp, extra: string[]) => {
    if (test.test(lower)) extra.forEach((k) => { if (!keywords.includes(k)) keywords.push(k); });
  };
  expand(/affordable|budget|cheap|value/, ['affordable fashion', 'budget outfits']);
  expand(/outfit|look|fit/, ['outfit ideas', 'outfit combinations']);
  expand(/styl/, ['styling', 'styling tips']);
  expand(/daily|everyday|regular/, ['daily wear']);
  expand(/wardrobe|closet/, ['wardrobe essentials']);
  expand(/inspiration|inspo/, ['fashion inspiration']);
  // Add any comma-separated phrases the library does not know.
  const bespoke = text
    .split(/[,\n;]/)
    .map((s) => s.trim())
    .filter((s) => s.length > 6 && s.length < 60 && /^[a-z ]+$/i.test(s) && !KEYWORD_LIBRARY.includes(s.toLowerCase()))
    .slice(0, 6);
  brief.keywords = Array.from(new Set([...keywords, ...bespoke.map((b) => b.toLowerCase())]));
  if (brief.keywords.length === 0) brief.keywords = DEFAULT_BRIEF.keywords;
  extractions.push({
    field: 'keywords',
    value: brief.keywords.join(', '),
    evidence: keywords.length ? keywords.join(', ') : 'no campaign keywords found, using the default set',
    assumed: keywords.length === 0,
  });

  const tags = HASHTAG_LIBRARY.filter((h) => lower.includes(h.replace('#', '')));
  brief.hashtags = tags.length ? tags : DEFAULT_BRIEF.hashtags;

  if (/reel/i.test(text)) {
    brief.contentFormats = ['REEL'];
    extractions.push({ field: 'contentFormats', value: 'REEL', evidence: text.match(/reels?/i)?.[0] ?? 'Reels', assumed: false });
  }
  if (/carousel/i.test(text)) {
    brief.contentFormats = Array.from(new Set([...brief.contentFormats, 'CAROUSEL' as const]));
  }

  const lookback = text.match(/(?:last|past|within)\s+(\d+)\s*(day|week|month)s?/i);
  if (lookback) {
    const n = Number(lookback[1]);
    const unit = lookback[2].toLowerCase();
    brief.lookbackDays = unit === 'day' ? n : unit === 'week' ? n * 7 : n * 30;
    extractions.push({ field: 'lookbackDays', value: String(brief.lookbackDays), evidence: lookback[0], assumed: false });
  }

  const engagement = text.match(/(?:engagement|eng\.?)\s*(?:above|over|min(?:imum)?(?: of)?)\s*(\d+(?:\.\d+)?)\s*%/i);
  if (engagement) {
    brief.engagement = { minimum: Number(engagement[1]), maximum: null };
    extractions.push({ field: 'engagement', value: `${engagement[1]}% minimum`, evidence: engagement[0], assumed: false });
  }

  brief.name = text.trim().slice(0, 60) || DEFAULT_BRIEF.name;

  // Words we ignored, so nothing is silently dropped.
  const known = [
    range?.evidence,
    engagement?.[0],
    lookback?.[0],
    ...foundCities,
    ...foundLanguages,
    ...niches,
    ...keywords,
    ...tagshashtags(tags),
  ]
    .filter(Boolean)
    .join(' ')
    .toLowerCase();
  const STOPWORDS = new Set([
    'find', 'show', 'want', 'need', 'looking', 'creators', 'creator', 'influencers', 'influencer',
    'regularly', 'create', 'creating', 'content', 'prioritise', 'prioritize', 'which', 'their',
    'about', 'based', 'should', 'would', 'could', 'there', 'where', 'these', 'those', 'people',
    'indian', 'india', 'reels', 'reel', 'follower', 'followers', 'between', 'please', 'everyone',
    'above', 'below', 'engagement', 'posting', 'carousels', 'carousel',
  ]);
  const unmatched = lower
    .split(/\W+/)
    .filter((w) => w.length > 4 && !STOPWORDS.has(w) && !known.includes(w.slice(0, Math.max(4, w.length - 2))))
    .slice(0, 10);

  return { brief, extractions, unmatched: Array.from(new Set(unmatched)) };
}

const tagshashtags = (tags: string[]) => tags.map((t) => t.replace('#', ''));
