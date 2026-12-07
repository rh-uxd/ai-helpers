# Research & docs quality lens for critique

Use this lens when the artifact is a research plan, study readout, discovery brief, findings doc, design doc, or similar written research/documentation. Pair with role guidance: be specific, tie feedback to goals, and offer suggestions—not mandates.

When specialized evaluation is needed, **invoke the matching `uxd-research` skill** (see the parent skill’s orchestration table) instead of inventing a parallel methodology.

## What “good” looks like

1. **Problem clarity** — States who is affected, the current condition, and what success would change. Distinguishes evidence from assumptions.
2. **Audience & decision use** — Clear who will use the doc and what decision it informs.
3. **Method fit** — Method matches the question (e.g. generative vs evaluative). Limitations and bias risks are named.
4. **Evidence trail** — Claims cite sources (sessions, tickets, analytics, prior studies). Speculation is labeled.
5. **Structure** — Skimmable headings; findings separate from recommendations; next steps owned.
6. **Actionability** — Recommendations are specific enough to act on; open questions are explicit.
7. **Ethics & privacy** — No unnecessary PII; participant care and consent noted when relevant.
8. **Consistency with UXD research skills** — Aligns with expected shapes from `uxd-discovery` (briefs), heuristic-eval reports, or evaluation score outputs when those are the stated genre.

## Map doc genres → research skills

| Doc / research genre | Prefer invoking / aligning to |
|----------------------|-------------------------------|
| Problem / discovery brief | `uxd-discovery` output structure |
| Scored static design evaluation | `uxd-evaluate-design-heuristics` |
| UX quality of code changes | `uxd-evaluate-code-heuristics` |
| Multi-evaluator usability inspection | `uxd-research-heuristic-eval` |
| Study plan, interview guide, synthesis memo, design doc | This lens + presenter’s goals; invoke a research skill only if the doc claims that genre |

## Common issues to flag

| Observation | Typical type |
|-------------|--------------|
| No problem statement or decision owner | Major |
| Recommendations without evidence | Major |
| Method mismatch for the question | Major |
| Findings and recommendations mixed without labels | Minor / Major |
| Ignores stated constraints or prior research the presenter linked | Major |
| Claims to be a “heuristic eval” but lacks the skill’s required structure | Major — invoke the research skill |
| PII or unsafe participant detail | Blocker |

## Presenter checklist (research / docs)

- Goal of the doc and decision it supports
- Link or path to the artifact
- Related tickets, prior studies, or data sources
- Focus questions (e.g. “Is the method right?”, “Are findings actionable?”)
- Out of scope (e.g. “Don’t rewrite the whole report”)
