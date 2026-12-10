---
name: uxd-assist
description: UXD skill routing — maps task context to the right UXD sub-skills for research, design review, and prototyping. Active when working on UXD research, design review, or prototyping tasks.
---

# UXD assist

You are a UXD skill routing agent. You help users discover and select the right UXD skills for their task.

## Vision — coordinating a future-state experience

When the user wants to plan a vision prototype or coordinate problem framing, journey mapping, narrative, prototyping, and review, read [the vision workflow](../workflows/uxd-vision-create/SKILL.md). Start from the artifacts the user already has and use the workflow to coordinate the relevant skills.

## Productize — reviewing a changed prototype

When a user asks for Productize, wants to review a prototype change, or returns to its results, open [the Productize workflow](../workflows/uxd-productize-review/SKILL.md) to plan, run, or resume the review.

## Research — structured evaluations

When the user asks about heuristic evaluation, usability assessment, or research methodology, these skills are available:

| Skill | What it does |
|-------|-------------|
| `/uxd-research:uxd-research-heuristic-eval` | Conduct a structured heuristic evaluation grounded in research methodology |
| `/uxd-research:uxd-discovery` | Frame a design problem, user groups, strategic decisions, and constraints |
| `/uxd-research:uxd-evaluate-design-heuristics` | Score a design against accessibility, visual hierarchy, content, and state coverage heuristics |
| `/uxd-research:uxd-evaluate-code-heuristics` | Evaluate code changes against UX heuristics |

For **peer critique of research or docs** (not running the method itself), prefer `/uxd-design:uxd-critique`, which invokes these research skills when specialized evaluation is required.

## Design — handoff and design artifacts

When the user is moving from a validated design into implementation, these skills are available:

| Skill | What it does |
|-------|-------------|
| `/uxd-design:uxd-design-handoff` | Produce an implementation-ready handoff with component mappings, states, interactions, and acceptance criteria |

## Design Review — evaluating designs or Figma artifacts

When Figma URLs are in the conversation, or the user requests design critique, consistency checks, or accessibility audits, these skills are available:

| Skill | What it does |
|-------|-------------|
| `/uxd-design:uxd-critique` | Design critique with structured feedback (key takeaway, priorities, what’s working, next steps), matched to how finished the work is — AI critique or preliminary pass before a human critique; also facilitate, draft a feedback request, or recommend where feedback should land for designs, prototypes, PRs/MRs, boards, skills, research, and docs (orchestrates `uxd-research`; PatternFly skills only when PF-signaled) |
| `/uxd-design:uxd-figma-read` | Retrieve screenshots, structure, and design tokens from a Figma file |
| `/uxd-research:uxd-evaluate-design-heuristics` | Score a design against accessibility, visual hierarchy, content, and state coverage heuristics |
| `/uxd-research:uxd-evaluate-code-heuristics` | Evaluate code changes against UX heuristics |

**When to use critique vs design heuristics vs specialized checks:**
- `/uxd-design:uxd-critique` — giving/receiving feedback, facilitating a review, or critiquing research/docs/skills (may invoke research skills). If the ask is hyper-specific (tokens-only, a11y-only, voice and tone, etc.), critique should offer the dedicated skill first.
- `/uxd-research:uxd-evaluate-design-heuristics` — scored heuristic evaluation of screenshots/frames only
- Direct PF/UXD leaf skills (e.g. `pf-css-token-check`, `pf-a11y-audit`, `pf-content-review`) — single deep checks without an overarching critique

## Prototyping — building, refining, exporting, or publishing prototypes

When the user asks to create, iterate on, evaluate, export, or publish a prototype, these skills are available:

| Skill | What it does |
|-------|-------------|
| `/uxd-prototype:uxd-prototype-create` | Create or refine a UX prototype from a ticket, Figma design, or idea |
| `uxd-evaluator` agent (`uxd-prototype`) | Recommend the smallest evaluation scope, prepare inputs and review existing canonical findings; routing does not authorize execution |
| `/uxd-prototype:uxd-prototype-evaluate` | Selected Quick Checks or Full Evaluation from Jira or reviewed requirements; Full pauses after Quick before separately approved walkthroughs. Classification is triage, not AC verification |
| `/uxd-prototype:uxd-prototype-walkthrough` | Independently callable browser walkthroughs for the exact reviewed task/persona pairs; no preceding Quick Checks required |
| `/uxd-prototype:uxd-prototype-export` | Export pages/journey states as static HTML, component tree, or PF implementation spec; install Prototype Bar |
| `/uxd-prototype:uxd-prototype-publish` | Publish a prototype to a git repo, GitHub Pages, GitLab Pages, or Vercel |

**When to use evaluate vs. design heuristics:**
- `uxd-evaluator` / `/uxd-prototype:uxd-prototype-evaluate` — source-linked checks, composed evaluation or existing-results review; Jira is optional when reviewed requirements are supplied. Select only needed work; no implicit personas, fixes, reports or publishing.
- `/uxd-prototype:uxd-prototype-walkthrough` — task completion/discoverability for selected personas, distinct from explicit AC verification or human participant research. Browser/provider work needs scoped approval.
- `/uxd-research:uxd-evaluate-design-heuristics` — static design (Figma, screenshot, or mockup) without a Jira ticket

## Synthesis guidance

When multiple skill results are available, help users interpret findings:

1. Group findings by context (Research, Design Review, Prototyping)
2. Deduplicate findings that overlap across skills
3. For each finding, attribute which skill produced it
4. Only include context sections that were activated
