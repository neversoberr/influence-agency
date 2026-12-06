# GATEZERO Discovery — architecture

Instagram creator discovery for India, fashion-first, built as a module of the GATEZERO
platform. This document describes what is implemented, what is deliberately not, and how the
Python/Postgres implementation in the original specification maps onto this codebase.

## Status: what is real and what is not

| Layer | State in this repository |
|---|---|
| Discovery pipeline (eligibility → relevance → ranking → verification labelling) | **Implemented and exercised** |
| Provider adapter framework | **Implemented**, one adapter operational (sample dataset), four declared but not configured |
| Results dashboard, creator intelligence profile, comparison, source register | **Implemented** |
| Natural-language brief parser | **Implemented** (deterministic, shows every extraction) |
| Versioned JSON API (`/api/v1/...`) | **Implemented**, reading the same engine |
| Live Instagram / Meta Creator Marketplace ingestion | **Not implemented** — needs app review, business verification and per-tenant OAuth |
| PostgreSQL persistence, OpenSearch, pgvector, Redis, Celery | **Not implemented in this repo** — blueprints in `discovery-database.md` |
| Scheduled metric refresh, embedding generation | **Not implemented** |

Nothing in the product claims that the sample records are live Instagram measurements. Every
discovery screen carries a provenance banner and the API marks its payload `illustrative: true`.

## The eight systems, and where each lives

1. **Campaign brief processor** — `src/lib/discovery/brief.ts`. Converts either a structured
   brief or plain English into `CampaignBrief`. The parse is deterministic and returns every
   field it extracted, the phrase it came from, and whether the value was assumed.
2. **Discovery engine** — `src/lib/discovery/search.ts`. Applies factual filters only
   (country, follower range, city, language, format, lookback, verification level, optional
   engagement floor) and records an explicit reason for every exclusion.
3. **Profile enrichment** — `src/lib/discovery/provider.ts` and the adapter implementations.
   Each adapter declares capabilities and requirements, and refuses to run until configured.
4. **Content intelligence** — modelled in `types.ts` (`ContentItem`), scored in
   `relevance.ts`. Caption, hashtag, topic and semantic tiers, plus price-signal extraction.
   In production this is the job of a separate analysis service; the interface is unchanged.
5. **Creator analytics** — `types.ts` (`MetricSnapshot`), append-only history on the profile.
   Peer percentiles are calculated in `ranking.ts`.
6. **AI ranking** — `src/lib/discovery/ranking.ts`. The 100-point explainable model.
7. **Verification** — four levels, evidence trail, anomaly flags and freshness tiers, all in
   `types.ts` and rendered on the intelligence profile.
8. **Shortlisting** — the existing `/shortlist` store, plus `/discovery/compare` for up to ten
   creators side by side.

## Ranking rules that are enforced in code

- Missing data is excluded from both numerator and denominator; `coverage` is published
  alongside every score and the UI prints it. Nothing is scored as zero for being absent.
- Engagement and views are percentiles **within niche × follower bracket**, and only when the
  peer group has at least four members. Otherwise the component is `null`.
- A high follower count never raises the score; it only selects the peer group.
- Verification decays with metric age (fresh / recent / stale / outdated) and is reduced by
  anomaly flags, which are always labelled "for manual review", never "fake".
- Every result carries at least one discovery path (keyword, hashtag, content, similar,
  network) explaining how it was found.
- `score.explanations` always lists the strongest components in plain language.

## Provider adapters

```
CreatorProvider
  id, label, source{permission, scope, requiresAccess}
  capabilities[]  (discovery | profile | metrics | content | audience | contact | rates)
  requirements[]  (what must exist before it can run)
  status() -> not_configured | ready | degraded | disabled
  search(request) -> { creators, nextCursor, capabilities, rejected[] }
```

`BaseProvider` throws `ProviderNotConfiguredError` when `search` is called before the adapter is
configured, so an unconnected integration cannot silently return an empty list and look
"healthy". See `/discovery/sources` for the live status of each adapter.

## What a production backend needs (not in this repo)

The specification calls for Python/FastAPI, PostgreSQL, OpenSearch, pgvector, Redis and Celery.
The recommended split, keeping this Next.js frontend:

| Concern | Service |
|---|---|
| Creator writes, metrics, verification, audit | FastAPI + PostgreSQL (`discovery-database.md`) |
| Full-text discovery, faceting | OpenSearch index mirrored from Postgres |
| Semantic similarity | pgvector column on `content_analysis` |
| Ingestion, metric refresh, analysis jobs | Celery workers with per-provider rate limits |
| Ranking | A Python port of `ranking.ts`, or this TypeScript service behind an internal API |

The frontend already talks to `/api/v1/...` route handlers that return the documented contract,
so swapping the mock transport for a deployed backend is a change of one fetch base URL.

## Roadmap alignment

Phase 1 (auth, org model, creator/account schema) — the org model and DDL are specified, the
Postgres instance is not provisioned here.
Phase 2 (discovery + filters) — implemented against the adapter framework.
Phase 3 (AI intelligence + scoring) — implemented for content classification input and the
ranking model; the classifier itself is a stub producing stored confidence scores.
Phase 4 (verification, freshness, comparison) — implemented.
Phase 5 (shortlists, contact status, exports) — shortlists and comparison implemented; CSV
export is specified in `discovery-api.md` and not yet wired.
Phase 6 (security, pilot) — not started; requires provider contracts and a data-protection review.
