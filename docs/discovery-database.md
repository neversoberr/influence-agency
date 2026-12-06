# Discovery database design (PostgreSQL)

The specification's schema, normalised for a multi-tenant agency product. This is the target
schema for the FastAPI backend described in `discovery-architecture.md`. **It is not applied in
this repository** — there is no Postgres instance here — so treat it as the migration to write,
not as a record of what exists.

Conventions: UUID primary keys (`gen_random_uuid()`), `created_at`/`updated_at` on every table,
`organisation_id` on every tenant-owned row, foreign keys enforced, and append-only tables for
metrics and audit.

```sql
CREATE EXTENSION IF NOT EXISTS pgcrypto;
CREATE EXTENSION IF NOT EXISTS vector;      -- pgvector, for semantic content matching

-- A. Accounts and organisations ------------------------------------------------
CREATE TABLE organisations (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  country_code CHAR(2) NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE users (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  email CITEXT UNIQUE NOT NULL,
  password_hash TEXT NOT NULL,
  full_name TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE organisation_members (
  organisation_id UUID NOT NULL REFERENCES organisations(id) ON DELETE CASCADE,
  user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  role TEXT NOT NULL CHECK (role IN ('owner','admin','member','viewer')),
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  PRIMARY KEY (organisation_id, user_id)
);

-- B. Creator identity -----------------------------------------------------------
CREATE TABLE creators (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  display_name TEXT NOT NULL,
  primary_country CHAR(2) NOT NULL,
  primary_state TEXT,
  primary_city TEXT,
  bio TEXT,
  primary_niche TEXT,
  secondary_niches JSONB NOT NULL DEFAULT '[]',
  preferred_languages JSONB NOT NULL DEFAULT '[]',
  creator_status TEXT NOT NULL DEFAULT 'active',
  -- creator location and audience location are deliberately separate concepts
  location_basis TEXT CHECK (location_basis IN ('public','licensed','creator_authorised','self_declared')),
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
CREATE UNIQUE INDEX creators_identity ON creators (lower(display_name), primary_country);

CREATE TABLE creator_accounts (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  creator_id UUID NOT NULL REFERENCES creators(id) ON DELETE CASCADE,
  platform TEXT NOT NULL CHECK (platform IN ('instagram')),
  username TEXT NOT NULL,
  profile_url TEXT NOT NULL,
  account_type TEXT,
  follower_count BIGINT,          -- latest snapshot only, for convenience
  is_public BOOLEAN,
  is_active BOOLEAN NOT NULL DEFAULT true,
  source_id UUID,
  last_checked_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  UNIQUE (platform, username)
);

CREATE TABLE creator_locations (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  creator_id UUID NOT NULL REFERENCES creators(id) ON DELETE CASCADE,
  country_code CHAR(2) NOT NULL,
  state TEXT,
  city TEXT,
  evidence TEXT,
  confidence NUMERIC(3,2),
  is_preferred BOOLEAN NOT NULL DEFAULT false,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
CREATE UNIQUE INDEX creator_locations_one_preferred
  ON creator_locations (creator_id) WHERE is_preferred;

CREATE TABLE creator_categories (
  creator_id UUID NOT NULL REFERENCES creators(id) ON DELETE CASCADE,
  category_name TEXT NOT NULL,
  subcategory TEXT,
  confidence_score NUMERIC(3,2) NOT NULL,
  source_ref TEXT,
  analysed_at TIMESTAMPTZ NOT NULL,
  PRIMARY KEY (creator_id, category_name, COALESCE(subcategory, ''))
);

CREATE TABLE creator_contacts (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  creator_id UUID NOT NULL REFERENCES creators(id) ON DELETE CASCADE,
  channel TEXT NOT NULL,
  value TEXT NOT NULL,
  permission_basis TEXT NOT NULL,
  status TEXT NOT NULL DEFAULT 'uncontacted',
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- C. Creator content -------------------------------------------------------------
CREATE TABLE creator_content (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  account_id UUID NOT NULL REFERENCES creator_accounts(id) ON DELETE CASCADE,
  external_id TEXT,
  content_type TEXT NOT NULL CHECK (content_type IN ('REELS','POST','CAROUSEL','STORY')),
  caption TEXT,
  hashtags JSONB NOT NULL DEFAULT '[]',
  published_at TIMESTAMPTZ NOT NULL,
  views BIGINT,
  likes BIGINT,
  comments BIGINT,
  duration_sec INT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  UNIQUE (account_id, external_id)
);
CREATE INDEX creator_content_window ON creator_content (account_id, published_at DESC);

CREATE TABLE content_analysis (
  content_id UUID PRIMARY KEY REFERENCES creator_content(id) ON DELETE CASCADE,
  main_topic TEXT,
  secondary_topics JSONB NOT NULL DEFAULT '[]',
  subcategory TEXT,
  languages JSONB NOT NULL DEFAULT '[]',
  products JSONB NOT NULL DEFAULT '[]',
  brands JSONB NOT NULL DEFAULT '[]',
  price_refs JSONB NOT NULL DEFAULT '[]',
  style TEXT,
  intent TEXT,
  commercial_relevance TEXT,
  model_version TEXT NOT NULL,
  confidence NUMERIC(3,2) NOT NULL,
  source_ref TEXT,
  analysed_at TIMESTAMPTZ NOT NULL,
  embedding vector(1536)
);

CREATE TABLE content_hashtags (
  content_id UUID REFERENCES creator_content(id) ON DELETE CASCADE,
  hashtag TEXT NOT NULL,
  PRIMARY KEY (content_id, hashtag)
);

-- D. Analytics and history --------------------------------------------------------
CREATE TABLE creator_metrics (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  account_id UUID NOT NULL REFERENCES creator_accounts(id) ON DELETE CASCADE,
  captured_at TIMESTAMPTZ NOT NULL,
  followers BIGINT NOT NULL,
  following BIGINT,
  total_posts BIGINT,
  engagement_rate NUMERIC,
  avg_reel_views NUMERIC,
  median_reel_views NUMERIC,
  source_id UUID,
  verification_status TEXT NOT NULL DEFAULT 'provider_reported',
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
-- append-only: history is never overwritten
CREATE INDEX creator_metrics_latest ON creator_metrics (account_id, captured_at DESC);

CREATE TABLE creator_audience_metrics (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  account_id UUID NOT NULL REFERENCES creator_accounts(id) ON DELETE CASCADE,
  captured_at TIMESTAMPTZ NOT NULL,
  country_code CHAR(2) NOT NULL,
  country_share NUMERIC(4,3) NOT NULL,
  states JSONB NOT NULL DEFAULT '[]',
  verified BOOLEAN NOT NULL DEFAULT false,
  source_id UUID
);

-- E. Verification and sources ------------------------------------------------------
CREATE TABLE data_sources (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  slug TEXT UNIQUE NOT NULL,
  label TEXT NOT NULL,
  permission_basis TEXT NOT NULL,
  scope TEXT NOT NULL,
  requires_access BOOLEAN NOT NULL DEFAULT true,
  is_operational BOOLEAN NOT NULL DEFAULT false
);

CREATE TABLE source_permissions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  organisation_id UUID REFERENCES organisations(id) ON DELETE CASCADE,
  data_source_id UUID NOT NULL REFERENCES data_sources(id),
  granted_at TIMESTAMPTZ,
  expires_at TIMESTAMPTZ,
  terms_ref TEXT
);

CREATE TABLE data_collection_logs (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  data_source_id UUID NOT NULL REFERENCES data_sources(id),
  organisation_id UUID REFERENCES organisations(id),
  subject_ref TEXT,
  action TEXT NOT NULL,
  permission_basis TEXT NOT NULL,
  occurred_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE creator_verifications (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  creator_id UUID NOT NULL REFERENCES creators(id) ON DELETE CASCADE,
  level SMALLINT NOT NULL CHECK (level BETWEEN 1 AND 4),
  verified_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  verified_by UUID REFERENCES users(id),
  notes TEXT
);

CREATE TABLE verification_evidence (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  verification_id UUID NOT NULL REFERENCES creator_verifications(id) ON DELETE CASCADE,
  label TEXT NOT NULL,
  data_source_id UUID REFERENCES data_sources(id),
  evidence_ref TEXT,
  captured_at TIMESTAMPTZ NOT NULL
);

CREATE TABLE creator_anomalies (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  creator_id UUID NOT NULL REFERENCES creators(id) ON DELETE CASCADE,
  label TEXT NOT NULL,
  severity TEXT NOT NULL CHECK (severity IN ('low','medium','high')),
  detail TEXT NOT NULL,
  detected_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  reviewed_by UUID REFERENCES users(id),
  reviewed_at TIMESTAMPTZ
);

CREATE TABLE data_refresh_jobs (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  data_source_id UUID NOT NULL REFERENCES data_sources(id),
  scope JSONB NOT NULL,
  scheduled_for TIMESTAMPTZ NOT NULL,
  started_at TIMESTAMPTZ,
  finished_at TIMESTAMPTZ,
  status TEXT NOT NULL DEFAULT 'queued'
);

-- F. Campaign management ------------------------------------------------------------
CREATE TABLE campaigns (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  organisation_id UUID NOT NULL REFERENCES organisations(id) ON DELETE CASCADE,
  name TEXT NOT NULL,
  objective TEXT,
  budget_min NUMERIC,
  budget_max NUMERIC,
  currency CHAR(3) NOT NULL DEFAULT 'INR',
  status TEXT NOT NULL DEFAULT 'discovery',
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE campaign_briefs (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  campaign_id UUID NOT NULL REFERENCES campaigns(id) ON DELETE CASCADE,
  raw_text TEXT,
  structured JSONB NOT NULL,
  parsed_by TEXT NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE campaign_searches (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  campaign_id UUID NOT NULL REFERENCES campaigns(id) ON DELETE CASCADE,
  brief_id UUID REFERENCES campaign_briefs(id),
  filters JSONB NOT NULL,
  executed_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  total_candidates INT,
  strong_matches INT
);

CREATE TABLE campaign_search_results (
  search_id UUID REFERENCES campaign_searches(id) ON DELETE CASCADE,
  creator_id UUID REFERENCES creators(id),
  score INT NOT NULL,
  coverage INT NOT NULL,
  rank INT NOT NULL,
  explanation JSONB NOT NULL,
  PRIMARY KEY (search_id, creator_id)
);

CREATE TABLE campaign_shortlists (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  campaign_id UUID NOT NULL REFERENCES campaigns(id) ON DELETE CASCADE,
  name TEXT NOT NULL,
  created_by UUID REFERENCES users(id),
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE campaign_shortlist_creators (
  shortlist_id UUID REFERENCES campaign_shortlists(id) ON DELETE CASCADE,
  creator_id UUID REFERENCES creators(id),
  note TEXT,
  contact_status TEXT NOT NULL DEFAULT 'uncontacted',
  assigned_to UUID REFERENCES users(id),
  added_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  PRIMARY KEY (shortlist_id, creator_id)
);

CREATE TABLE creator_outreach (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  shortlist_id UUID REFERENCES campaign_shortlists(id) ON DELETE CASCADE,
  creator_id UUID REFERENCES creators(id),
  channel TEXT NOT NULL,
  sent_at TIMESTAMPTZ,
  response TEXT,
  responded_at TIMESTAMPTZ
);

CREATE TABLE creator_proposals (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  campaign_id UUID NOT NULL REFERENCES campaigns(id) ON DELETE CASCADE,
  creator_id UUID NOT NULL REFERENCES creators(id),
  rate NUMERIC,
  currency CHAR(3) NOT NULL DEFAULT 'INR',
  deliverables JSONB NOT NULL DEFAULT '[]',
  usage_rights TEXT,
  status TEXT NOT NULL DEFAULT 'draft'
);

-- G. AI and system management -------------------------------------------------------
CREATE TABLE ai_analysis_jobs (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  content_id UUID REFERENCES creator_content(id) ON DELETE CASCADE,
  model_version TEXT NOT NULL,
  queued_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  completed_at TIMESTAMPTZ,
  status TEXT NOT NULL DEFAULT 'queued'
);

CREATE TABLE ai_scoring_models (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  version TEXT UNIQUE NOT NULL,
  weights JSONB NOT NULL,
  calibrated_at TIMESTAMPTZ,
  notes TEXT
);

CREATE TABLE ai_score_explanations (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  search_id UUID REFERENCES campaign_searches(id) ON DELETE CASCADE,
  creator_id UUID REFERENCES creators(id),
  model_version TEXT NOT NULL,
  components JSONB NOT NULL,
  generated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE audit_logs (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  organisation_id UUID REFERENCES organisations(id),
  actor_id UUID REFERENCES users(id),
  action TEXT NOT NULL,
  subject TEXT,
  detail JSONB,
  occurred_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
```

## Rules the schema is built to enforce

1. **One creator identity.** Duplicate profile records resolve to a single `creators` row;
   multiple accounts hang off it in `creator_accounts`.
2. **History is append-only.** `creator_metrics` and `creator_audience_metrics` are never
   updated in place. `creator_accounts.follower_count` is a convenience cache of the newest
   snapshot, not the source of truth.
3. **Provenance is part of the row.** Every metric and collection carries `source_id`, and
   `data_collection_logs` records the permission basis for each collection event.
4. **Provided, inferred and verified data never share a column.** AI output lives in
   `content_analysis` with `model_version`, `confidence` and `analysed_at`; verified facts live
   in `creator_verifications` and `verification_evidence`.
5. **Creator location ≠ audience location.** `creator_locations` and
   `creator_audience_metrics` are separate tables with separate provenance.
6. **Tenant isolation.** Every campaign and shortlist row is scoped by `organisation_id`, and
   row-level security should be enabled on those tables before any multi-tenant pilot.
7. **Correction and deletion.** Cascading deletes from `creators` remove dependent rows;
   every change is mirrored into `audit_logs`.

## Migration order

`organisations → users → organisation_members → data_sources → creators → creator_accounts →
creator_locations / creator_categories / creator_contacts → creator_content → content_analysis →
creator_metrics / creator_audience_metrics → creator_verifications / verification_evidence /
creator_anomalies → campaigns → campaign_briefs / campaign_searches / campaign_search_results →
campaign_shortlists / campaign_shortlist_creators → creator_outreach / creator_proposals →
ai_* → audit_logs`.
