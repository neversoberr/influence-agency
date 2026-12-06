# Discovery API contract

Versioned under `/api/v1`. Implemented today: `POST /api/v1/discovery/instagram/search` and
`POST /api/v1/creators/compare`. Everything else is the contract the FastAPI backend is expected
to satisfy.

Conventions: JSON in, JSON out, `{ ok: boolean, error?: string }` on failure, 422 for validation
problems, 405 with an example body for wrong methods. Missing metrics are `null`, never `0`.

## Implemented

### POST /api/v1/discovery/instagram/search

```json
{
  "platform": "instagram",
  "campaign": {
    "name": "Affordable Fashion India",
    "country": "IN",
    "cities": [],
    "niches": ["Fashion"],
    "followers": { "min": 50000, "max": 100000 },
    "languages": [],
    "content_formats": ["REEL"],
    "keywords": ["affordable fashion", "styling", "outfit ideas"],
    "hashtags": ["#affordablefashion"],
    "lookback_days": 180,
    "engagement": { "minimum": null, "maximum": null }
  },
  "verification": "all",
  "sort": "relevance",
  "page": 1,
  "page_size": 50
}
```

Response (abridged):

```json
{
  "search_id": "srch_...",
  "status": "completed",
  "source": { "id": "sample_dataset", "illustrative": true, "permission": "licensed" },
  "total_candidates": 29,
  "strong_matches": 3,
  "results": [
    {
      "creator_id": "cr_in_001",
      "username": "aanya.styles",
      "followers": 78200,
      "country": "IN",
      "city": "Mumbai",
      "primary_niche": "Fashion",
      "qualifying_reels": 3,
      "engagement_rate": 4.6,
      "avg_reel_views": 41200,
      "median_reel_views": 38700,
      "campaign_score": 84,
      "score_coverage": 100,
      "score_confidence": "high",
      "verification_level": 4,
      "data_freshness": "fresh",
      "latest_post_at": "2026-12-02T00:00:00.000Z",
      "score_explanation": ["…"]
    }
  ],
  "excluded": [{ "creatorId": "cr_in_016", "username": "indore.wardrobe", "reason": "49,800 followers is outside the 50,000–1,00,000 range." }],
  "filter_availability": [{ "id": "audience", "coverage": 28, "total": 30, "enabled": true, "note": "…" }],
  "next_page": null
}
```

### POST /api/v1/creators/compare

```json
{ "creator_ids": ["cr_in_001", "cr_in_015"] }
```

Returns the compared fields per creator plus `not_found: []`.

## Contracted, not yet implemented

| Method | Endpoint | Notes |
|---|---|---|
| GET | `/api/v1/creators/{id}` | Uses the same shape as the profile page: identity, accounts, metrics, content, verification, source ledger |
| GET | `/api/v1/creators/{id}/content` | Paginated `creator_content` with analysis |
| GET | `/api/v1/creators/{id}/metrics` | Append-only history, newest first, each with `source_id` and `captured_at` |
| POST | `/api/v1/creators/{id}/verify` | Enqueues a verification job; returns `job_id` |
| POST | `/api/v1/campaigns` | Creates a campaign scoped to the caller's organisation |
| POST | `/api/v1/campaigns/{id}/search` | Runs a search and stores `campaign_searches` + `campaign_search_results` |
| GET | `/api/v1/campaigns/{id}/results` | Stored results, reproducible after the fact |
| POST | `/api/v1/campaigns/{id}/shortlists` | Creates a shortlist |
| POST | `/api/v1/shortlists/{id}/creators` | Adds creators with notes and assignment |
| GET | `/api/v1/exports/{id}` | CSV/XLSX of permitted fields only; blocked where the licence forbids export |
| GET | `/api/v1/discovery/sources` | Adapter status, permission basis and requirements |

## Error and honesty rules

- 401/403 for anything tenant-owned; no cross-organisation reads, ever.
- Exports must respect per-source licence flags (`exportable: false` strips the field).
- Every payload that can contain creator metrics includes a `source` object.
- A partially-known creator is returned with `null` fields and a lower `score_coverage`; the
  API never substitutes zero or an estimate for an absent measurement.
- The API never returns a "verified engagement" value unless the verification status on the
  snapshot supports it.

## Local examples

```bash
curl -s -X POST localhost:3000/api/v1/discovery/instagram/search \
  -H 'content-type: application/json' \
  -d '{"campaign":{"country":"IN","niches":["Fashion"],"followers":{"min":50000,"max":100000},"content_formats":["REEL"],"keywords":["affordable fashion","styling","outfit ideas"]}}'

curl -s -X POST localhost:3000/api/v1/creators/compare \
  -H 'content-type: application/json' \
  -d '{"creator_ids":["cr_in_001","cr_in_015"]}'
```
