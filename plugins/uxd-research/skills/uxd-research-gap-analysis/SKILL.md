---
name: uxd-research-gap-analysis
version: 0.1.0
description: >-
  Identify research gaps in a feature request or product brief after insights retrieval has surfaced existing evidence. Flags unsupported claims about user experience, missing information that affects design decisions, and recommends research priorities. Use when scoring RFE quality, planning research, or understanding what needs to be learned before design.
phase: experimental
---

# Gap Analysis — Identify User Experience Research Gaps

Identifies gaps in user experience understanding after insights retrieval has surfaced existing evidence. The skill analyzes a feature request or product brief and surfaces:

- **Unsupported claims** about user workflows, mental models, or success criteria
- **Missing information** that should be known before design decisions are made
- **Research recommendations** organized by severity and research type (manual or agentic)

The goal is to surface what researchers need to know to design for users — not to validate strategic business decisions (that happens separately).

---

## Inputs

| Input | Type | Required | Default |
|---|---|---|---|
| Feature request or brief | Markdown artifact (from `uxd-discovery` or similar) | yes | — |
| Existing evidence (optional) | Evidence from insights retrieval (citations added to supported claims) | no | analyze without evidence context |

## Outputs

| Output | Format | Description |
|---|---|---|
| Gap analysis | Markdown section appended to input artifact | Unsupported claims, missing information, research priorities |

## Arguments

$ARGUMENTS

Parse as: `<artifact-path> [--with-evidence <evidence-json>]`

- `artifact-path` — Path to the feature request or product brief (markdown file).
- `--with-evidence <evidence-json>` — Optional JSON file with evidence from insights retrieval. If provided, referenced claims are marked as supported; unreferenced claims are flagged as unsupported.

---

## Step 0: Gather Input

If no artifact path was provided, ask:

> What feature request, product brief, or problem statement should I analyze for research gaps?
>
> You can provide:
> - A file path to a markdown RFE or brief
> - A product area and brief description (I'll help you structure it)

Wait for a response. Do not proceed without input.

### Resolve the input

**File path:** Read the markdown artifact. Extract the problem statement, user scenarios, acceptance criteria, success criteria, and any assumptions.

**Text description:** Ask clarifying questions to construct a brief:
- What is the user problem or need?
- Who are the affected users?
- What outcome would success look like?

---

## Step 1: Extract Claims & Assumptions

Read the artifact systematically and identify all claims about user experience:
- **User needs or problems** ("Users need to..." / "Users struggle with...")
- **User workflows or scenarios** ("Users will..." / "The workflow is...")
- **User mental models** ("Users understand..." / "Users expect...")
- **Success criteria** ("Success is when..." / "Users will perceive this as...")
- **Assumptions about user behavior or preferences**

For each claim, note:
- **Exact claim text** (quote from the artifact)
- **RFE section** (Problem Statement, Acceptance Criteria, etc.)
- **Is it cited?** (Does the artifact reference evidence or research supporting it?)

**Reference:** Use `docs/extract-claims-example.md` for detailed instructions and examples.

---

## Step 2: Identify Unsupported Claims

For each claim without a citation (or with weak evidence), determine if it's a research gap worth flagging.

**Apply the rubric** in `docs/rubric.md`:

**High severity:**
- Claims about foundational user needs or problem validity
- Claims about user mental models or workflows that inform design decisions
- Claims about how users would perceive the solution

**Medium severity:**
- Claims about specific workflows, scenarios, or success baselines
- Assumptions about user preferences or terminology

**Low severity (flag but deprioritize — backlog):**
- Nice-to-have validation that the solution can proceed without (e.g., accessibility concerns catchable in a WCAG audit, edge cases discoverable during design)

**Do not flag (not gaps):**
- Tactical details (UI specifics, naming, implementation)
- Assumptions resolvable during design or testing

For each gap, record:
- **Claim text** (what is asserted)
- **Severity** (High / Medium / Low)
- **Why it matters** (impact on design decisions)
- **Next steps** (how to validate or research this)

**Reference:** Use `docs/identify-gaps-example.md` for detailed instructions.

---

## Step 3: Identify Missing Information

Using the rubric categories, identify what information the artifact should contain but doesn't.

**Categories:**

1. **User Context & Mental Models** — How do users understand and approach this problem?
2. **User Workflows & Scenarios** — What are the step-by-step workflows affected?
3. **Success from User Perspective** — How would users know the problem is solved?
4. **Inclusivity & Access** — Does the solution work for all users?

For each missing piece of information:
- **What information is missing?** (Be specific)
- **Category** (from rubric)
- **Severity** (High / Medium / Low)
- **Why it matters** (impact on design)
- **How to research it** (what would answer this question?)

**Reference:** Use `docs/identify-gaps-example.md` for detailed instructions.

---

## Step 4: Assign Research Type

For each gap, determine whether it requires manual or agentic research:

**Manual research** (requires UX researcher):
- User needs validation, workflows, mental models, accessibility
- Requires direct user insight (interviews, observation, task analysis)

**Agentic research** (can be automated):
- Usage patterns, baseline metrics, existing documentation
- Answerable through data queries, analytics, or existing research

**Default rule:** If multiple types apply, classify as Manual (prioritize UX researcher involvement).

---

## Step 5: Format and Output

Assemble the gap analysis and append to the input artifact:

```markdown
## Research Gaps Analysis

Analysis Date: [YYYY-MM-DD]
Gaps Identified: N (High: N, Medium: N, Low: N)

### Summary
[1-2 sentence summary of what's unsupported and missing, impact on design]

### Part 1: Unsupported Claims

[For each unsupported claim gap]

**Claim:** "[The uncited claim from the RFE]"
- Severity: [High | Medium | Low]
- Next Steps: [Specific action]
- Impact: [Why this matters for design]

### Part 2: Missing Information

[For each missing information gap]

**Missing:** "[What information is absent]"
- Category: [User Context | Workflows | Success | Inclusivity]
- Severity: [High | Medium | Low]
- Next Steps: [Specific action]
- Impact: [Why this matters for design]

### Gaps Summary Table

| Gap | Category | Severity | Recommended Research |
|---|---|---|---|
| [brief description] | [if missing info] | [High/Medium/Low] | [action] |

**Total Gaps:** N (High: N, Medium: N, Low: N)

### Research Roadmap

**High-priority research (address before design commitment):**
- [Gap description] — [Specific research action needed]

**Medium-priority research (proceed in parallel with design):**
- [Gap description] — [Specific research action needed]

**Low-priority research (backlog):**
- [Gap description] — [Specific research action needed]

**Recommended next step:** Pass to design team with gaps documented. Address high-priority research questions to inform interaction design and success measurement.
```

---

## Examples

### Example 1: Synthetic Feature Request (Good Gap Identification)

**Input RFE:** "Mobile data analysts need to review summarized performance metrics on-the-go"

**Extracted claims:**
- "Mobile users need performance summaries"
- "Users review metrics daily"
- "Summary view will improve decision-making speed"

**Unsupported claims identified:**
- "What performance metrics do mobile users actually need?" (Severity: High)
- "How often and when do users access metrics on mobile?" (Severity: High)
- "Would a summary view be sufficient or do users need drill-down?" (Severity: Medium)

**Missing information identified:**
- User mental models: "What do users currently expect from a mobile analytics experience?"
- Workflows: "What is the user's context when viewing metrics on mobile?"
- Success: "What would success look like — faster decisions, accuracy, or something else?"
- Inclusivity: "Are there accessibility needs for mobile analytics (screen readers, one-handed use)?"

**Gap analysis output:**

```markdown
## Research Gaps Analysis

Analysis Date: 2026-12-09
Gaps Identified: 5 (High: 3, Medium: 2)

### Summary
Mobile analytics experience assumes users need performance summaries, but doesn't ground this in user needs research or workflows. Key gaps: frequency of mobile metric review, specific metrics users need, and whether summary view is sufficient for decision-making.

### Part 1: Unsupported Claims

**Claim:** "Mobile users need performance summaries"
- Severity: High
- Next Steps: User interviews with mobile data analysts; understand when/why they access metrics on mobile, what decisions they make, what current workarounds exist
- Impact: Foundational to whether this feature should exist; informs scope and what metrics to surface

**Claim:** "Summary view will improve decision-making speed"
- Severity: Medium
- Next Steps: Usability testing post-implementation or A/B test against current mobile experience
- Impact: Affects how success is measured; need baseline for comparison

### Part 2: Missing Information

**Missing:** Which performance metrics are most critical for mobile review?
- Category: User Context & Mental Models
- Severity: High
- Next Steps: User interviews with mobile analysts; ask "which metrics do you check most often on mobile, and why?"
- Impact: Directly informs which metrics to include in summary view

**Missing:** User workflow and context when reviewing metrics on mobile
- Category: User Workflows & Scenarios
- Severity: High
- Next Steps: Contextual inquiry or diary study; understand where/when users review metrics on mobile, what actions they take afterward
- Impact: Informs whether this is a quick-glance feature or a deep-dive interface

**Missing:** How different user roles/experience levels approach mobile analytics
- Category: Inclusivity & Access
- Severity: Medium
- Next Steps: Participant sampling across analyst experience levels; understand different mental models for metrics interpretation
- Impact: Prevents over-designing for a specific user type

### Gaps Summary Table

| Gap | Category | Severity | Recommended Research |
|---|---|---|---|
| Which metrics do users need on mobile? | User Context | High | User interviews on metric prioritization |
| When/why do users access metrics on mobile? | User Workflows | High | Contextual inquiry, diary study |
| Does summary view solve the problem? | User Context | High | Usability testing, comparison study |
| User role/experience differences | Inclusivity | Medium | User research across roles |
| Accessibility needs (screen readers, one-handed) | Inclusivity | Medium | Accessibility audit, user testing with assistive tech |

**Total Gaps:** 5 (High: 3, Medium: 2)

### Research Roadmap

**High-priority research (address before design commitment):**
- Which metrics are most critical for mobile review — User interviews to prioritize metric surface area
- When and why users access metrics on mobile — Contextual inquiry to understand workflows and context
- Does summary view adequately support decision-making — Usability testing or prototype validation

**Medium-priority research (proceed in parallel with design):**
- Accessibility needs and one-handed use patterns — Accessibility audit + user testing with assistive tech
- Experience level differences in metric interpretation — User research across analyst roles

**Recommended next step:** Pass to design team with gaps documented. Address high-priority research questions to inform which metrics surface and how they're organized for quick interpretation.
```

---

### Example 2: Synthetic Request with Evidence

**Input:** Same as above, but evidence JSON shows:
- One study on mobile analytics workflows (supports "users review metrics on mobile")
- No evidence on metric prioritization or decision impact

**Gap analysis updates:**
- "Mobile users access metrics on mobile" → marked as cited, removed from gaps
- "Which metrics are critical?" → flagged as High gap (even though similar workflows exist, specific metric needs are unvalidated)
- "Summary view improves decision speed" → flagged as Medium gap (workflow exists but no evidence on summary view efficacy)

---

## Notes

**Scope:** This skill focuses on **user experience research gaps** — what researchers need to know to design for users. It does not validate:
- Strategic business decisions (customer grounding, roadmap prioritization)
- Competitive alignment
- Implementation feasibility
- Architectural decisions

**Assumption:** The feature request has already passed business validation. This skill answers: "What do we need to learn about user experience to design this well?"

**Integration:** Typically runs after insights retrieval (which surfaces existing evidence). Gap analysis then informs research planning and design decisions.

---

## References

- `docs/rubric.md` — Detailed rubric for gap identification
- `docs/extract-claims-example.md` — Example claim extraction
- `docs/identify-gaps-example.md` — Detailed gap identification examples
