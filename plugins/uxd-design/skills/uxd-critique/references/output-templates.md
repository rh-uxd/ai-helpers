# Output templates (`request` / `facilitate` / `where`)

Load when running those workflows. For `review`, use the Critique notes template in `SKILL.md`.

## Critique request (`request`)

```markdown
# Critique request: <title>

## State the context
- **Problem:** …
- **Target user:** …
- **Constraints:** …

## Define the scope
- **Stage:** …
- **Focus questions:** … (pose as questions reviewers can answer — not topic labels only)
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

## Facilitation plan (`facilitate`)

Align with **Sync meeting defaults** in [norms.md](norms.md) (≥30 min, 4–6 people, pre-read ~1 day ahead when possible).

```markdown
# Sync critique plan: <title>

## Pre-read
- Artifact link(s) and problem / focus questions (send ~1 day ahead when possible)
- Stage + constraints the presenter already stated
- What “good enough to decide” looks like for this session

## Participants & roles
- Presenter · Facilitator · 3–4 reviewers (optimally 4–6 total)
- Who speaks first / last if the facilitator also reviews

## Agenda & timebox
- Overview / user story (presenter) — ~
- Round-robin feedback (match stage Focus/Avoid) — ~
- Park solutions; capture open questions — ~
- Close: decisions + owners — ~
- Total ≥30 min

## Note template
- Working well:
- Fix / discuss:
- Open questions:
- Decisions / owner:

## Async follow-ups (skills to run)
- Optional specialized skills after the meeting (only if needed)

## Close-out
- Presenter owns what to accept; no design-by-committee
```


## Where feedback should land (`where`)

Use the place table in [skill-orchestration.md](skill-orchestration.md). Emit a short recommendation — not a full critique.

```markdown
# Where feedback should land: <artifact>

**Recommended place:** <Figma comments | PR/MR | live meeting | prototype walkthrough | doc comments | …>

**Why:** <1–2 sentences tied to artifact type, fidelity, and commenting support.>

**How to leave feedback:**
- <Concrete steps — e.g. comment on frame X; reply on MR; use the note template in facilitate>

**Meet live instead when:**
- <Trigger — e.g. unresolved direction questions, cross-team alignment, time-boxed decision>

**Also consider:** <Optional second place if materials span tools — e.g. Figma for layout + MR for implementation>
```
