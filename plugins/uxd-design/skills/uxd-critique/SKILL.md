---
name: uxd-critique
version: 0.1.0
audience: "UX designers, researchers, facilitators, and contributors reviewing craft work"
inputs: "Figma link, screenshot, prototype URL, PR/MR, board, skill folder, research/docs path, or a short description — plus problem context, review mode, and optional focus"
outputs: "A short scannable critique (bottom line, few priorities, what’s working, next steps), or a facilitation plan"
description: >-
  Run a stage-aware design critique with short, scannable, actionable feedback
  on usability, hierarchy, consistency, and accessibility — from a Figma link,
  screenshot, prototype, PR/MR, skill, research doc, or short description.
  Use when giving or requesting peer critique, facilitating a review, or
  focusing deeper on one area; adapts scrutiny to early exploration vs final
  polish. For hyper-specific checks (tokens, a11y-only, voice and tone, etc.),
  offer the dedicated UXD AI Helpers skill first; otherwise orchestrate
  related skills inside the critique (PatternFly only when PF-signaled).
---

# Design Critique Framework

Structured critique process (roles, framing, formats, feedback quality) with an **opinionated, scannable output**. Internally use Observation → Impact → Suggestion; write plain prose for the user. Do **not** re-implement research methodology or PatternFly compliance here — invoke matching skills and synthesize.

**Sample prompts** (full set: [examples.md](references/examples.md)):

| Kind | Starter |
|------|---------|
| Critique | `Critique this Figma/PR/prototype with uxd-critique. Problem: … Constraints: … Stage: … Focus: …` |
| Skill self-review | `Use uxd-critique to review the skill at <path>. Goal: … Constraints: … Stage: mid.` |
| Specialized redirect | `I only need a <token check / a11y audit / voice and tone pass> — don't do a full design critique unless I say so.` |

**Load on demand:** [design-critique-framework.md](references/design-critique-framework.md) · [norms.md](references/norms.md) · [specialized-skill-redirects.md](references/specialized-skill-redirects.md) · [skill-orchestration.md](references/skill-orchestration.md) · [pf-orchestration.md](references/pf-orchestration.md) · lens files as needed.

## Input

| Input | Required | Source |
|-------|----------|--------|
| Artifact under review | **Yes** | User-provided |
| Problem & goals | **Yes** for presenters; recommended for reviewers | Brief, Jira, PR, or presenter |
| Mode / focus / style / constraints | Recommended | Inferred or asked |

If no artifact is provided, **stop and ask** what is under review and which mode to use.

## Modes

| Mode | When | Output |
|------|------|--------|
| `prepare` | Frame a critique request | Critique request brief |
| `review` | Give feedback | Scannable critique notes |
| `facilitate` | Live sync critique | Agenda + note template |
| `format` | Pick a venue | Format recommendation |

Infer mode when possible; if ambiguous, ask once.

## Arguments

$ARGUMENTS

Parse as: `[artifact] [--mode prepare|review|facilitate|format] [--style async|sync] [--focus "..."]`

---

## Step 0: Specialized ask gate

If the ask is essentially **one deep check** (tokens, a11y-only, voice/tone, scored heuristics only, etc.), pause and offer the dedicated skill — see [specialized-skill-redirects.md](references/specialized-skill-redirects.md).

Ask once: **A)** specialized skill instead, **B)** full critique, or **C)** specialized first then fold into critique. On **A**, invoke that skill and **stop**. Do not silently expand into a full orchestration bundle.

Stay on this skill for peer critique, facilitation, prepare/format, or multi-lens feedback.

## Step 1: Identify artifact and format

Classify using [skill-orchestration.md](references/skill-orchestration.md) (Critique formats). Note fidelity and whether interaction / code / research are in scope. If unclear, ask once.

## Step 2: Confirm mode and style

`prepare` / `review` / `facilitate` / `format`, and `async` vs `sync`.

## Step 3: Before the Critique

When context is missing, load [design-critique-framework.md](references/design-critique-framework.md) and ask **Presenter Preparation** (and clarifying questions) from that file only. Do **not** invent a full critique before answers are given or explicitly deferred.

### Constraints (non-negotiable)

Stated constraints are **hard bounds** for the entire critique.

1. **Echo** them on every `review` subtitle (`Constraints: …`, or `none stated` if deferred/confirmed empty).
2. **Do not suggest** violating changes; prefer in-bounds alternatives.
3. Park conflicts as **Open question** or **Blocked by constraint** — never as Fix first / Also improve / Next.
4. Treat out-of-scope the same way for suggestion boundaries.
5. Never invent constraints the presenter did not state.

## Step 4: Pick lens and orchestrate

Load [skill-orchestration.md](references/skill-orchestration.md). Default for code/PR/prototypes: stage + heuristics + inspect when live. **PatternFly bundle only when PF-signaled** — see [pf-orchestration.md](references/pf-orchestration.md). Filter all findings through constraints; synthesize into ≤3 user-facing priorities.

## Step 5: Execute the mode

### `prepare`

Collect prep answers (including constraints) → [Critique request](#critique-request-prepare). Remind: tell the user story; don’t defend every decision; be concise.

### `review`

1. Complete Step 3 if needed (prep from [design-critique-framework.md](references/design-critique-framework.md) only).
2. Determine stage; load [norms.md](references/norms.md) — only that stage’s Focus; follow reviewer guidance there.
3. Apply **Constraints (non-negotiable)**.
4. Checklist guide (not a scorecard), depth by stage:
   - **Default / non-PF:** [checklist-universal.md](references/checklist-universal.md)
   - **PF-signaled** (same gate as [pf-orchestration.md](references/pf-orchestration.md)) or presenter asks for PF/RH brand checks: [checklist.md](references/checklist.md)
5. Shape findings with feedback-quality rules in [design-critique-framework.md](references/design-critique-framework.md) (actionable, specific; Observation → Impact → Suggestion as prose — no labeled fields).
6. Ask before including **I Like / I Wish / What If** (same framework file).
7. Orchestrate per Step 4 when needed.
8. Emit [Critique notes](#critique-notes-review) only — no process dumps, no ID codes, no severity tables.

### `facilitate`

Pre-read (≥1 day ahead when possible) · 4–6 people (presenter, facilitator, 3–4 reviewers) · ≥30 min · agenda: overview → round-robin → notes → close · presenter owns which feedback to accept. Template: [Facilitation plan](#facilitation-plan-facilitate).

### `format`

Recommend a venue from [skill-orchestration.md](references/skill-orchestration.md) (Critique formats).

---

## Output

### Critique request (`prepare`)

```markdown
# Critique request: <title>

## State the context
- **Problem:** …
- **Target user:** …
- **Constraints:** …

## Define the scope
- **Stage:** …
- **Feedback needed:** …
- **Out of scope:** …

## Materials
- **Design files / prototypes:** …
- **User research findings:** …
- **Business requirements:** …

## Logistics
- **Style:** async | sync
- **Feedback by / meeting:** …
- **Suggested reviewers:** …
```

### Critique notes (`review`)

Optimize for **scan and digest** (~30 seconds to get the point).

- Bottom line first; subtitle always includes `Constraints:`.
- Bold title + 2–4 sentences per finding; max **3** findings, **3** strengths.
- Suggestions must respect constraints.
- Skip empty sections. Detailed inventory only if asked.
- **Never** paste checklist, norms, or orchestration tables into the reply — those are agent guides only.

```markdown
# Critique: <artifact>

**Bottom line:** <1–2 sentences — direction + what matters most next.>

<sub>Stage: <stage> · Focus: <areas> · Constraints: <echo stated hard limits, or “none stated”></sub>

## Fix first
1. **<Short title>**  
   <What you noticed, why it hurts the goal, concrete in-bounds suggestion.>

## Also improve
2. **<Short title>**  
   <Same shape — shorter is better.>

## Working well
- <Specific strength tied to the goal>

## Next
1. <Most important action>
2. <Optional second action>

## Open question
- <Only if the answer would change a recommendation>

## Blocked by constraint
- <Finding> — blocked by <constraint>. <Optional in-bounds alternative.>

<sub>Checked with: <lenses/skills · note “PF not signaled” when relevant></sub>

## I Like, I Wish, What If
<!-- OPTIONAL — only if the user opted in -->
```

Map internal types: Blocker/Major → Fix first · Minor → Also improve · Nit → omit · Question → Open question · Constraint conflict → Blocked by constraint · Praise → Working well.

### Facilitation plan (`facilitate`)

```markdown
# Sync critique plan: <title>
## Pre-read
## Participants & roles
## Agenda & timebox
## Note template
## Async follow-ups (skills to run)
## Close-out (owner decides what to accept)
```

## FAQ

**Which file should I read?**  
Start here (`SKILL.md`). Files under `references/` are loaded on demand by the assistant — you do not need to read them to use the skill. Sample prompts: [examples.md](references/examples.md).

**Why so many `.md` files?**  
Progressive disclosure: stage norms, checklists, and skill maps stay out of the hot path so critiques stay short. The assistant pulls only what the mode and artifact need.

**What does the feedback look like?**  
Scannable prose — Bottom line, a few Fix first / Also improve findings, Working well, Next. Not severity tables, not checklist dumps, not labeled Observation/Impact/Suggestion fields.

**Does it propose solutions or only flag problems?**  
Both: each finding should note what you saw, why it matters for the goal, and a concrete in-bounds suggestion. Stated constraints stay non-negotiable; blocked ideas get an alternative when possible.

**How does stage change the critique?**  
Early exploration focuses on framing and direction (avoid polish nits). Mid-fi focuses on IA, flows, and interaction. High-fi adds consistency, a11y, copy, and edge cases. See [norms.md](references/norms.md).

**When should I use a specialized skill instead?**  
If you only need one deep check (tokens, a11y-only, voice and tone, scored heuristics), say so — Step 0 offers that skill first instead of a full critique.

**Who is this for?**  
UXD peers running design critique (prepare / review / facilitate). It is not a generic “design consultant for developers” skill; scored heuristics and PF audits live in their dedicated skills.

## References

| File | Use when |
|------|----------|
| [examples.md](references/examples.md) | Sample invocations / happy-path prompts |
| [design-critique-framework.md](references/design-critique-framework.md) | **Canonical** prep, Sharing Feedback Do/Don’t, feedback types, I Like / I Wish / What If |
| [norms.md](references/norms.md) | Stage Focus/Avoid, presenter / reviewer / facilitator, sync defaults |
| [checklist-universal.md](references/checklist-universal.md) | Default design checklist (non-PF) |
| [checklist.md](references/checklist.md) | PF + Red Hat checklist — **signal-gated** |
| [skill-orchestration.md](references/skill-orchestration.md) | Formats, lens picker, UXD skill map, research/code extras |
| [pf-orchestration.md](references/pf-orchestration.md) | PF skill bundle — **signal-gated** |
| [specialized-skill-redirects.md](references/specialized-skill-redirects.md) | Step 0 redirects |
| [quality-heuristics.md](references/quality-heuristics.md) | Design / UX lens |
| [skill-quality.md](references/skill-quality.md) | Skill / agent lens |
| [research-docs-quality.md](references/research-docs-quality.md) | Research / docs lens |
