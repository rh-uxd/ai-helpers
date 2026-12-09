# Specialized skill redirects

Use when the user’s ask is a **single specialized check**, not an overarching design critique. Offer the matching skill; do not invent a parallel deep audit inside critique.

Prefer plugin-qualified names when suggesting (`/pf-design-audit:pf-css-token-check`, `/uxd-research:uxd-evaluate-design-heuristics`, etc.).

This table is **curated** and can lag new marketplace skills. If nothing here matches — or you are unsure of the skill name — offer `pf-assist` and/or `uxd-assist` to route. Do **not** invent a skill name that is not in this map or confirmed via assist.

## PatternFly / design system

| User ask signals | Offer |
|------------------|--------|
| Token check, hardcoded spacing/type/radius/shadow, CSS token compliance | `pf-css-token-check` |
| Hardcoded colors / hex / rgb | `pf-color-scan` |
| Figma ↔ PF token mapping | `pf-figma-token-check` |
| Figma PF compliance (color, type, spacing, components) | `pf-figma-check` |
| Accessibility / WCAG / ARIA audit | `pf-a11y-audit` |
| Keyboard / focus on a live URL | `pf-a11y-keyboard` |
| Full PF compliance pass on code | `pf-review` |
| Imports / component nesting / structure only | `pf-import-check`, `pf-component-check` |
| Glass Mode surfaces | `pf-glass-check` |
| AI / chatbot brand patterns | `pf-ai-audit` |
| Voice and tone / UI microcopy / content review | `pf-content-review` (and voice-and-tone agents when active) |
| Icon identification / correct PF icon imports | `pf-icon-finder` |
| Legacy PF CSS class migration | `pf-css-migration-scan` |
| Security anti-patterns in PF UI | `pf-security-scan` |
| Unsure which PF skill | `pf-assist` |

## UXD research / design / prototype

| User ask signals | Offer |
|------------------|--------|
| Scored design heuristics on screenshots/frames | `uxd-evaluate-design-heuristics` |
| UX heuristics on code changes only | `uxd-evaluate-code-heuristics` |
| Formal multi-evaluator heuristic study | `uxd-research-heuristic-eval` |
| Discovery / problem brief structure | `uxd-discovery` |
| Pull Figma screenshots / structure / tokens | `uxd-figma-read` |
| Prototype vs Jira acceptance criteria | `uxd-prototype-evaluate` |
| Implementation-ready handoff | `uxd-design-handoff` |
| Unsure which UXD skill | `uxd-assist` |

## Stay on `uxd-critique` when

- Peer review / design critique / facilitate a critique session
- Multiple dimensions at once (layout + a11y + content + stage-scoped feedback)
- Draft a written critique request (`request`), or recommend where feedback should land (`where`)
- Artifact is a skill, research doc, or mixed brief that needs critique process + optional leaf skills
