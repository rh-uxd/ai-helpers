# Skill orchestration for critique

When specialized evaluation is needed in `review` mode, **invoke the skill** (read and follow it), then **synthesize** into critique notes. Attribute which skill produced which findings. Do not invent a competing rubric. Filter every finding through presenter **constraints** before it reaches user-facing notes.

Load this file when classifying the artifact and choosing lenses. For PatternFly details, also load [pf-orchestration.md](pf-orchestration.md). For hyper-specific single checks, prefer [specialized-skill-redirects.md](specialized-skill-redirects.md) (Step 0) before orchestrating.

## Where feedback should land

Classify the artifact, then note fidelity and constraints (commenting support, live interaction, whether code / research / docs are in scope). Use this table for the `where` workflow (and when classifying artifacts in `review`).

| Place | Best for | How feedback usually lands |
|-------|----------|----------------------------|
| **Figma design** | UI layouts, components, visual polish | Comments on frames/nodes |
| **Figma prototype link** | Flows, interaction, navigation | Prototype comments + walkthrough notes |
| **GitLab / GitHub prototype link** | Clickable hosted prototypes | Browser open + **inspect**; issue/MR comments; PF orchestration **only if PF-signaled** |
| **Vibe-coded prototype** | Early interactive exploration | Live URL and/or repo; UXD code heuristics; PF only if signaled |
| **GitHub PR / GitLab MR** | Implementation vs design intent; UI in code; skill/docs PRs | Diff + running UI; PF orchestration **only if PF-signaled** |
| **Figma brainstorm** | Divergent ideation | Theme clusters; generative prompts |
| **Miro (or similar) board** | Journey maps, affinity, workshop artifacts | Sticky/frame comments; theme summary |
| **AI skill / agent** | `SKILL.md`, references, evals | PR/MR or local notes; skill-quality lens |
| **Research artifact** | Plans, protocols, session guides, findings, heuristic reports | Doc comments or PR; invoke `uxd-research` skills |
| **Docs** | Design docs, research readouts, contribution guides, ADRs with UX claims | Doc comments or PR; research-docs lens + orchestrated skills |

## Artifact family → lens

| Artifact family | Primary lens | Orchestrate |
|-----------------|--------------|-------------|
| Design / Figma visual exploration | [quality-heuristics.md](quality-heuristics.md) + [checklist-universal.md](checklist-universal.md) (or [checklist.md](checklist.md) if PF-signaled) | `uxd-evaluate-design-heuristics`, `uxd-figma-read`; PF design-audit Figma skills **only if PF-signaled** |
| Code, PR/MR, shareable prototype URL | Design / code heuristics + matching checklist | `uxd-evaluate-code-heuristics` as needed; live URL inspect; **PF bundle only if PF-signaled** ([pf-orchestration.md](pf-orchestration.md)) |
| AI skill / agent | [skill-quality.md](skill-quality.md) | — |
| Research plan, study, findings, discovery brief | [research-docs-quality.md](research-docs-quality.md) | Matching `uxd-research` skill when genre matches |
| Design docs / product docs with UX claims | Research-docs + design heuristics as needed | Invoke research/design skills for claimed evaluations |
| Mixed | Presenter’s focus questions first | Invoke each specialized skill once; synthesize |

## Research & docs extras

1. Identify the **genre** (discovery brief, study plan, findings, heuristic report, design doc, etc.).
2. Load [research-docs-quality.md](research-docs-quality.md).
3. Invoke the matching research skill when the genre maps to one.
4. Separate **evidence** vs **interpretation** vs **recommendations** in feedback.
5. Do not rewrite the whole document unless asked — prioritize discriminating, goal-tied issues.

## Code & live prototype extras (default path)

1. Classify as PR/MR, local code, or shareable prototype URL.
2. Always: stage-scoped critique + [quality heuristics](quality-heuristics.md) / `uxd-evaluate-code-heuristics` when UX-in-code is in scope.
3. Live URLs: open + browser inspect when available (even without PF).
4. **PatternFly bundle:** only when PF signals are present — see [pf-orchestration.md](pf-orchestration.md).
5. If a prototype URL has a linked repo or MR, review both the live UI and the code when accessible.
6. Dedupe overlapping scanners; fold into the few user-facing priorities (Coverage footnote only).

## UXD / research skills

| If you need… | Invoke |
|--------------|--------|
| Screenshots / structure / tokens from Figma | `uxd-figma-read` |
| Scored static design evaluation | `uxd-evaluate-design-heuristics` |
| UX heuristic gaps in code changes | `uxd-evaluate-code-heuristics` |
| Formal multi-evaluator usability inspection | `uxd-research-heuristic-eval` |
| Problem / discovery brief structure or a regenerated brief | `uxd-discovery` (compare to its output schema; regenerate only if asked) |
| Running prototype vs Jira acceptance criteria | `uxd-prototype-evaluate` |
| Implementation-ready handoff after design critique lands | `uxd-design-handoff` |

## Shared rules

1. Honor **Step 0**: if the user chose a specialized skill instead of critique, do not run orchestration.
2. Invoke at most the skills needed for the presenter’s focus — do not run every related skill.
3. Default code/PR/prototype path is **heuristics + inspect**, not the full PF bundle.
4. Run the PF bundle only when [pf-orchestration.md](pf-orchestration.md) signals apply (or the presenter explicitly asks for PF compliance).
5. If the artifact **claims** to be a discovery brief, heuristic eval, or scored design review, invoke the matching research skill — or redirect via Step 0 when that is the *only* ask.
6. If a required skill is unavailable, say so, apply the fallback lens, and list what it would have checked.
7. Keep critique ownership in `uxd-critique`: scannable notes, facilitation, praise, and presenter next steps.
