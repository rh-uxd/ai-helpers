---
name: uxd-critique
version: 0.1.0
audience: "UX designers, researchers, facilitators, and contributors reviewing craft work"
inputs: "Figma link, screenshot, prototype URL, PR/MR, board, skill folder, research/docs path, or a short description — plus problem context, review workflow, and optional focus"
outputs: "Critique notes (key takeaway, priorities, what’s working, next steps); critique request brief; facilitation plan; or where-feedback-should-land recommendation"
description: >-
  Critique a design, prototype, PR, skill, or research document — your own work
  or another person’s. Produces structured feedback covering what to fix first,
  what is working, and what to try next, with the most important points easy to
  find. Feedback depth matches how finished the work is. Use when you want an
  AI design critique, or a preliminary critique to improve the work and bring
  talking points into an in-person or virtual critique with others. For a single
  narrow check only (tokens, accessibility, etc.), offer that dedicated skill
  first.
---

# Design Critique

Prioritized, actionable feedback for a screen, flow, prototype, PR/MR, skill, or research/docs artifact — yours or someone else’s. Use for an AI critique, or as a **preliminary pass** before critiquing with others (improve first + talking points). Depth matches how finished the work is. Recommends; does not redesign.

Internally: Observation → Impact → Suggestion as plain prose. Do **not** re-implement research methodology or PF compliance — invoke matching skills and synthesize.

**Samples** → [examples.md](references/examples.md) · **FAQ** → [faq.md](references/faq.md)

## When to use

- AI critique of a Figma, prototype, PR/MR, board, skill, or research/docs artifact
- Preparing for an in-person/virtual critique — preliminary read, optional pre-fixes, talking points
- Facilitate a live session (`facilitate`), draft a written ask (`request`), or choose where feedback should land (`where`)
- Multi-lens pass (layout + flow + light a11y) with stage-appropriate depth

## When not to use

- Redesign or build ask — critique recommends; it does not rebuild
- No artifact (and none can be pointed to) — ask what is under review
- No problem/user context and presenter won’t supply or defer — ask first; critique without context is taste
- One deep specialized check, scored heuristic eval, or full PF audit — offer that skill first (Step 0)

## Workflows

| Workflow | When | Output |
|----------|------|--------|
| `review` | AI critique, or preliminary pass before a human critique | Critique notes (also talking points) |
| `request` | Written ask for others’ feedback | Critique request brief |
| `facilitate` | Live sync critique | Agenda + note template |
| `where` | Where feedback should land | Placement recommendation |

Infer when possible; if ambiguous, ask once. CLI: `--mode`. Legacy: `--mode prepare` → `request`; `--mode format` → `where`.

## Arguments

$ARGUMENTS

Parse: `[artifact] [--mode review|request|facilitate|where] [--style async|sync] [--focus "..."]`

---

## Step 0: Specialized ask gate

If the ask is essentially **one deep check**, offer the dedicated skill — [specialized-skill-redirects.md](references/specialized-skill-redirects.md).

Ask once: **A)** specialized instead, **B)** full critique, or **C)** specialized first then fold into critique. On **A**, invoke and **stop**. Do not silently expand into full orchestration.

## Step 1–2: Artifact, workflow, style

Classify ([skill-orchestration.md](references/skill-orchestration.md)). Note fidelity and whether interaction / code / research are in scope. Confirm workflow + async/sync. If placement is unclear, recommend **where feedback should land** (or run `where`). If still ambiguous, ask once.

## Step 3: Before the critique

When context is missing, load [design-critique-framework.md](references/design-critique-framework.md) and ask **Presenter Preparation** only. Do **not** invent a full critique before answers or explicit deferral.

Get (or confirm deferred): **Whose work** (own / colleague / external) · **Who** (specific role) · **Job** · **Success** · **Stage / focus / out of scope** · **Constraints** (legal, brand, technical, other hard limits)

**If they skip or leave gaps:** Ask **once more**, briefly, only for what’s missing (and why). Then proceed with what you have — mark unknowns deferred / `Constraints: none stated`; do not invent answers.

### Constraints (non-negotiable)

1. **Echo** on every `review` subtitle (`Constraints: …` or `none stated`).
2. **Do not suggest** violating changes; prefer in-bounds alternatives.
3. Park conflicts as **Open question** or **Blocked by constraint** — never Fix first / Also improve / Next. Same for out-of-scope.
4. Never invent constraints the presenter did not state.

## Step 4: Lens and orchestrate

Load [skill-orchestration.md](references/skill-orchestration.md). Default for code/PR/prototypes: stage + heuristics + inspect when live. **PF only when PF-signaled** — [pf-orchestration.md](references/pf-orchestration.md). Filter through constraints; ≤3 user-facing priorities.

## Step 5: Execute the workflow

### `review`

Default for “critique this” and for preparing for a critique with others.

1. Finish Step 3 if needed.
2. Load [norms.md](references/norms.md): that stage’s Focus/Avoid + **Reviewers** (not Facilitators). Do not paste norms into the reply.
3. **Whose work:** own → direct/practical (talking points if prepping for humans); colleague’s → candid + respectful, suggestions not mandates, always **Working well**; external → don’t invent brand/legal/tech constraints.
4. Apply **Constraints**.
5. Checklist guide (not scorecard): [checklist-universal.md](references/checklist-universal.md); PF-signaled or explicit PF/RH brand → [checklist.md](references/checklist.md).
6. Shape findings per [design-critique-framework.md](references/design-critique-framework.md) (plain prose; no labeled O→I→S fields). Fold like/wish/what-if into Working well / Fix first / Also improve. Optional: ask once for a short **What if (explore)** list.
7. Orchestrate per Step 4 when needed.
8. Emit [Critique notes](#critique-notes-review) only — no process dumps, checklist tables, ID codes, or severity tables. Plain language; mid/early = options, not ship gates. If prepping for humans, make titles/suggestions reusable as talking points and say so in **Next**.

### `request`

Written ask for others’ feedback (not preparing for a live critique). Template: [output-templates.md](references/output-templates.md). Collect context → emit brief with real **focus questions** (interrogatives, not topic labels). Remind: tell the user story; don’t defend every decision; be concise.

### `facilitate`

Load [norms.md](references/norms.md): **Facilitators** + **Sync meeting defaults**. Pre-read (~1 day when possible) · 4–6 people · ≥30 min · overview → round-robin → notes → close · presenter owns what to accept. Template: [output-templates.md](references/output-templates.md).

### `where`

Recommend placement via [skill-orchestration.md](references/skill-orchestration.md) + template in [output-templates.md](references/output-templates.md). Emit place · why · how · when to meet live — not a full critique.

---

## Critique notes (`review`)

Key takeaway first; subtitle always includes `Constraints:`. Max **3** findings, **3** strengths. Skip empty sections.

**Clarity:** plain words; *I see… → hard to… → Try… / What if we…*; concrete UI names; mid/early stays provisional.

```markdown
# Critique: <artifact>

**Key takeaway:** <1–2 plain sentences — what matters most next.>

<sub>Stage: <stage> · Focus: <areas> · Constraints: <echo stated hard limits, or “none stated”></sub>

## Fix first
1. **<Short title>**  
   I see <specific thing>. That makes it hard to <goal>. Try <simple change> / What if we <option>?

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

## What if (explore)
<!-- OPTIONAL — only if the user asked for exploratory what-if ideas -->
- What if we <idea>?
```

Map: Blocker/Major → Fix first · Minor → Also improve · Nit → omit · Question → Open question · Constraint conflict → Blocked by constraint · Praise → Working well. Always include **Working well** when you reviewed the artifact.

## Anti-patterns

- Preference without a fix; burying Fix first under inventory/checklist dumps
- Redesign or net-new features as “critique”; wrong stage depth; ship-gate tone or jargon on mid/early work
- Ignoring or inventing constraints; pasting norms/checklist tables into the reply
- Treating critique as sign-off; silently expanding a specialized-only ask into full orchestration

## References

| File | Use when |
|------|----------|
| [examples.md](references/examples.md) | Sample invocations |
| [faq.md](references/faq.md) | Author/user FAQ |
| [output-templates.md](references/output-templates.md) | `request` / `facilitate` / `where` templates |
| [design-critique-framework.md](references/design-critique-framework.md) | Prep, feedback quality, like/wish mapping |
| [norms.md](references/norms.md) | Stage Focus/Avoid; Reviewers (`review`); Facilitators + sync defaults (`facilitate`) |
| [checklist-universal.md](references/checklist-universal.md) | Default checklist (non-PF) |
| [checklist.md](references/checklist.md) | PF + Red Hat checklist — **signal-gated** |
| [skill-orchestration.md](references/skill-orchestration.md) | Where feedback should land, lens picker, UXD skill map |
| [pf-orchestration.md](references/pf-orchestration.md) | PF bundle — **signal-gated** |
| [specialized-skill-redirects.md](references/specialized-skill-redirects.md) | Step 0 redirects |
| [quality-heuristics.md](references/quality-heuristics.md) | Design / UX lens |
| [skill-quality.md](references/skill-quality.md) | Skill / agent lens |
| [research-docs-quality.md](references/research-docs-quality.md) | Research / docs lens |
