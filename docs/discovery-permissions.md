# Data permissions, provenance and legal controls

This is the checklist that has to hold before any live creator data enters the product. It is
written to be auditable, not reassuring: several items below are **not yet satisfied** because
they depend on contracts, platform approval or a deployed backend that this repository does not
have.

## The core constraint

Instagram's public API is not an unrestricted directory of accounts, and publicly viewable
content is not automatically collectable, storable, republishable or sellable. Discovery is
therefore built on adapters, each of which must declare a permission basis before it can run.

| Permission basis | Meaning | Where it applies |
|---|---|---|
| `public` | Visible to anyone, used only as platform terms allow | Manual research, checked by a human |
| `licensed` | Covered by a commercial data agreement | Approved provider, Meta Creator Marketplace |
| `creator_authorised` | Explicit, revocable consent from the creator | Insights, contact, rates |
| `self_declared` | Supplied by the creator about themselves | Registration, rate cards |

No adapter may run without declaring one of these and naming its requirements. The adapter
interface enforces the first half (`requirements`, `status()`), and `/discovery/sources` exposes
the current state.

## Checklist

| Control | State |
|---|---|
| Provider adapters declare permission basis and scope | **Done** |
| Adapter refuses to run when unconfigured, instead of returning empty results | **Done** |
| Every record carries `sourceId`, and every metric a `capturedAt` | **Done** |
| Freshness tiers (fresh / recent / stale / outdated) shown on every metric | **Done** |
| AI inference stored separately, with model version, confidence and analysis date | **Done** (schema and UI) |
| Creator location vs audience location kept separate | **Done** |
| Anomalies flagged for manual review, never auto-labelled as fraud | **Done** |
| Source attribution and scope visible to end users | **Done** (`/discovery/sources`) |
| No scraping, and no claim of private-account access | **Done** (no such code exists) |
| Retention and deletion policy, enforced | **Not implemented** — needs the Postgres backend |
| Correction / takedown workflow with audit trail | **Specified** in `discovery-database.md`, not built |
| Encrypted credentials and token rotation | **Not implemented** — no live credentials exist |
| Role-based access and tenant isolation | **Specified**; row-level security not applied anywhere |
| Export restrictions per licence | **Specified** (`exportable` flag), not enforced |
| Data-protection review for India (DPDP Act) and UK/EU (UK GDPR) | **Not done** — legal review required |
| Meta Creator Marketplace app review and business verification | **Not started** |

## Rules engineers must keep

1. Never present an estimate as a quote. Rates are `creator_submitted`,
   `provider_estimated` or `unknown`, and the UI prints which.
2. Never fill a missing metric. `null` in the API, "n/a" in the UI, and excluded from scoring.
3. Never infer audience geography from creator location. They are separate tables and separate
   labels.
4. Never label a creator fake. Anomalies are flags for review; the strongest wording allowed is
   "flagged for manual review".
5. Never export a field the licence excludes, and never let one organisation read another's
   private data.
6. Never ship a stub integration and describe it as operational. `/discovery/sources` must stay
   truthful about adapter status.
7. Keep the promise honest in marketing copy: the largest useful candidate pool available
   through permitted and technically supported sources — not every Instagram creator.

## On-screen disclosures in this build

- A provenance banner on `/discovery`, `/discovery/brief`, `/discovery/sources` and every
  creator profile states that records are illustrative.
- The API marks payloads `illustrative: true` and names the source.
- The sources page lists all five adapters with `not_configured` where true, and prints the four
  requirements each one needs before use.
