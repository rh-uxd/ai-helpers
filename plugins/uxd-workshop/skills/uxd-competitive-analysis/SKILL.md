---
name: uxd-competitive-analysis
version: 0.1.0
description: >
  Conduct a structured competitive UX analysis across four research lenses
  (internal signals, external reviews, product documentation, issue tracking)
  with built-in source quality evaluation. Produces findings organized by
  problem area, with a source quality ledger and triage guidance for escalation
  to UXR researchers. Use when scoping competitor positioning for a design
  decision or product strategy.
disable-model-invocation: true
---

# Competitive UX Analysis

Run a competitive analysis using publicly available information and internal signals.
Every source is evaluated for quality before its evidence enters the analysis. Produces
a findings report organized by problem area, with a source quality ledger documenting
what was considered and why.

## Prerequisites

- **WebSearch** and **WebFetch** tools (required for external source collection)
- **Slack MCP** (optional, only if you want to analyze internal channel mentions)
- **Atlassian MCP** (optional, only if you want to cross-reference Jira issues)

If Slack or Atlassian MCP are not available, the skill will proceed with public sources only.

Before beginning any analysis, read `references/source-quality-framework.md`.
That document defines the four quality dimensions (authenticity, recency, signal depth,
independence), the composite scoring method, and evaluation patterns for common source
types. Everything in this skill assumes familiarity with that framework.

## Step 1: Scope the Analysis & Determine UXR Involvement

Collect these inputs from the user before doing any research.

### Triage: When to Involve UXR Researchers

Before you proceed with self-service analysis, evaluate whether this warrants direct
UXR involvement:

**Involve UXR if:**
- The analysis will directly inform a product design decision (not just exploratory learning)
- Internal signals are conflicting or sparse (self-service research alone won't resolve)
- The user has direct access to competitor product data or customer accounts
- Timeline is less than 2 weeks and comprehensive findings are required
- The competitor is a major threat in active sales cycles (field input is critical)
- The analysis crosses multiple problem areas requiring deep synthesis

**Self-service skill is appropriate if:**
- The analysis is exploratory or for contextual learning
- Scope is narrow (1-2 problem areas) and well-defined
- Timeline is flexible (self-service takes 1-2 weeks)
- Internal signals are strong enough to triangulate findings
- The user wants to scope before requesting formal UXR engagement

**Recommendation:** If unsure, suggest 15 minutes with a UXR researcher to scope together
and determine the right approach. Self-service research can always be handed off for
deeper validation later.

---

### Required Inputs

1. **Research question** — what does the user want to learn? Frame it as a question.
   Examples: "How does [Competitor]'s multi-cluster UX compare to ours?" or "How are
   competitors handling AI-assisted troubleshooting?"

2. **Competitors** — who is in scope?
   - **Single-competitor mode:** one named competitor for a deep dive.
   - **Landscape mode:** multiple competitors (or "the market") for a comparative view
     on a specific problem.

3. **Problem areas** (1-3) — what specific product problems, features, or experience
   areas should the analysis focus on? If the user gives a broad request ("tell me
   everything about [Competitor]"), push back and narrow to specific problem areas.

4. **Audience** — who will consume this? (designers, PMs, engineering leads, execs,
   field teams). This determines depth and framing.

### Optional Inputs

5. **Internal data sources** — Slack channels, CRM notes, call transcripts, or other
   internal sources with competitor mentions. Get channel names/IDs or file paths.
   The analysis does not depend on these — they enrich findings when available.

6. **Cross-cutting question** — a strategic question that spans all problem areas.
   Examples: "Where can we differentiate?" or "What do users expect as table stakes?"

7. **Additional external sources** — specific sources the user wants checked beyond
   the standard menu. URLs, site names, or source types. These go through the same
   quality evaluation as any ad hoc source.

8. **Known context** — anything the user already knows that should inform the research.
   Prior analyses, field team intel, customer feedback already in hand.

---

## Step 2: Build the Research Plan

Create `research-plan.md` in the output directory:

```markdown
# Competitive Analysis: [Research Question]

## Purpose
[One paragraph: what this analysis will inform and why it matters now]

## Mode
[Single-competitor | Landscape]

## Competitors in Scope
[List with the specific products/features relevant to the problem areas]

## Problem Areas
### 1. [Name]
[Research question for this area]

### 2. [Name]
[Research question for this area]

### Cross-cutting: [Strategic Question] (if applicable)

## Audience
[Who consumes this and what they need from it]

## Source Plan

### Standard menu (automated)
[List which sources from the standard menu will be checked, per the
accessibility map in source-quality-framework.md]

### Search-indexed excerpts
[Which blocked high-quality sources to target via web search for fragments:
G2, Reddit, Gartner Peer Insights, TrustRadius, Stack Overflow]

### Internal enrichment (if available)
[Slack channels, CRM sources — or "none available"]

### Subscription sources (manual enrichment)
[Any org-subscription sources the user can pull from: Gartner, Forrester,
G2 vendor dashboard — or "none identified"]

## Out of Scope
[What this analysis explicitly does NOT cover]
```

Show the research plan to the user and get explicit approval before executing.

---

## Step 3: Collect Evidence

Research all sources in the source plan. For each source, evaluate quality using
the four dimensions before including any evidence.

### 3a: Standard Menu Sources

Check accessible sources from the standard menu. For each source:

1. Fetch content using the method specified in the standard menu
   (see "Accessible sources" table in `source-quality-framework.md`).
2. Evaluate each piece of content against the four quality dimensions
   (authenticity, recency, signal depth, independence).
3. Score the composite quality rating.
4. Record the evaluation in the source quality ledger (include or exclude with reason).
5. Extract evidence from included sources, organized by problem area.

Consult the standard menu in `source-quality-framework.md` for the full list of
sources, fetch methods, what to look for, and quality notes. Check all sources
that are relevant to the competitors and problem areas in scope.

### 3b: Search-Indexed Excerpts from Blocked Sources

Run targeted web searches designed to surface fragments from blocked
high-quality sources. For each query:

- Target specific blocked sources by including site names in queries
  (e.g., `"openshift" site:reddit.com` or `"rancher" G2 review`)
- Extract whatever fragments appear in search result snippets
- Record in the ledger as "search-indexed excerpt" — score as Medium quality
  maximum, regardless of the source's intrinsic quality
- Use to identify themes and corroborate findings, not to anchor them

### 3c: Internal Enrichment (When Available)

If internal sources were identified in the scope:

1. Search internal channels for competitor mentions relevant to the problem areas.
2. Organize by problem area, not by channel.
3. Quote directly — paraphrase loses signal.
4. Attribute by role, not name (e.g., "field engineer," "account exec").
5. Tag evidence quality:
   - **EQ-1**: Direct customer quote (transcript, email, verbatim in notes)
   - **EQ-2**: Intermediary paraphrase (field rep relaying customer statement)
   - **EQ-3**: Internal discussion (employee opinion or interpretation)

Internal evidence does not go through the four-dimension quality evaluation — it
uses EQ tags instead. But it should still be recorded in the ledger with the EQ tag
as its quality indicator.

### 3d: Ad Hoc Sources

During research, you will encounter references to sources not on the standard menu —
a PeerSpot review mentions a conference talk, a search result links to a YouTube
demo, a comparison article cites a vendor whitepaper, etc.

When you encounter a reference, decide whether to pursue it or log it:

**Pursue it if:**
- It's likely to fill a gap in your evidence for a problem area — you're missing
  a voice, a perspective, or a specific detail that this source could provide.
- It's accessible (you can fetch it).
- You don't already have strong evidence for the claim it would support.

**Log it in unretrieved artifacts if:**
- It's behind a paywall or authentication wall.
- It would be redundant with evidence you already have.
- It's tangential to the problem areas in scope.

For sources you pursue: fetch the content, evaluate it against the four quality
dimensions, record it in the source quality ledger, and include or exclude based
on the composite rating. See the "Evaluating Ad Hoc Sources" section in
`source-quality-framework.md` for typical quality patterns by source type.

---

## Step 4: Synthesize Findings

Work from the collected evidence directly, organized by problem area. Do not
summarize the summaries — go back to the evidence.

### Quantitative Accuracy

When citing a number, percentage, price, or date from a source, copy the exact
value from the source text. Do not round, adjust, or restate in your own words.
Write `"20% of reviewers"` if the source says 20% — never reconstruct it as 22%
or "roughly a fifth." If a number cannot be quoted exactly (e.g., from a
search-indexed snippet that was truncated), attribute the imprecision:
"approximately 20% (per truncated search excerpt)."

### What a Finding Is

A finding is an actionable claim about competitive positioning supported by
evidence. It is not a data point, not a quote, not a summary of a source.

### Finding Structure

Each finding must include:

1. **Claim** — one sentence stating the competitive insight.
2. **Problem area** — which problem area this finding addresses.
3. **Evidence** — specific evidence supporting the claim, with source attribution
   and quality rating. Must include evidence from at least 2 sources. Single-source
   findings must be flagged as "single-source, lower confidence."
4. **What the competitor provides** — current state of their solution.
5. **The gap or opportunity** — what's unmet, or where we can differentiate.
6. **Recommendation** — what the audience should do with this information.

In landscape mode, findings compare across competitors rather than analyzing one:

1. **Claim** — one sentence stating the competitive pattern or insight.
2. **Problem area** — which problem area this finding addresses.
3. **Evidence** — per-competitor evidence with source attribution and quality rating.
4. **Landscape view** — how competitors compare on this dimension.
5. **Where we stand** — our position relative to the landscape.
6. **Recommendation** — what the audience should do with this information.

### Finding Count

3-5 core findings for an analysis scoped to 1-3 problem areas. If you have more
than 5, the scope was probably too broad or findings aren't sufficiently
differentiated. Combine or cut.

### Cross-Cutting Observations

In addition to per-problem-area findings, capture (when the evidence supports them):

- **Quality/reliability signals** — evidence of competitor product quality issues
- **Pricing/value perception** — how users perceive competitor pricing
- **Roadmap signals** — where the competitor is investing next (job postings,
  changelogs, conference announcements)
- **Win/loss patterns** — what's causing users to choose or leave the competitor

---

## Step 5: Write the Report

Produce a single analysis report. The report stands alone — a reader should be able
to understand the findings, evaluate the evidence quality, and act on the
recommendations without reading any intermediate research files.

### Report Structure

```markdown
# Competitive Analysis: [Research Question]

**Date:** [date]
**Mode:** [Single-competitor | Landscape]
**Competitors:** [list]
**Problem areas:** [list]
**Audience:** [who]

---

## Key Takeaways

[One-line summary of each finding. The reader should be able to scan this
section and know what the analysis concluded without reading further.]

1. [Finding 1 claim]
2. [Finding 2 claim]
3. [Finding 3 claim]

---

## Findings

### Finding 1: [Claim]

**Problem area:** [name]

[Evidence and analysis — cite sources inline with quality ratings.
E.g., "PeerSpot review (High quality, Nov 2025) describes..."
or "Search-indexed Reddit excerpt (Medium quality): '...'"]

**What [competitor] provides:** [current state]

**Gap / opportunity:** [what's unmet or where we can differentiate]

**Recommendation:** [what to do with this]

---

### Finding 2: [Claim]
[Same structure]

---

## Cross-Cutting Observations
[Quality signals, pricing perception, roadmap signals, win/loss patterns —
only if evidence supports them]

---

## How This Analysis Was Conducted

[2-3 paragraphs: what sources were checked, what was accessible vs. blocked,
what quality thresholds were applied, and what voices are represented vs. missing
in this analysis.]

### Known Blind Spots

[Explicitly state what's missing due to access restrictions or source
availability. E.g., "Reddit discussions and G2 reviews were not directly
accessible. Search-indexed excerpts were used where available but provide
incomplete coverage of user sentiment on these platforms."]

---

## Appendix A: Source Quality Ledger

[Full ledger per the format in source-quality-framework.md — every source
evaluated, with scores and include/exclude decisions]

---

## Appendix B: Unretrieved Artifacts

[References to artifacts encountered during research that could not be
accessed — internal docs, paywalled reports, demo recordings, etc.
These become the backlog for follow-up.]

1. [Artifact name] ([source type], referenced in [where])
2. [Artifact name] ([source type], referenced in [where])
```

---

## Step 6: Review with User

Present the report to the user. Specifically ask:

1. Do the findings match their intuition, or are there surprises?
2. Are there internal signals that contradict or strengthen any finding?
3. Should any finding be investigated further with deeper research?
4. Do they want a slide deck produced from the findings?

---

## Evidence Standards

### Attribution Rules

- External sources: source name, date, hyperlink, quality rating.
  E.g., "(PeerSpot, High quality, Mar 2026, [link])"
- Search-indexed excerpts: mark as search snippet, not direct fetch.
  E.g., "(Reddit excerpt via web search, Medium quality, ~2025)"
- Internal sources: channel name, date, speaker role (not name), EQ tag.
  E.g., "(Slack channel, Jun 2026, field engineer, EQ-2)"
- Competitor product pages: "per [competitor] [page type], accessed [date]"
- Screenshots/demos: "per [source], accessed [date]" — never claim direct
  product access unless you have it

### Source Quality Evaluation

Refer to `source-quality-framework.md` for the four quality dimensions,
composite scoring, and the full accessibility map. That document is the
authoritative reference for quality evaluation.

### Verbatim Numbers

All quantitative claims (percentages, prices, counts, dates) must be copied
verbatim from the source. If you cannot verify the exact value, do not include
the number — describe the pattern qualitatively instead.

### Key Distinctions to Track

Watch for these conflation traps during research:

- **Product lines vs. features** — competitors often have multiple products;
  evidence about one may not apply to the product that actually competes with ours
- **Marketing claims vs. delivered capabilities** — "we do X" on a website is
  different from "users confirm X works" in reviews
- **Free tier vs. paid tier** — reviews and complaints may be about the free
  experience, not the enterprise product
- **Version-specific complaints** — a pain point from v3.x may be resolved in v4.x;
  check recency before including
