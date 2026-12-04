# Source Quality Framework for Competitive UX Analysis

This document defines how to evaluate sources used in competitive analysis, so findings are anchored to credible evidence.

Every source is scored on four quality dimensions, then combined into a composite rating (High / Medium / Low). Every decision to include or exclude a source is recorded in the analysis report's source quality ledger.

## The Four Quality Dimensions

### 1. Authenticity

**Definition:** Is the evidence from a genuine, verifiable source—not fabricated, misattributed, or passing off marketing as fact?

**What to check:**
- Is the source published by the competitor themselves, an independent reviewer, or a third party with reputation at stake?
- If a quote or statistic is attributed, can you trace it back to the original?
- Does the source have editorial standards (G2 verifies reviewer identity; a random blog post does not)?
- Watch for: AI-generated reviews (increasingly common), fake accounts, unattributed "anonymous user" claims, screenshots without context.

**Scoring:**
- **High (3):** Published by the vendor, independent analyst firm (Gartner, Forrester), or reviewer platform with identity verification (G2, PeerSpot). Clear author/publication date.
- **Medium (2):** Community-generated but on a platform with reputation (Reddit, Stack Overflow, GitHub issues). Author identity is public but unverified. Industry press with editorial oversight.
- **Low (1):** Anonymous sources, unattributed blogs, screenshots without provenance, viral social posts, internal chat logs (can't verify independently).

**Example:**
- ✅ **High:** A G2 review by "Sarah M., Product Manager at TechCorp" (verified reviewer, written review visible, rating traceable).
- ⚠️ **Medium:** A Reddit thread where users discuss a competitor's pricing (public forum, but identity unconfirmed).
- ❌ **Low:** A Slack message claiming "everyone says this product is broken" (anonymous, no verification).

---

### 2. Recency

**Definition:** Is the evidence current enough to reflect the competitor's actual state?

**What to check:**
- When was this published or observed?
- Has the competitor released a new version since this evidence was created?
- For product features: are they still offered, or were they deprecated?
- For pricing: has it changed recently?
- For reviews: are they based on the current product or an old version?

**Scoring:**
- **High (3):** Published or last updated within the last 3 months. Latest version of product. Current pricing / roadmap / staffing.
- **Medium (2):** Published within the last 6–12 months. Likely still relevant but check for recent changes (changelog, job postings, press releases).
- **Low (1):** Published more than 12 months ago, or explicitly about an old version. Use only to establish historical patterns, not current state.

**Example:**
- ✅ **High:** A G2 review dated Nov 2026 describing features in the competitor's current version.
- ⚠️ **Medium:** A GitHub issue from 6 months ago about a UX pain point. It *might* still be open, but check the issue status.
- ❌ **Low:** A pricing comparison from 2024. Too old; competitors change pricing frequently. Use search + current source instead.

---

### 3. Signal Depth

**Definition:** How much actionable detail does the source provide? A vague complaint is weaker evidence than a detailed walkthrough.

**What to check:**
- Does it describe *what* the problem is or just say "it's bad"?
- Are there specifics (screenshots, workflows, feature names, counts)?
- Is the author explaining from direct use or just repeating hearsay?
- For reviews: does the reviewer explain the context (company size, use case, tier)?
- For issue trackers: is there a reproducible step-by-step, or just a title?

**Scoring:**
- **High (3):** Specific, detailed evidence. Describes workflows, includes screenshots or code, names features, explains context (company size, tier, duration of use). "Here's what happens when I try to do X: [specific steps]."
- **Medium (2):** Some detail. "The feature is hard to use" with a brief explanation. GitHub issue with a title and one-paragraph description. Reviewer mentions context but not deeply.
- **Low (1):** Vague or single-sentence. "This product is buggy." "Pricing is confusing." No concrete example or reproduction steps. Hearsay ("my colleague tried it").

**Example:**
- ✅ **High:** A GitHub issue: "Multi-cluster navigator crashes with 15+ clusters. Tested on v3.2 with [steps]. Logs attached. Reproducible on 100% of runs."
- ⚠️ **Medium:** A G2 review: "The UI is confusing. Took our team a while to get up to speed."
- ❌ **Low:** A tweet: "This product is a mess 🤦"

---

### 4. Independence

**Definition:** Could the source have bias or motivation to misrepresent the truth?

**What to check:**
- Who published this and what are their incentives?
- Is this marketing material from the vendor (inherently biased toward positivity)?
- Is the reviewer competing with the vendor (potential negative bias)?
- Is this from a customer or partner with financial interest in promoting/criticizing?
- For job postings: is this revealing something the company *intended* to hide, or marketing?

**Scoring:**
- **High (3):** Independent third party with no stake in the outcome. Analyst firm (Gartner, Forrester). Customer review on platform with rep-at-stake (G2, PeerSpot). GitHub issue from a user with no commercial relationship to either product. Media article from established publication.
- **Medium (2):** Some incentive but limited bias. Customer review (slight bias toward their use case, but genuine experience). Developer discussing their own open-source work. Sales/field input (they want to win, but they're not making it up). Competitor's customer posting negatively about competitor.
- **Low (1):** High bias or conflict of interest. Vendor's own marketing materials (press release, website claims). Competitor's marketing (inherently wants to show themselves as better). Employee defending their own product. Paid sponsor post.

**Example:**
- ✅ **High:** A Gartner Peer Insights review from a neutral platform, or a GitHub issue from a random user.
- ⚠️ **Medium:** A LinkedIn post from a sales rep saying "customers keep asking us for X feature that [competitor] doesn't have." (They're motivated to win, but they're not inventing the customer ask.)
- ❌ **Low:** A competitor's product page claiming they're "the leader in X." A job posting by a competing company saying [competitor] is hiring for a remediation team (inferring problems, but selectively presented).

---

## Composite Scoring

The composite score is the **lowest of the four dimensions**. This prevents inflated ratings when one dimension is weak.

**Calculation:**
1. Score each dimension independently (3, 2, or 1).
2. Find the minimum score across all four.
3. That becomes the source's composite rating.

**Example:**
- Authenticity: 3 (G2 verified review)
- Recency: 3 (Nov 2026)
- Signal Depth: 2 (mentions pain point but no specifics)
- Independence: 3 (genuine customer)
- **Composite: 2 (Medium)** — bottlenecked by Signal Depth.

**Rating Tiers:**
- **High:** Composite score of 3 (all four dimensions score 3, or close).
- **Medium:** Composite score of 2 (at least one dimension is 2, none are 1).
- **Low:** Composite score of 1 (at least one dimension scores 1).

---

## Standard Source Menu

This is the reference list of sources to check for every competitive analysis. For each, the table shows:
- **Source name** — what it is
- **Fetch method** — how to access it
- **What to look for** — what evidence this source typically carries
- **Accessibility** — free, paywalled, auth-walled, or search-indexed
- **Quality profile** — typical authenticity, recency, signal depth, independence pattern
- **Gotchas** — common traps when using this source

| Source | Fetch Method | What to Look For | Accessibility | Typical Composite | Gotchas |
|--------|---|---|---|---|---|
| **G2** | WebFetch (public reviews, top-level page) | Competitor's review aggregate scores, review excerpts, reviewer context (company size, tier), feature comparisons. | Free (vendor dashboard paywalled) | Medium–High (3–2: auth ✓, recency ✓, signal varies, independence ✓) | Fake reviews exist. Check reviewer activity history. Free-tier reviews may not reflect enterprise product. Ratings are averages; drill into specific reviews. |
| **PeerSpot** | WebFetch (public reviews) | Similar to G2: aggregate scores, reviewer roles, detailed reviews with context. | Free | Medium–High (3–2) | Smaller user base than G2. Check recent review date. Reviewer anonymity option means some low auth. |
| **Gartner Peer Insights** | Search-indexed excerpts only (site behind auth) | Competitor rankings, review frequency, typical pain points. | Paywalled (search-indexed only) | Medium (2: depth limited, recency OK if recent snippet) | Only access via search snippet. Full reviews behind auth. Use to identify themes; don't anchor findings to snippets alone. |
| **TrustRadius** | Search-indexed excerpts only | Pricing reviews, ease-of-use ratings, TCO discussions. | Paywalled (search-indexed only) | Medium (2) | Pricing-focused; less operational detail than G2. Search snippets truncated. |
| **Reddit** | WebFetch (subreddits for the product/problem area) | Raw user pain points, workarounds, feature requests, frustration with pricing/UX. No editorial filter. | Free (blocked by site config—use search-indexed excerpts) | Medium (2: auth medium, recency OK if recent thread, signal high, independence high) | Requires subreddit selection (pick ones relevant to problem area). Anonymous posts; identity unverified. Upvotes indicate community agreement. Old threads (1+ year) less relevant. Moderated subreddits filter spam. |
| **GitHub** | WebFetch (issues, discussions, pull requests) | Bug reports, feature requests, unmet user demands, code quality signals, project activity. | Free | Medium–High (2–3: depends on issue detail and repo activity) | Filter by recent issues + comments. Closed ≠ resolved (may be "not planned"). Read issue description + comments for depth. Stale repos indicate abandoned projects. |
| **Stack Overflow** | WebFetch + search-indexed excerpts | Integration pain points, how-to challenges, API confusion, documentation gaps. | Free | Medium (2: auth OK, recency varies, signal medium, independence high) | Search for product+pain point. High-upvoted answers indicate common friction. Accepted answer ≠ only answer; read comments. Old posts (5+ years) may reference deprecated APIs. |
| **YouTube** | WebFetch (product demos, tutorials, reviews) | Live product walkthrough, UX flow, features in action, unscripted user reactions (demos by third parties). | Free | Medium (2: auth depends on creator, recency varies, signal high, independence varies) | Third-party demos more independent than vendor demos. Check video date and product version. Skip vendor marketing videos; prefer user/reviewer uploads. Comment sections reveal friction. |
| **Company docs / website** | WebFetch (product pages, feature docs, pricing page, roadmap if public) | Feature availability, official pricing, public roadmap direction, positioning claims. | Free | Low–Medium (1–2: high auth, recency varies, signal varies, independence LOW) | Vendor's own claims; take with grain of salt. Marketing ≠ reality. Screenshots may be outdated. Pricing pages change; note access date. Roadmap is aspirational, not guaranteed. Use to establish *claimed* features, then verify in reviews/issues. |
| **Job postings** | WebFetch (LinkedIn, Glassdoor, company careers page) | Skill gaps, hiring focus (reveals where company is investing), team size trends, work environment signals (from Glassdoor reviews). | Free | Low–Medium (1–2: auth OK, recency high, signal medium, independence medium) | Hiring is forward-looking, not current-state. "We're hiring for X" = company thinks X is important, not necessarily that X is broken. Glassdoor reviews are self-selected (happy/angry employees more likely to post). |
| **Press releases / news** | WebFetch (company newsroom, TechCrunch, Venturebeat, industry press) | Product launches, partnerships, funding, leadership changes, acquisitions (can indicate strategy shifts). | Free | Low–Medium (1–2: news org auth OK, company releases low independence, recency high, signal varies) | Company releases are marketing. Industry press more credible but selective. Major announcements only; miss incremental changes. Use to establish timeline/context. |
| **Twitter / X** | Search-indexed snippets | User sentiment, bug complaints, feature requests, viral frustration. Unfiltered. | Free (search-indexed, not direct API) | Low (1: auth LOW, recency OK, signal LOW, independence OK) | Viral posts don't mean common problem. Character limit means vague. Use to identify themes, not to anchor findings. |
| **Slack (internal)** | Slack MCP (if available) | Competitor mentions in sales conversations, field team observations, internal customer feedback, win/loss commentary. | Internal only | Medium–High (variable: auth OK, recency OK, signal varies, independence LOW) | Internal bias (employees motivated by own product success). Use EQ tags (EQ-1 direct quote, EQ-2 paraphrase, EQ-3 opinion). Requires Slack MCP access. |
| **CRM / sales records (internal)** | CRM API or export (if available) | Win/loss reasons, deal-stage stalls, customer-stated pain points with competitor. | Internal only | Medium (2: auth medium, recency OK, signal medium, independence LOW) | Sales bias (rep's framing, not customer's words). Best when quote is direct customer input. Requires organization's CRM access. |

---

## Quality Evaluation Patterns by Source Type

### Review Platforms (G2, PeerSpot, etc.)

**High-quality review:** "We evaluated both Rancher and OpenShift for multi-cluster management. Our use case: 25 clusters across 3 regions, 50 DevOps engineers. Rancher's strength is the unified console—single login, one view across all clusters. OpenShift required multiple logins and separate dashboards. We chose Rancher because of this. Limitation: Rancher's alert routing isn't as fine-grained as OpenShift. Rating: 4/5. Would recommend for mid-scale operations."

**Why High:**
- Authenticity: Verified reviewer (G2 platform)
- Recency: Current version referenced
- Signal Depth: Specific use case (25 clusters, 3 regions, 50 engineers), concrete features (unified console vs. multiple logins)
- Independence: Customer made a decision based on this feature
- **Composite: 3 (High)**

**Low-quality review:** "Great product. Easy to use. Would buy again." (No context, no specifics, vague praise.)

**Why Low:**
- Signal Depth: 1 (no detail)
- Composite: 1

---

### GitHub Issues

**High-quality issue:** "Multi-cluster navigator crashes when managing 15+ clusters. Reproduced on v3.2 and v3.1. Steps: (1) Add 15 clusters. (2) Click 'All Clusters' view. (3) Try to scroll. Result: immediate crash. Logs attached. Environment: 8GB RAM, Chrome 120. Affects 10+ users per this thread."

**Why High:**
- Authenticity: Bug report on official repo (high)
- Recency: Version specified, recent comments (medium-high)
- Signal Depth: Exact steps, environment, impact scope (high)
- Independence: Bug reporter has no stake in exaggerating
- **Composite: 3 (High)**

**Medium-quality issue:** "Navigator is slow with many clusters. Needs optimization." (No steps, no version, no detail.)

**Why Medium:**
- Signal Depth: 2 (vague complaint)
- Composite: 2

---

### Internal Evidence (Slack, CRM)

Internal evidence doesn't go through the four-dimension scoring. Instead, tag it:

- **EQ-1 (Direct quote):** "Customer said in a call: 'We switched to Rancher because OpenShift's console requires three separate dashboards.'" (Direct customer voice, in writing.)
- **EQ-2 (Intermediary paraphrase):** "Sales rep relayed: customer complained that pricing isn't transparent." (Second-hand, but from someone who talked to the customer.)
- **EQ-3 (Internal discussion):** "During standup, our PM said customers keep asking for X." (Internal opinion; not direct customer input.)

**When to include internal evidence:**
- EQ-1: Always. Direct customer quotes are gold.
- EQ-2: When no direct quote is available, and the intermediary is credible.
- EQ-3: Sparingly. Use to flag "this is a live pain point we're hearing" but don't anchor findings to EQ-3 alone.

---

## Accessibility Map: Blocked vs. Searchable Sources

Some sources are behind paywalls or authentication walls. For these, use **search-indexed excerpts** (snippets from web search results) as a workaround.

| Source | Accessibility | Workaround | Quality When Search-Indexed |
|---|---|---|---|
| **G2 vendor dashboard** | Paywalled (requires vendor login) | Search for "[Competitor] G2 reviews" to surface snippets | Medium (2) — snippet-sized, recency OK if recent snippet |
| **Gartner Peer Insights** | Paywalled (requires subscription) | Search for "[Competitor] Gartner Peer Insights" | Medium (2) — truncated; use to identify themes |
| **TrustRadius** | Paywalled (requires subscription) | Search for "[Competitor] TrustRadius" | Medium (2) |
| **Reddit** (sometimes) | Paywalled behind "new Reddit" for some | Search for "[Competitor] site:reddit.com [problem area]" | Medium (2) — full snippets usually available via search |
| **Internal company docs** | Usually behind VPN | N/A — only accessible with auth | High if accessed directly (3); skip if no access |

**Search-indexed excerpts are always scored as Medium maximum** (even if the source is High quality) because:
- Snippets are truncated (lose context).
- You're reading search engine summaries, not the full source.
- Recency is guessed from snippet date, not verified.

**Example:** Searching "Rancher Gartner" returns a snippet: "Rancher is strong on multi-cluster, weak on alerting (Gartner 2026)." You can note this as "Medium (search-indexed excerpt)" and use it to validate a theme, but don't anchor a finding to this snippet alone.

---

## Evaluating Ad Hoc Sources

During research, you'll encounter references to sources not on the standard menu—a Gartner press release links to a conference talk, a Reddit post mentions a vendor whitepaper, a GitHub issue references a support ticket, etc.

**Decision tree:**

**Is it accessible?**
- No → Log it in the unretrieved-artifacts appendix. It becomes follow-up work.
- Yes → Continue.

**Does it fill a gap in evidence?**
- No (you already have strong evidence for the claim it supports) → Log it, skip fetching.
- Yes (missing voice, perspective, or specific detail) → Fetch it.

**Apply the four-dimension framework:**
- Authenticity: Who published it and what's their credibility?
- Recency: When was it created? Is it still relevant?
- Signal Depth: Does it explain or just mention?
- Independence: Could they have bias?
- Composite: Take the lowest score.

**Common ad hoc source types and their typical quality:**

| Type | Typical Composite | Notes |
|---|---|---|
| Vendor whitepaper | Low (1) | Marketing material. High auth but low independence. |
| Conference talk (vendor) | Low (1) | Aspirational positioning, not verified. High auth but low independence. |
| Conference talk (analyst) | Medium (2) | Analyst has credibility but may be sponsored by vendor. Check disclosures. |
| Blog post (industry blogger) | Medium (2) | Depends on blogger's reputation. Check date and author bias. |
| Academic paper / research report | High (3) | High auth, high signal depth, good independence. High recency if recent. |
| Competitor's blog | Low (1) | Marketing. Use only to establish "claimed capability," then verify in reviews/issues. |
| Support ticket (internal) | Medium (2) | Direct customer problem. But single-ticket is anecdote. Use EQ-2 tagging. |
| Demo video by third party | Medium (2) | Authentic (real product walkthrough) but limited depth (video-paced). Recency depends on video date. |

---

## Common Conflation Traps

Watch for these when evaluating evidence:

### Product Lines vs. Features
Competitors often have multiple products. Evidence about "Product A" may not apply to "Product B."

**Trap:** "Competitor's product is easy to use" (overall true for Product A, but Product B is a different codebase).

**Check:** Confirm the evidence applies to the *specific product* you're analyzing. G2 reviews often mix product lines. GitHub issues belong to a specific repository.

### Marketing Claims vs. Delivered Capabilities
A vendor's website claims a feature; reviews say it doesn't work well.

**Trap:** Claiming a competitor "has real-time alerting" based on their website, when reviews say the feature is unreliable.

**Fix:** Separate claim (from vendor website, Low independence) from capability (from review, High independence). Note both in findings: "Vendor claims real-time alerting. Users report [specific limitation]."

### Free Tier vs. Paid Tier
Features and UX differ between free and enterprise. A complaint about the free version may not apply to paid customers.

**Trap:** Generalizing a free-tier UI complaint to the entire product.

**Fix:** Ask "which tier is this review about?" G2 and reviews often clarify. If unclear, flag it.

### Version-Specific Issues
An old version had a problem; a new version fixed it.

**Trap:** Using a 2-year-old GitHub issue about a bug that's since been resolved.

**Fix:** Always check the issue's status (closed, resolved, cannot-reproduce) and check if the issue remains in current version. If the issue is old, search for a recent mention to confirm it's still a problem.

---

## Recording Decisions in the Source Quality Ledger

For every source evaluated, record:

```markdown
| Source | Type | Date Accessed | Composite Rating | Authenticity | Recency | Signal Depth | Independence | Decision | Notes |
|---|---|---|---|---|---|---|---|---|---|
| G2 Reviews: OpenShift | Review platform | Nov 2026 | High (3) | 3 | 3 | 3 | 3 | **Include** | 15 reviews, mostly recent (Oct-Nov 2026). Common theme: console UX. |
| GitHub issues: rancher/rancher | Issue tracker | Nov 2026 | High (3) | 3 | 3 | 3 | 3 | **Include** | 23 open issues. Filtered to multi-cluster topics. High signal depth. |
| Gartner Peer Insights | Paywalled review | Nov 2026 | Medium (2) | 2 | 2 | 2 | 3 | **Include (search-indexed)** | Full access paywalled. Used search-indexed snippets. Identified 3 themes. Limited detail. |
| Competitor press release | Marketing material | Nov 2026 | Low (1) | 1 | 3 | 2 | 1 | **Include (marketing claim only)** | Vendor claims "new multi-cluster feature." No review evidence yet. Noted as *claimed*, not *verified*. |
| Random blog post on Medium | Third-party blog | Jun 2025 | Low (1) | 1 | 1 | 2 | 2 | **Exclude** | Too old (1.5 years). Author credibility unclear. Product version not specified. |
```

**Columns:**
- **Source:** Name and type
- **Type:** Review platform, issue tracker, internal, marketing, etc.
- **Date Accessed:** When you evaluated it
- **Composite Rating:** Final score (High / Medium / Low)
- **A / R / S / I:** Individual dimension scores (3/2/1 each)
- **Decision:** Include or Exclude
- **Notes:** Why you included/excluded, caveats, what it contributed

This ledger becomes Appendix A in the findings report. It shows readers *what* you checked and *why* you trusted what you did.

---

## Quick-Reference Scoring Cheat Sheet

Print this if you want a quick reminder while researching:

```
AUTHENTICITY (Is it real and verifiable?)
  3 = Vendor, analyst firm (Gartner), or verified review platform (G2, PeerSpot)
  2 = Community platform (Reddit, GitHub), established media
  1 = Anonymous, unattributed, unverified

RECENCY (Is it current?)
  3 = Last 3 months; current product version
  2 = 6–12 months; still likely relevant
  1 = 1+ year old; use for history only

SIGNAL DEPTH (How specific and detailed?)
  3 = Detailed: steps, screenshots, context (company size, use case), specific features named
  2 = Some detail: explains the problem but lacks specifics
  1 = Vague: "this is bad" with no explanation

INDEPENDENCE (Any bias or conflict of interest?)
  3 = Third party with no stake (analyst, random customer, media)
  2 = Some bias but limited (customer favoring their use case; sales team wanting to win)
  1 = High bias (vendor marketing, competitor, employee defending own product)

COMPOSITE = Lowest of the four scores.
  Example: (3, 3, 2, 3) = 2 (Medium)
```
