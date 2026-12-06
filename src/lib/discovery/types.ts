/**
 * GATEZERO Discovery — domain types.
 *
 * Mirrors the tables described in docs/discovery-database.md. Every field that
 * can come from a real source carries provenance: which source, what permission
 * basis, when it was collected, and how it was verified. Nothing here is
 * presented as a live Instagram measurement.
 */

export type Platform = 'instagram';

export type CountryCode = 'IN';

/** Where a record came from, and on what legal footing. */
export type SourceId =
  | 'creator_registration'
  | 'creator_authorised'
  | 'meta_creator_marketplace'
  | 'approved_provider'
  | 'manual_research'
  | 'sample_dataset';

export type PermissionBasis = 'public' | 'licensed' | 'creator_authorised' | 'self_declared';

export type DataSource = {
  id: SourceId;
  label: string;
  permission: PermissionBasis;
  /** What this source can and cannot provide, in plain language. */
  scope: string;
  /** True when the source requires credentials or approval to be operational. */
  requiresAccess: boolean;
};

export type MetricVerification = 'verified' | 'provider_reported' | 'self_declared';

export type MetricSnapshot = {
  id: string;
  capturedAt: string;
  followers: number;
  following: number | null;
  totalPosts: number | null;
  /** Null means "not available", never zero. */
  engagementRate: number | null;
  avgReelViews: number | null;
  medianReelViews: number | null;
  sourceId: SourceId;
  verification: MetricVerification;
};

export type ContentFormat = 'REEL' | 'CAROUSEL' | 'POST' | 'STORY';

export type ContentStyle = 'tutorial' | 'haul' | 'transformation' | 'review' | 'styling' | 'commentary';

export type AudienceIntent = 'inspiration' | 'education' | 'shopping_discovery' | 'entertainment';

export type ContentItem = {
  id: string;
  format: ContentFormat;
  publishedAt: string;
  caption: string;
  hashtags: string[];
  /** Detected content languages. */
  languages: string[];
  mainTopic: string;
  secondaryTopics: string[];
  subcategory: string;
  products: string[];
  brands: string[];
  /** Price references in INR detected in the caption or on-screen text. */
  priceRefs: number[];
  durationSec: number | null;
  views: number | null;
  likes: number | null;
  comments: number | null;
  style: ContentStyle;
  intent: AudienceIntent;
  commercialRelevance: 'high' | 'medium' | 'low';
  /** AI analysis metadata — inference, never a verified fact. */
  analysis: {
    model: string;
    confidence: number;
    analysedAt: string;
    sourceRef: string;
  };
};

export type AudienceGeography = {
  country: CountryCode | string;
  /** Share of audience in the primary country, 0–1. */
  countryShare: number;
  states: { state: string; share: number }[];
  capturedAt: string;
  sourceId: SourceId;
  verified: boolean;
};

export type CreatorVerification = {
  level: 1 | 2 | 3 | 4;
  /** Human-readable evidence trail, newest first. */
  evidence: { label: string; at: string; sourceId: SourceId }[];
  anomalies: { label: string; severity: 'low' | 'medium' | 'high'; detail: string }[];
};

export type CreatorContact = {
  available: boolean;
  /** Only present when the creator has opted in or published it for business. */
  email: string | null;
  status: 'uncontacted' | 'contacted' | 'interested' | 'declined' | 'selected';
};

export type CreatorRate = {
  min: number;
  max: number;
  currency: 'INR';
  source: 'creator_submitted' | 'provider_estimated' | 'unknown';
  per: 'REEL' | 'POST';
};

export type Creator = {
  id: string;
  username: string;
  displayName: string;
  bio: string;
  country: CountryCode;
  state: string;
  /** Null when only country/state evidence exists. */
  city: string | null;
  accountType: 'professional' | 'personal' | 'unknown';
  languages: string[];
  primaryNiche: string;
  secondaryNiches: string[];
  categoryConfidence: number;
  subcategories: string[];
  /** Newest first. */
  metrics: MetricSnapshot[];
  /** Newest first. */
  content: ContentItem[];
  audienceGeography: AudienceGeography | null;
  contact: CreatorContact;
  rate: CreatorRate | null;
  availability: 'open' | 'limited' | 'booked' | 'unknown';
  sponsoredShare: number;
  collaborationBrands: string[];
  sourceId: SourceId;
  firstSeenAt: string;
  lastCheckedAt: string;
  verification: CreatorVerification;
};

/* ------------------------------------------------------------------ */
/* Freshness                                                          */
/* ------------------------------------------------------------------ */

export type FreshnessTier = 'fresh' | 'recent' | 'stale' | 'outdated';

export type FreshnessThresholds = {
  /** Days within which a metric is fresh. */
  fresh: number;
  recent: number;
  stale: number;
};

export const DEFAULT_THRESHOLDS: FreshnessThresholds = { fresh: 7, recent: 30, stale: 90 };

export type Freshness = {
  tier: FreshnessTier;
  days: number;
  label: string;
};

export function freshnessOf(
  capturedAt: string,
  thresholds: FreshnessThresholds = DEFAULT_THRESHOLDS,
  now: Date = new Date()
): Freshness {
  const days = Math.max(0, Math.floor((now.getTime() - new Date(capturedAt).getTime()) / 86_400_000));
  const tier: FreshnessTier =
    days <= thresholds.fresh ? 'fresh' : days <= thresholds.recent ? 'recent' : days <= thresholds.stale ? 'stale' : 'outdated';
  const label = tier === 'fresh' ? 'Fresh' : tier === 'recent' ? 'Recent' : tier === 'stale' ? 'Stale' : 'Outdated';
  return { tier, days, label };
}

/* ------------------------------------------------------------------ */
/* Campaign brief + search                                            */
/* ------------------------------------------------------------------ */

export type FollowerRange = { min: number; max: number };

export type CampaignBrief = {
  name: string;
  platform: Platform;
  country: CountryCode;
  cities: string[];
  niches: string[];
  followers: FollowerRange;
  languages: string[];
  contentFormats: ContentFormat[];
  keywords: string[];
  hashtags: string[];
  lookbackDays: number;
  engagement: { minimum: number | null; maximum: number | null };
  sort: 'relevance' | 'followers' | 'engagement' | 'recent';
  page: number;
  pageSize: number;
  verification: 'all' | 'profile_checked' | 'performance_verified';
};

export type ScoreComponentKey =
  | 'keyword'
  | 'niche'
  | 'content'
  | 'engagement'
  | 'views'
  | 'geography'
  | 'verification'
  | 'activity';

export type ScoreComponent = {
  key: ScoreComponentKey;
  label: string;
  weight: number;
  /** Points awarded. Null when the underlying data is unavailable. */
  points: number | null;
  /** 0–1 strength within this component, for the bar in the UI. */
  strength: number | null;
  explanation: string;
};

export type ScoreBreakdown = {
  /** Normalised 0–100 over available components. */
  score: number;
  /** Sum of weights that had usable data, 0–100. */
  coverage: number;
  confidence: 'high' | 'medium' | 'low';
  band: { label: string; tone: 'excellent' | 'strong' | 'good' | 'moderate' | 'low' };
  components: ScoreComponent[];
  explanations: string[];
};

export type DiscoveryResult = {
  creator: Creator;
  score: ScoreBreakdown;
  qualifyingReels: number;
  latestReelAt: string | null;
  latestMetric: MetricSnapshot;
  freshness: Freshness;
  /** Why this creator appeared at all, in discovery terms. */
  discoveryPaths: DiscoveryPath[];
  keywordHits: { keyword: string; where: 'caption' | 'hashtag' | 'topic' | 'semantic'; strength: number }[];
};

export type DiscoveryPath = {
  method: 'keyword' | 'hashtag' | 'content' | 'similar' | 'network';
  detail: string;
};

export type SearchSummary = {
  brief: CampaignBrief;
  totalCandidates: number;
  profileChecked: number;
  strongMatches: number;
  results: DiscoveryResult[];
  excluded: { creatorId: string; username: string; reason: string }[];
  filterAvailability: FilterAvailability[];
  generatedAt: string;
};

export type FilterAvailability = {
  id: string;
  label: string;
  /** How many of the candidate pool carry this field. */
  coverage: number;
  total: number;
  enabled: boolean;
  note: string;
};
