---
name: uxd-critique
version: 0.1.0
audience: "UX designers, researchers, facilitators, and contributors reviewing craft work"
inputs: "Figma link, screenshot, prototype URL, PR/MR, board, skill folder, research/docs path, or a short description — plus problem context, review workflow, and optional focus"
outputs: "Structured critique feedback (key takeaway, priorities, what’s working, next steps), or a facilitation plan"
description: >-
  Critique a design, prototype, PR, skill, or research document — your own work
  or another person’s. Produces structured feedback covering what to fix first,
  what is working, and what to try next, with the most important points easy to
  find. Feedback depth matches how finished the work is. Use when requesting
  design critique or facilitating a review session. For a single narrow check
  only (tokens, accessibility, etc.), offer that dedicated skill first.
---

# Design Critique

Design critique for a screen, flow, prototype, PR/MR, skill, or research/docs artifact — for your own work or someone else’s. Feedback depth matches how finished the work is (rough exploration vs near-final). Output is prioritized, actionable feedback — not adjectives, not a redesign. Internally use Observation → Impact → Suggestion; write plain prose. Do **not** re-implement research methodology or PatternFly compliance here — invoke matching skills and synthesize.

**Sample prompts** → [examples.md](references/examples.md)

## When to use

- You want a critique of your own Figma, prototype, PR/MR, board, skill, or research/docs artifact — or you’re reviewing someone else’s.
- Someone needs help **preparing** a critique request or **facilitating** a sync review.
- A multi-lens pass is needed (layout + flow + light a11y), with feedback suited to early exploration vs near-final polish.

## When not to use

- The ask is a **redesign** or build — critique recommends; it does not rebuild.
- There is **no artifact** (and none can be pointed to). Ask what is under review; do not critique air.
- There is **no problem/user context** and the presenter will not supply or defer it. Ask first; critique without context is taste.
- The ask is **one deep specialized check** only (tokens, a11y-only, voice/tone, scored heuristics). Offer that skill first — see Step 0.
- A scored heuristic eval or full PF compliance audit is the goal — use those dedicated skills instead.

## Workflows

| Workflow | When | Output |
|----------|------|--------|
| `prepare` | Frame a critique request | Critique request brief |
| `review` | Give feedback (self or others) | Scannable critique notes |
| `facilitate` | Live sync critique | Agenda + note template |
| `format` | Pick a venue | Format recommendation |

Infer the workflow when possible; if ambiguous, ask once. CLI flag remains `--mode` for compatibility.

## Arguments

$ARGUMENTS

Parse as: `[artifact] [--mode prepare|review|facilitate|format] [--style async|sync] [--focus "..."]`

---

## Step 0: Specialized ask gate

If the ask is essentially **one deep check**, pause and offer the dedicated skill — [specialized-skill-redirects.md](references/specialized-skill-redirects.md).

Ask once: **A)** specialized skill instead, **B)** full critique, or **C)** specialized first then fold into critique. On **A**, invoke that skill and **stop**. Do not silently expand into a full orchestration bundle.

## Step 1–2: Artifact, workflow, style

Classify the artifact ([skill-orchestration.md](references/skill-orchestration.md)). Note fidelity and whether interaction / code / research are in scope. Confirm `prepare` / `review` / `facilitate` / `format` and async vs sync. If unclear, ask once.

## Step 3: Before the critique

When context is missing, load [design-critique-framework.md](references/design-critique-framework.md) and ask **Presenter Preparation** from that file only. Do **not** invent a full critique before answers are given or explicitly deferred.

Get (or confirm deferred):

- **Who** — specific role/competence, not “users”
- **Job** — what they are trying to do on this artifact
- **Success** — what should be true after
- **Stage / focus / out of scope**
- **Constraints** — legal, brand, technical, or other hard limits

**If they skip or leave gaps:** Ask **one more time**, briefly, only for the pieces you still need to do a useful critique. Say why that context matters. After that second ask, if they still skip or say to proceed, continue with what you have — mark unknowns as deferred / `Constraints: none stated`, and do not invent answers.

### Constraints (non-negotiable)

1. **Echo** them on every `review` subtitle (`Constraints: …`, or `none stated`).
2. **Do not suggest** violating changes; prefer in-bounds alternatives.
3. Park conflicts as **Open question** or **Blocked by constraint** — never Fix first / Also improve / Next.
4. Treat out-of-scope the same way for suggestion boundaries.
5. Never invent constraints the presenter did not state.

## Step 4: Lens and orchestrate

Load [skill-orchestration.md](references/skill-orchestration.md). Default for code/PR/prototypes: stage + heuristics + inspect when live. **PatternFly only when PF-signaled** — [pf-orchestration.md](references/pf-orchestration.md). Filter findings through constraints; synthesize into ≤3 user-facing priorities.

## Step 5: Execute the workflow

### `prepare`

Collect prep (including constraints) → [Critique request](#critique-request-prepare). Remind: tell the user story; don’t defend every decision; be concise.

### `review`

1. Finish Step 3 if needed.
2. Determine stage; load [norms.md](references/norms.md) — **only that stage’s Focus**.
3. Apply **Constraints**.
4. Checklist as a guide (not a scorecard), depth by stage:
   - **Default / non-PF:** [checklist-universal.md](references/checklist-universal.md)
   - **PF-signaled** or explicit PF/RH brand ask: [checklist.md](references/checklist.md)
5. Shape findings with feedback-quality rules in [design-critique-framework.md](references/design-critique-framework.md) (actionable, specific; Observation → Impact → Suggestion as prose — no labeled fields).
6. Ask before including **I Like / I Wish / What If**.
7. Orchestrate per Step 4 when needed.
8. Emit [Critique notes](#critique-notes-review) only — no process dumps, no ID codes, no severity tables, **no pasted checklist/norms tables**.
9. **Write for a tired teammate:** short sentences, everyday words, one idea per finding. No jargon (avoid “anatomy,” “affordance,” “density,” “component API” unless the presenter uses those terms). Mid/early stage: frame as **options to try**, not final judgments — the work is not definitive yet.

### `facilitate`

Pre-read (≥1 day ahead when possible) · 4–6 people · ≥30 min · overview → round-robin → notes → close · presenter owns what to accept. Template: [Facilitation plan](#facilitation-plan-facilitate).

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

Optimize for **scan and digest** (~30 seconds). Key takeaway first; subtitle always includes `Constraints:`. Max **3** findings, **3** strengths. Suggestions must respect constraints. Skip empty sections.

**Clarity rules for every finding:**
- Plain language a non-expert can follow on first read.
- Pattern: *I see… → That makes it hard to… → Try…* (or *What if we…* at mid/early).
- Prefer concrete nouns (“the AI Agent card,” “the red top bar”) over abstract design terms.
- Mid/early: provisional tone (“worth trying,” “open to change”) — do not sound like a ship gate.

```markdown
# Critique: <artifact>

**Key takeaway:** <1–2 plain sentences — what matters most next.>

<sub>Stage: <stage> · Focus: <areas> · Constraints: <echo stated hard limits, or “none stated”></sub>

## Fix first
1. **<Short title in everyday words>**  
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

## I Like, I Wish, What If
<!-- OPTIONAL — only if the user opted in -->
```

Map: Blocker/Major → Fix first · Minor → Also improve · Nit → omit · Question → Open question · Constraint conflict → Blocked by constraint · Praise → Working well.

Always include **Working well** when you reviewed the artifact — it signals what not to change next round.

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

## Anti-patterns

- Preference without a fix: “I’d do it differently” with no what/why/suggestion.
- Burying Fix first under a long inventory or checklist dump.
- Suggesting net-new features (or a redesign) under the guise of critique.
- Ignoring stage — polish nits on early exploration, or skipping a11y/copy on high-fi.
- Sounding definitive on mid/early work (“must ship,” “blocks release”) when the ask is exploratory.
- Jargon-heavy findings that a tired teammate has to decode.
- Ignoring stated constraints, or inventing constraints the presenter never stated.
- Pasting norms/checklist/orchestration tables into the user-facing reply.
- Treating critique as sign-off. State approval explicitly only if asked.
- Silently expanding a specialized-only ask into the full orchestration bundle.

## FAQ

**Which file should I read?**  
This one. `references/` are on-demand for the assistant. Sample prompts: [examples.md](references/examples.md).

**Why so many `.md` files?**  
Progressive disclosure — keep the hot path short; load stage norms, checklists, and skill maps only when needed.

**What does the feedback look like?**  
Structured prose: Key takeaway, Fix first / Also improve findings, Working well, Next — not severity tables or labeled Observation/Impact/Suggestion fields.

**Solutions or only problems?**  
Both — each finding: what you noticed, why it matters, concrete in-bounds suggestion.

**How does stage change the critique?**  
Early → framing/direction (avoid polish nits). Mid → IA/flows/interaction. High → consistency, a11y, copy, edge cases. See [norms.md](references/norms.md).

**Specialized skill instead?**  
Say you only need one deep check — Step 0 offers that skill first.

**Who is this for?**  
UXD folks critiquing their own work or someone else’s (prepare / review / facilitate). Not a generic “design consultant for developers” skill.

## References

| File | Use when |
|------|----------|
| [examples.md](references/examples.md) | Sample invocations |
| [design-critique-framework.md](references/design-critique-framework.md) | Prep, feedback quality, I Like / I Wish / What If |
| [norms.md](references/norms.md) | Stage Focus/Avoid, roles, sync defaults |
| [checklist-universal.md](references/checklist-universal.md) | Default design checklist (non-PF) |
| [checklist.md](references/checklist.md) | PF + Red Hat checklist — **signal-gated** |
| [skill-orchestration.md](references/skill-orchestration.md) | Formats, lens picker, UXD skill map |
| [pf-orchestration.md](references/pf-orchestration.md) | PF skill bundle — **signal-gated** |
| [specialized-skill-redirects.md](references/specialized-skill-redirects.md) | Step 0 redirects |
| [quality-heuristics.md](references/quality-heuristics.md) | Design / UX lens |
| [skill-quality.md](references/skill-quality.md) | Skill / agent lens |
| [research-docs-quality.md](references/research-docs-quality.md) | Research / docs lens |
