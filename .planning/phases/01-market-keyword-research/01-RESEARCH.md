# Phase 1: Market & Keyword Research - Research

**Researched:** 2026-05-01
**Domain:** Vietnam pet-care SEO market and keyword research
**Confidence:** MEDIUM

## User Constraints

No `CONTEXT.md` exists for this phase, so the active constraints below are derived from `REQUIREMENTS.md`, `STATE.md`, `ROADMAP.md`, `PROJECT.md`, and the supplied local blueprint. [VERIFIED: `gsd-sdk query init.phase-op 1`; VERIFIED: `.planning/REQUIREMENTS.md`; VERIFIED: `.planning/STATE.md`; VERIFIED: `.planning/ROADMAP.md`; VERIFIED: `.planning/PROJECT.md`; VERIFIED: `.planning/research/vietnam-pet-seo-blueprint.md`]

### Locked Project Constraints

- The market scope is Vietnam only. [VERIFIED: `.planning/PROJECT.md`; VERIFIED: `.planning/STATE.md`]
- The niche scope is dogs and cats only; expanding to other pets is out of scope. [VERIFIED: `.planning/PROJECT.md`; VERIFIED: `.planning/REQUIREMENTS.md`]
- The business model is content-commerce hybrid, not a pure informational blog. [VERIFIED: `.planning/PROJECT.md`; VERIFIED: `.planning/STATE.md`]
- Early monetization should bias toward affiliate, reseller, or dropshipping offers instead of private-label work. [VERIFIED: `.planning/PROJECT.md`; VERIFIED: `.planning/ROADMAP.md`]
- Health content must stay at basic guidance level, include escalation-to-vet logic, and avoid acting as deep veterinary treatment content. [VERIFIED: `.planning/PROJECT.md`; VERIFIED: `.planning/REQUIREMENTS.md`]
- Phase 1 must satisfy `KEY-01`, `KEY-02`, and `KEY-03`. [VERIFIED: `.planning/REQUIREMENTS.md`; VERIFIED: `.planning/ROADMAP.md`]

### Planning Implications

- The keyword set cannot be ranked only by traffic potential; it must separate traffic capture from revenue capture because the site strategy is content-commerce hybrid. [VERIFIED: `.planning/PROJECT.md`; VERIFIED: `.planning/ROADMAP.md`]
- The phase output needs at least four stable dimensions per keyword: topic cluster, intent, dog/cat audience, and commercial priority. [VERIFIED: `.planning/REQUIREMENTS.md`; VERIFIED: `.planning/ROADMAP.md`; VERIFIED: `.planning/research/vietnam-pet-seo-blueprint.md`]
- Phase 1 should produce research artifacts that Phase 2 can translate directly into silos, URLs, and internal linking. [VERIFIED: `.planning/ROADMAP.md`]

## Phase Requirements

| ID | Description | Research Support |
|----|-------------|------------------|
| KEY-01 | Co danh sach it nhat 50 keyword uu tien cho thi truong Viet Nam. [VERIFIED: `.planning/REQUIREMENTS.md`] | Use `Keyword Planner + Trends + SERP/manual marketplace scan` to create a seed universe larger than the final cut list, then prune to a priority 50. [CITED: https://support.google.com/google-ads/answer/7337243?hl=en-EN; CITED: https://support.google.com/trends/answer/6248105?hl=en; ASSUMED] |
| KEY-02 | Keyword duoc gan theo cluster va intent ro rang. [VERIFIED: `.planning/REQUIREMENTS.md`] | Cluster by `silo -> subproblem -> keyword`, and classify each keyword by `informational`, `commercial investigation`, or `transactional`. [VERIFIED: `.planning/ROADMAP.md`; VERIFIED: `.planning/research/vietnam-pet-seo-blueprint.md`; ASSUMED] |
| KEY-03 | Keyword gap query transaction va query informational giai doan som. [VERIFIED: `.planning/REQUIREMENTS.md`] | Maintain separate scoring columns for `traffic/trust` and `monetization` so early-funnel and buyer-intent queries are both represented. [VERIFIED: `.planning/ROADMAP.md`; VERIFIED: `.planning/PROJECT.md`; ASSUMED] |

## Summary

This phase should be planned as a structured research pipeline, not as an ad hoc brainstorm. Google’s current tooling still supports the core flow of discovering new keywords, refining them with filters, checking relative demand and rising queries, and later validating with Search Console query data. [CITED: https://support.google.com/google-ads/answer/7337243?hl=en-EN; CITED: https://support.google.com/google-ads/answer/6325025?hl=En&ref_topic=10549743; CITED: https://support.google.com/trends/answer/6248105?hl=en; CITED: https://support.google.com/webmasters/answer/7576553?hl=en]

For this project, the right planning lens is `Vietnam dog/cat content-commerce`, not generic pet SEO. The local blueprint already points to four durable silos (`dinh duong`, `suc khoe`, `huan luyen`, `phu kien`) and mixes informational, comparison, and product-led terms; the roadmap then makes those clusters the dependency base for Phase 2 architecture and Phase 3 content planning. [VERIFIED: `.planning/research/vietnam-pet-seo-blueprint.md`; VERIFIED: `.planning/ROADMAP.md`]

The main risk is building a pretty spreadsheet that is not decision-grade. Keyword Planner data is useful but ad-oriented, Google Trends is relative rather than absolute, and health-adjacent pet topics will need stronger trust signals than lightweight commerce content. [CITED: https://support.google.com/google-ads/answer/7337243?hl=en-EN; CITED: https://support.google.com/trends/answer/4355212?hl=en; CITED: https://developers.google.com/search/docs/fundamentals/creating-helpful-content]

**Primary recommendation:** Plan Phase 1 around a five-step workflow: `seed collection -> keyword expansion -> cluster/intent labeling -> opportunity scoring -> final 50-keyword cutline`, using `Keyword Planner`, `Google Trends`, manual SERP review, and a canonical spreadsheet as the source of truth. [CITED: https://support.google.com/google-ads/answer/7337243?hl=en-EN; CITED: https://support.google.com/trends/answer/6248105?hl=en; ASSUMED]

## Architectural Responsibility Map

| Capability | Primary Tier | Secondary Tier | Rationale |
|------------|-------------|----------------|-----------|
| Seed collection from market signals, pain points, and local commerce patterns | Browser / Client | Database / Storage | This work happens in browser-based research tools and is persisted into a keyword sheet. [CITED: https://support.google.com/trends/answer/6248105?hl=en; VERIFIED: `.planning/ROADMAP.md`; ASSUMED] |
| Keyword expansion and filtering | Browser / Client | — | `Keyword Planner` and `Google Trends` are both interactive research surfaces, not backend integrations for this phase. [CITED: https://support.google.com/google-ads/answer/7337243?hl=en-EN; CITED: https://support.google.com/trends/answer/4359550?hl=en] |
| Canonical keyword inventory | Database / Storage | — | The source of truth should be a structured sheet or CSV that downstream phases can consume. [VERIFIED: `.planning/ROADMAP.md`; ASSUMED] |
| Cluster and intent labeling | Database / Storage | Browser / Client | Labels should live in the dataset, even if a human applies them in a browser spreadsheet UI. [VERIFIED: `.planning/REQUIREMENTS.md`; ASSUMED] |
| Opportunity scoring and cutline decisions | Database / Storage | Browser / Client | Priority logic must be explicit and sortable in the research dataset so planning does not depend on memory or prose. [VERIFIED: `.planning/ROADMAP.md`; ASSUMED] |
| Post-launch validation loop | Browser / Client | Database / Storage | Search Console performance data is reviewed in the browser and exported back into the dataset for future refreshes. [CITED: https://support.google.com/webmasters/answer/7576553?hl=en] |

## Project Constraints (from local instructions)

No `CLAUDE.md` file was found in the project root during this research pass. [VERIFIED: `for f in AGENTS.md CLAUDE.md ...`]  
The available local instruction is `AGENTS.md: Using model and thining way of Claude Opus 4.6`. [VERIFIED: `AGENTS.md`]

## Standard Stack

### Core

| Tool | Version | Purpose | Why Standard |
|------|---------|---------|--------------|
| Google Ads Keyword Planner | Web app, current help docs refreshed/crawled in the last 6 months | Expand seeds, inspect monthly search estimates, filter ideas, and check keyword forecasts. [CITED: https://support.google.com/google-ads/answer/7337243?hl=en-EN] | It is Google’s official keyword discovery surface and supports `Discover new keywords`, filters, website-based seeding, and CSV upload. [CITED: https://support.google.com/google-ads/answer/7337243?hl=en-EN; CITED: https://support.google.com/google-ads/answer/6325025?hl=En&ref_topic=10549743] |
| Google Trends | Web app, current help docs updated/crawled in the last 6 months | Compare term demand, detect rising queries, and check regional skew for Vietnam. [CITED: https://support.google.com/trends/answer/6248105?hl=en] | It supports comparing up to 5 term groups, region filters, related searches, and exportable trend data. [CITED: https://support.google.com/trends/answer/4359550?hl=en; CITED: https://support.google.com/trends/answer/4355000?hl=en-GB; CITED: https://support.google.com/trends/answer/6248105?hl=en] |
| Manual Google SERP review | Search UI, current | Validate real-world intent, title patterns, forum noise, marketplace dominance, and whether a term deserves an article, review, or collection page. [ASSUMED] | Search intent is visible in the actual result set, and Google’s own guidance emphasizes understanding the words users search and organizing content for them rather than chasing mechanical keyword variants. [CITED: https://developers.google.com/search/docs/fundamentals/seo-starter-guide?rd=1&visit_id=638279422995822597-358412331; CITED: https://developers.google.com/search/docs/fundamentals/seo-starter-guide?rd=1&visit_id=638333614595826138-3479662331] |
| Canonical keyword sheet | Google Sheets or equivalent spreadsheet [ASSUMED] | Hold the master dataset for clusters, intents, scores, and phase handoff. [ASSUMED] | A sortable, filterable table is the simplest durable artifact for downstream planning and verification. [ASSUMED] |

### Supporting

| Tool | Version | Purpose | When to Use |
|------|---------|---------|-------------|
| Google Search Console Performance report | Web app, current help docs crawled within 6 months | Validate which queries actually surface pages after launch. [CITED: https://support.google.com/webmasters/answer/7576553?hl=en] | Use after first indexed pages exist; it is not a seed-generation tool for a brand-new site. [CITED: https://support.google.com/webmasters/answer/7576553?hl=en] |
| Local blueprint research | Repo-local research note dated 2026-05-01 | Provide starting hypotheses for silos, seed terms, and page types. [VERIFIED: `.planning/research/vietnam-pet-seo-blueprint.md`] | Use as project context, then verify high-priority directions with current tools before locking decisions. [VERIFIED: `.planning/research/vietnam-pet-seo-blueprint.md`; ASSUMED] |
| Market sizing references (`Statista`, `ECDB`) | Current public market pages surfaced in this session | Sanity-check whether the niche has enough commercial depth to justify content-commerce work. [CITED: https://www.statista.com/outlook/cmo/food/pet-food/vietnam; CITED: https://ecommercedb.com/markets/vn/cat-supplies; CITED: https://ecommercedb.com/markets/vn/dog-supplies] | Use for directional prioritization, not for per-keyword decisions. [ASSUMED] |

### Alternatives Considered

| Instead of | Could Use | Tradeoff |
|------------|-----------|----------|
| Keyword Planner | Paid SEO suites such as Ahrefs/Semrush [ASSUMED] | Paid suites can add competitive SEO views, but they are not required to satisfy this phase if the plan stays focused on Google-first directional research. [ASSUMED] |
| Canonical spreadsheet | Freeform prose doc | Prose is easier to read but worse for sorting, deduping, and handing off to Phase 2/3. [ASSUMED] |
| Trends + Planner + SERP triage | Volume-only keyword list | A volume-only list will miss monetization intent, seasonality, and page-type fit. [CITED: https://support.google.com/trends/answer/4355000?hl=en-GB; VERIFIED: `.planning/ROADMAP.md`; ASSUMED] |

**Installation:**
```bash
# No package install required for the recommended research stack.
# Required access is browser-based; Keyword Planner needs a Google Ads account with billing completed.
```

**Version verification:** The recommended core tools are hosted Google products rather than installable libraries, so semver verification does not apply. Current capability checks in this session were verified against official help pages surfaced from Google domains, each crawled or published within roughly the last 3-6 months. [CITED: https://support.google.com/google-ads/answer/7337243?hl=en-EN; CITED: https://support.google.com/trends/answer/6248105?hl=en; CITED: https://support.google.com/webmasters/answer/7576553?hl=en]

## Architecture Patterns

### System Architecture Diagram

```text
Market signals / customer pains / marketplace patterns
                    |
                    v
            Seed keyword list
                    |
                    v
      Google Ads Keyword Planner expansion
        |                         |
        |                         v
        |                 Search estimates / filters
        v
 Google Trends compare + related/rising queries
        |
        v
   Manual SERP review in Vietnam locale
        |
        v
 Canonical keyword sheet
        |
        +--> Cluster labels (silo / subtopic / dog-cat)
        +--> Intent labels (info / commercial / transactional)
        +--> Opportunity scores (traffic / monetization / difficulty)
        |
        v
 Final priority 50 + reserve backlog
        |
        v
 Phase 2 IA inputs / Phase 3 content-plan inputs
```

### Recommended Project Structure

```text
.planning/
├── research/                         # Raw market notes and external research snapshots
├── phases/01-market-keyword-research/
│   ├── 01-RESEARCH.md                # Planner-facing implementation research
│   ├── 01-keyword-master.csv         # Canonical export of the keyword dataset [ASSUMED]
│   └── 01-serp-notes.md              # SERP intent notes and edge cases [ASSUMED]
└── phases/02-information-architecture/ # Consumes clusters and priorities next
```

### Pattern 1: Expand From Problems, Not Just Head Terms

**What:** Start with real pet-owner problems and product categories, then expand with `Keyword Planner`, `Trends`, and manual SERP review. [CITED: https://support.google.com/google-ads/answer/9247190?hl=en-EN; CITED: https://support.google.com/trends/answer/6248105?hl=en; ASSUMED]  
**When to use:** For every silo, especially on a new site with zero authority where long-tail specificity matters more than vanity head terms. [VERIFIED: `.planning/PROJECT.md`; ASSUMED]

**Example:**
```text
Seed problem: "meo bo an"
-> Keyword Planner expansions
-> Trends related/rising searches in Vietnam
-> SERP review: guides? product pages? forums? videos?
-> Final cluster:
   - informational: meo bo an nen cho an gi
   - commercial: pate cho meo tang can
   - transactional bridge: gel dinh duong cho meo moi om day
```

### Pattern 2: Dual-Track Scoring

**What:** Score each keyword on two axes: `traffic/trust opportunity` and `monetization opportunity`. [VERIFIED: `.planning/ROADMAP.md`; ASSUMED]  
**When to use:** Always, because this site is explicitly not a pure blog. [VERIFIED: `.planning/PROJECT.md`]

**Example:**
```text
Informational trust query:
  "cach day cho di ve sinh dung cho"
  Traffic score: high
  Monetization score: medium
  Best page type: guide + internal links to pads, cleaners, treats

Buyer query:
  "cat ve sinh cho meo loai nao tot"
  Traffic score: medium
  Monetization score: high
  Best page type: comparison / review / collection
```

### Pattern 3: Trust Gate for Health-Adjacent Topics

**What:** Health-related pet queries should be researched and planned with stronger source quality, clearer author/reviewer expectations, and a `when to see a vet` boundary. [VERIFIED: `.planning/PROJECT.md`; CITED: https://developers.google.com/search/docs/fundamentals/creating-helpful-content]  
**When to use:** Any keyword touching symptoms, treatment, supplements, or products that imply medical outcomes. [VERIFIED: `.planning/research/vietnam-pet-seo-blueprint.md`; VERIFIED: `.planning/PROJECT.md`]

**Example:**
```text
Allowed Phase 1 keyword:
  "cho bi non vang phai lam sao"

Required planning note:
  - informational first
  - include escalation trigger to vet
  - avoid framing as definitive diagnosis
  - commerce links only where they support the guidance
```

### Anti-Patterns to Avoid

- **Volume-only prioritization:** Trends is relative, and Keyword Planner is built for Search campaigns, so volume alone is not enough to choose the work. [CITED: https://support.google.com/trends/answer/4355212?hl=en; CITED: https://support.google.com/google-ads/answer/7337243?hl=en-EN]
- **Clustering by article idea instead of user problem:** Phase 2 needs reusable topic clusters, not a random list of post titles. [VERIFIED: `.planning/ROADMAP.md`; ASSUMED]
- **Treating pet health content like normal affiliate content:** Google’s people-first and E-E-A-T guidance makes this a trust-sensitive area. [CITED: https://developers.google.com/search/docs/fundamentals/creating-helpful-content]
- **Expanding beyond dogs/cats too early:** That would conflict with explicit project scope and dilute topical authority. [VERIFIED: `.planning/PROJECT.md`; VERIFIED: `.planning/REQUIREMENTS.md`]

## Don't Hand-Roll

| Problem | Don't Build | Use Instead | Why |
|---------|-------------|-------------|-----|
| Keyword idea generation | A custom keyword suggestion method based only on intuition | Google Ads Keyword Planner | It already supports keyword seeding from terms, sites, filters, and CSV lists. [CITED: https://support.google.com/google-ads/answer/7337243?hl=en-EN] |
| Trend normalization | A homemade demand trend index | Google Trends | Trends already handles interest-over-time, related searches, rising searches, and regional views. [CITED: https://support.google.com/trends/answer/6248105?hl=en; CITED: https://support.google.com/trends/answer/4355000?hl=en-GB; CITED: https://support.google.com/trends/answer/4355212?hl=en] |
| Post-launch query validation | Manual rank-check memory | Search Console Performance report | Search Console exposes clicks, impressions, CTR, position, and top queries for the site. [CITED: https://support.google.com/webmasters/answer/7576553?hl=en] |
| Final prioritization rationale | Unstructured discussion notes | Explicit spreadsheet columns and scores | Downstream phases need sortable, auditable decisions rather than prose memory. [ASSUMED] |

**Key insight:** The difficult part of this phase is not “finding keywords”; it is creating a decision system that distinguishes `publish for authority`, `publish for revenue`, and `ignore for now`. [VERIFIED: `.planning/ROADMAP.md`; ASSUMED]

## Common Pitfalls

### Pitfall 1: Treating Google Trends as Absolute Volume

**What goes wrong:** The team mistakes relative popularity for exact demand and over-commits to terms that only look large inside a comparison set. [CITED: https://support.google.com/trends/answer/4355212?hl=en]  
**Why it happens:** Google Trends normalizes term popularity relative to all Google searches in a location and time window. [CITED: https://support.google.com/trends/answer/4355212?hl=en]  
**How to avoid:** Use Trends for direction, seasonality, and relative comparisons; use Planner and SERP review for the rest of the decision. [CITED: https://support.google.com/google-ads/answer/7337243?hl=en-EN; ASSUMED]  
**Warning signs:** Priorities are justified with screenshots of Trends graphs but no intent notes or cluster scores. [ASSUMED]

### Pitfall 2: Letting Keyword Planner Pollute the List

**What goes wrong:** The team exports a large list of loosely related ad terms and mistakes breadth for quality. [CITED: https://support.google.com/google-ads/answer/6325025?hl=En&ref_topic=10549743; ASSUMED]  
**Why it happens:** Planner supports broad discovery and needs filters, categories, and website constraints to narrow relevance. [CITED: https://support.google.com/google-ads/answer/7337243?hl=en-EN; CITED: https://support.google.com/google-ads/answer/6325025?hl=En&ref_topic=10549743]  
**How to avoid:** Seed with specific problem/product phrases, use filters, and remove clusters that do not map to the four planned silos. [CITED: https://support.google.com/google-ads/answer/9247190?hl=en-EN; VERIFIED: `.planning/PROJECT.md`; ASSUMED]  
**Warning signs:** The sheet fills with generic “pet shop” or irrelevant brand terms that do not support Phase 2 IA. [ASSUMED]

### Pitfall 3: Missing Intent Splits Inside a Single Topic

**What goes wrong:** Informational, comparison, and transactional queries get merged into one article plan. [VERIFIED: `.planning/ROADMAP.md`; ASSUMED]  
**Why it happens:** Teams cluster by noun phrase rather than by user job and SERP pattern. [ASSUMED]  
**How to avoid:** Force an `intent` column and a `best page type` column for every keyword. [VERIFIED: `.planning/REQUIREMENTS.md`; ASSUMED]  
**Warning signs:** A single cluster tries to serve guide, review, and collection intent with one page. [ASSUMED]

### Pitfall 4: Underestimating Trust Requirements on Health Queries

**What goes wrong:** Symptom and treatment keywords get planned like normal affiliate pages and later become hard to publish safely. [VERIFIED: `.planning/PROJECT.md`; CITED: https://developers.google.com/search/docs/fundamentals/creating-helpful-content]  
**Why it happens:** Health-adjacent pet topics sit closer to YMYL-style trust expectations than accessory content. [CITED: https://developers.google.com/search/docs/fundamentals/creating-helpful-content]  
**How to avoid:** Mark these clusters with a `trust gate`, require stronger sources, and attach a vet-escalation note at research time. [VERIFIED: `.planning/PROJECT.md`; ASSUMED]  
**Warning signs:** The keyword sheet lacks any distinction between `cat litter` and `vomiting/diarrhea` topics. [ASSUMED]

## Code Examples

Verified patterns from official sources:

### Keyword Planner CSV Input Shape
```csv
Keyword
cat ve sinh cho meo
pate cho meo tang can
treat huan luyen cho cho
```
Source: `Keyword Planner -> Get search volume and forecasts` supports CSV upload with a single `Keyword` column. [CITED: https://support.google.com/google-ads/answer/7337243?hl=en-EN]

### Canonical Keyword Sheet Schema
```csv
keyword,animal,silo,subtopic,intent,best_page_type,planner_signal,trend_signal,serp_pattern,traffic_score,monetization_score,difficulty_score,priority_tier,notes
"cat ve sinh cho meo loai nao tot",cat,phu-kien,ve-sinh,transactional,comparison,high,stable,marketplace-heavy,3,3,2,P1,"core money page candidate"
"cach day cho di ve sinh dung cho",dog,huan-luyen,ve-sinh,informational,guide,medium,stable,guide/forum mix,3,2,2,P1,"bridge to pads and cleaners"
```
Source: Recommended project schema for this phase. [ASSUMED]

### Simple Priority Formula
```text
priority_score =
  (traffic_score * 0.35) +
  (monetization_score * 0.40) +
  (trend_signal_score * 0.15) -
  (difficulty_score * 0.10)
```
Source: Suggested scoring heuristic for planning, not an official standard. [ASSUMED]

## State of the Art

| Old Approach | Current Approach | When Changed | Impact |
|--------------|------------------|--------------|--------|
| Make a keyword list from head terms only | Start from user problems, then validate with keyword tools and SERP intent | Current Google help and Search Central guidance emphasize customer language, helpful content, and real query behavior. [CITED: https://support.google.com/google-ads/answer/9247190?hl=en-EN; CITED: https://developers.google.com/search/docs/fundamentals/seo-starter-guide?rd=1&visit_id=638333614595826138-3479662331] | Better fit for a new site chasing long-tail wins. [VERIFIED: `.planning/PROJECT.md`; ASSUMED] |
| Treat every keyword variant as separate must-build content | Expect user query variation and cluster semantically related terms | Google states you do not need to anticipate every variation because language matching is sophisticated. [CITED: https://developers.google.com/search/docs/fundamentals/seo-starter-guide?rd=1&visit_id=638333614595826138-3479662331] | Fewer duplicate articles and cleaner silo design. [ASSUMED] |
| Use `meta keywords` and exact-match stuffing as SEO levers | Focus on helpful content, descriptive titles, clear URLs, and useful grouping | Google’s starter guide says Google Search does not use the keywords meta tag and warns against keyword stuffing. [CITED: https://developers.google.com/search/docs/fundamentals/seo-starter-guide?rd=1&visit_id=638279422995822597-358412331] | Phase 1 should not optimize for obsolete ranking myths. [CITED: https://developers.google.com/search/docs/fundamentals/seo-starter-guide?rd=1&visit_id=638279422995822597-358412331] |

**Deprecated/outdated:**
- `Meta keywords` as a ranking tactic are outdated for Google Search. [CITED: https://developers.google.com/search/docs/fundamentals/seo-starter-guide?rd=1&visit_id=638279422995822597-358412331]
- Pure “write for search engines first” content strategy is directly counter to current people-first guidance. [CITED: https://developers.google.com/search/docs/fundamentals/creating-helpful-content]

## Assumptions Log

| # | Claim | Section | Risk if Wrong |
|---|-------|---------|---------------|
| A1 | A spreadsheet should be the canonical source of truth for the keyword dataset. | Standard Stack / Architecture Patterns | Low; another tabular tool could substitute with minimal change. |
| A2 | Manual Google SERP review is required as a core planning input even though no official doc mandates a fixed SERP-review ritual. | Standard Stack | Medium; without it, intent classification quality will likely drop. |
| A3 | The priority formula weights should bias monetization slightly above traffic for this site. | Code Examples | Medium; wrong weights can skew the final 50. |
| A4 | The phase should generate a larger raw universe and then prune to a final priority 50. | Phase Requirements | Low; the exact raw count can change without harming the plan. |
| A5 | A separate `trust gate` label is the best operational way to manage pet-health keywords. | Architecture Patterns / Pitfalls | Medium; another governance mechanism could work. |

## Open Questions

1. **Will the team have Keyword Planner access with Google Ads billing completed?**
   - What we know: Google requires billing information to access basic Keyword Planner features like new keyword ideas. [CITED: https://support.google.com/google-ads/answer/7337243?hl=en-EN]
   - What's unclear: Whether that account access already exists for this project. [ASSUMED]
   - Recommendation: Plan a fallback path (`Trends + SERP + local blueprint`) but treat it as lower-confidence research if billing access is unavailable. [ASSUMED]

2. **Should commercial priority prefer affiliate-first or dropship-first products in Phase 1 scoring?**
   - What we know: The project wants early monetization through affiliate and dropshipping before private label. [VERIFIED: `.planning/PROJECT.md`; VERIFIED: `.planning/ROADMAP.md`]
   - What's unclear: Which offer model has better local sourceability for the initial product clusters. [ASSUMED]
   - Recommendation: Add a `sourceability` column to the keyword sheet during scoring so product intent is not judged only by search demand. [ASSUMED]

3. **How much health content is acceptable in the initial content set?**
   - What we know: Deep veterinary treatment content is out of scope, but basic guidance with disclaimers is allowed. [VERIFIED: `.planning/PROJECT.md`; VERIFIED: `.planning/REQUIREMENTS.md`]
   - What's unclear: Whether a vet reviewer will be available later, which changes how aggressively health keywords should be prioritized. [ASSUMED]
   - Recommendation: Keep health keywords in the dataset, but downgrade publication priority unless they can be framed safely as symptom triage and product-support content. [ASSUMED]

## Environment Availability

| Dependency | Required By | Available | Version | Fallback |
|------------|------------|-----------|---------|----------|
| Modern web browser | All research tasks | Unknown in this session; assumed yes for project work [ASSUMED] | — | None practical |
| Google Trends | Trend and region validation | Public web access, account not required by docs cited here [CITED: https://support.google.com/trends/answer/6248105?hl=en] | Web app | Manual SERP trend observation, lower confidence |
| Google Ads account with billing completed | Keyword Planner discovery and forecasts | Unknown account status [ASSUMED] | Web app | `Trends + SERP + blueprint`, lower confidence |
| Spreadsheet tool | Canonical dataset management | Unknown preference/status [ASSUMED] | — | CSV files in repo |
| Google Search Console | Post-launch validation loop | Not available until a site/property exists. [CITED: https://support.google.com/webmasters/answer/7576553?hl=en] | Web app | None equivalent from first-party Google data |

**Missing dependencies with no fallback:**
- None for planning the phase itself. [ASSUMED]

**Missing dependencies with fallback:**
- `Google Ads billing access` may be missing; Phase 1 can still be planned and partly executed, but keyword confidence will be lower without Planner data. [CITED: https://support.google.com/google-ads/answer/7337243?hl=en-EN; ASSUMED]

## Validation Architecture

### Test Framework

| Property | Value |
|----------|-------|
| Framework | None detected; this is a research-artifact phase, not a code test phase. [VERIFIED: `rg --files -g 'package.json' ...` returned no matches; ASSUMED] |
| Config file | None detected. [VERIFIED: `rg --files -g 'package.json' ...` returned no matches] |
| Quick run command | `none — manual artifact review` [ASSUMED] |
| Full suite command | `none — manual artifact review` [ASSUMED] |

### Phase Requirements → Test Map

| Req ID | Behavior | Test Type | Automated Command | File Exists? |
|--------|----------|-----------|-------------------|-------------|
| KEY-01 | Final artifact contains at least 50 priority Vietnam pet keywords | manual review | `none` | ❌ research artifact not yet created [ASSUMED] |
| KEY-02 | Each keyword has cluster and intent labels | manual review | `none` | ❌ research artifact not yet created [ASSUMED] |
| KEY-03 | Final set includes both early informational and transactional/commercial queries | manual review | `none` | ❌ research artifact not yet created [ASSUMED] |

### Sampling Rate

- **Per task commit:** Manual check that the keyword sheet still sorts and filters cleanly. [ASSUMED]
- **Per wave merge:** Manual check that each cluster contains both intent labeling and page-type guidance. [ASSUMED]
- **Phase gate:** Manual audit that the final prioritized set satisfies `KEY-01` to `KEY-03`. [VERIFIED: `.planning/REQUIREMENTS.md`; ASSUMED]

### Wave 0 Gaps

- None — automated test infrastructure is not warranted for a documentation-only research phase. [ASSUMED]

## Security Domain

### Applicable ASVS Categories

| ASVS Category | Applies | Standard Control |
|---------------|---------|-----------------|
| V2 Authentication | no | N/A for a research-document phase. [ASSUMED] |
| V3 Session Management | no | N/A for a research-document phase. [ASSUMED] |
| V4 Access Control | no | N/A for a research-document phase. [ASSUMED] |
| V5 Input Validation | no | No application input surface is being built in this phase. [ASSUMED] |
| V6 Cryptography | no | N/A for a research-document phase. [ASSUMED] |

### Known Threat Patterns for this stack

| Pattern | STRIDE | Standard Mitigation |
|---------|--------|---------------------|
| Low-trust symptom/treatment sources influence keyword prioritization | Tampering | Mark health-adjacent clusters with a trust gate and require stronger sourcing before publication planning. [VERIFIED: `.planning/PROJECT.md`; CITED: https://developers.google.com/search/docs/fundamentals/creating-helpful-content; ASSUMED] |
| Commerce bias overrides people-first usefulness | Tampering | Keep separate `traffic/trust` and `monetization` scores so buyer keywords do not erase user-help value. [CITED: https://developers.google.com/search/docs/fundamentals/creating-helpful-content; ASSUMED] |
| Source notes are lost between phases | Repudiation | Store citations and SERP notes next to the canonical dataset rather than only in prose summaries. [ASSUMED] |

## Sources

### Primary (HIGH confidence)

- Google Ads Help: `Use Keyword Planner` - checked access prerequisites, keyword discovery flow, CSV upload, and forecasts. [CITED: https://support.google.com/google-ads/answer/7337243?hl=en-EN]
- Google Ads Help: `Refine your new keywords in Keyword Planner` - checked filters and category refinement. [CITED: https://support.google.com/google-ads/answer/6325025?hl=En&ref_topic=10549743]
- Google Ads Help: `Best practices for finding new keywords` - checked seeding advice and specificity guidance. [CITED: https://support.google.com/google-ads/answer/9247190?hl=en-EN]
- Google Trends Help: `Get started with Google Trends` - checked capabilities and export support. [CITED: https://support.google.com/trends/answer/6248105?hl=en]
- Google Trends Help: `Compare Trends search terms` - checked compare limits, term/topic behavior, and region/time comparisons. [CITED: https://support.google.com/trends/answer/4359550?hl=en]
- Google Trends Help: `Explore results by region` and `Find related searches` - checked relative popularity and rising-search behavior. [CITED: https://support.google.com/trends/answer/4355212?hl=en; CITED: https://support.google.com/trends/answer/4355000?hl=en-GB]
- Google Search Console Help: `Performance report (Search results)` - checked query, clicks, impressions, CTR, position, export, and privacy limits. [CITED: https://support.google.com/webmasters/answer/7576553?hl=en]
- Google Search Central: `SEO Starter Guide` and `Creating helpful, reliable, people-first content` - checked current Google guidance on helpful content, titles, URLs, meta keywords, and trust-sensitive topics. [CITED: https://developers.google.com/search/docs/fundamentals/seo-starter-guide?rd=1&visit_id=638279422995822597-358412331; CITED: https://developers.google.com/search/docs/fundamentals/seo-starter-guide?rd=1&visit_id=638333614595826138-3479662331; CITED: https://developers.google.com/search/docs/fundamentals/creating-helpful-content]

### Secondary (MEDIUM confidence)

- Statista `Pet Food - Vietnam` - checked directional market size and growth context. [CITED: https://www.statista.com/outlook/cmo/food/pet-food/vietnam]
- ECDB `Cat Supplies` and `Dog Supplies` in Vietnam - checked directional eCommerce category depth. [CITED: https://ecommercedb.com/markets/vn/cat-supplies; CITED: https://ecommercedb.com/markets/vn/dog-supplies]

### Tertiary (LOW confidence)

- Local blueprint `.planning/research/vietnam-pet-seo-blueprint.md` - useful as project context, but its market claims were not independently re-verified line by line in this session. [VERIFIED: `.planning/research/vietnam-pet-seo-blueprint.md`]

## Metadata

**Confidence breakdown:**
- Standard stack: HIGH - the core toolchain is based on current first-party Google docs. [CITED: https://support.google.com/google-ads/answer/7337243?hl=en-EN; CITED: https://support.google.com/trends/answer/6248105?hl=en; CITED: https://support.google.com/webmasters/answer/7576553?hl=en]
- Architecture: MEDIUM - the workflow and tier mapping are solid, but the scoring system and artifact shape are still partly design choices. [ASSUMED]
- Pitfalls: MEDIUM - major failure modes are well-supported, but some operational warning signs are inferred from practice rather than official docs. [ASSUMED]

**Research date:** 2026-05-01  
**Valid until:** 2026-05-31 for tooling/process guidance; re-check market-size sources sooner if they become decision-critical. [ASSUMED]
