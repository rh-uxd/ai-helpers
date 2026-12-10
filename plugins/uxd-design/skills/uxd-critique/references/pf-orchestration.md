# PatternFly skill orchestration for critique

Use **only when PatternFly signals are present** (or the presenter explicitly asks for PF compliance / tokens / components). Otherwise skip this file, say PF routing does not apply, and continue with UXD critique lenses.

Do not invent a parallel PF compliance rubric. Invoke PF skills after gathering evidence; synthesize into critique notes; filter through presenter constraints.

## When PF orchestration applies (signal gate)

Run the PF bundle only if **at least one** of these is true:

| Signal | Example |
|--------|---------|
| `@patternfly/*` in package dependencies | `package.json` lists `@patternfly/react-core`, `@patternfly/chatbot`, etc. |
| Presenter states it is a PatternFly / PF Chatbot / RHDS+PF UI | “This is a PatternFly React app” |
| Clear PF class/component evidence in the artifact | `pf-v6-c-*`, `pf-chatbot__*`, `@patternfly` imports in the diff |
| Presenter explicitly requests PF compliance, tokens, or component audit | “Check PF tokens and a11y” |

**Do not** treat “has a PR,” “has a prototype URL,” or “has React UI” alone as enough to run the full PF bundle.

| Situation | PF orchestration? |
|-----------|-------------------|
| Code/PR/prototype **with** a signal above | Yes — start with `pf-assist` |
| Code/PR/prototype **without** PF signals | No — heuristics + inspect only; note “PF not signaled” in Coverage |
| Pure Figma / Miro / research / skill review | No (unless presenter asks for PF token/design checks) |
| `pf-assist` says no `@patternfly/*` | Stop PF routing; continue with UXD lenses |

## Browser inspect (live prototypes)

For shareable prototype links (with or without PF):

1. Open the URL with the available browser tools.
2. Walk primary user flows relevant to the presenter’s focus.
3. Use inspect / DevTools when available (DOM, accessibility tree, computed styles, console).
4. If inspect is unavailable, say so and continue with screenshots + linked repo.
5. Prefer live-page evidence when it conflicts with stale screenshots.

When PF **is** signaled, use inspect to ground a11y and token findings.

## Always start with routing (when gated in)

1. Invoke **`pf-assist`** to map project signals to the right sub-skills.
2. Prefer **`pf-review`** as the consolidated compliance entry point for code/PR critiques unless the presenter narrowed scope.

## Plugin → skills to invoke

### `pf-a11y`

| Skill | Use when |
|-------|----------|
| `pf-a11y-audit` | Code, PR/MR, or inspected DOM for WCAG/ARIA issues |
| `pf-a11y-keyboard` | Live prototype / running app — keyboard and focus via browser interaction |
| `pf-a11y-test-gen` | Only if the presenter asks for test artifacts from the critique |

### `pf-assist`

| Agent | Use when |
|-------|----------|
| `pf-assist` | PF-orchestrated critique — route to sub-skills; respect its “no `@patternfly/*` → stop” gate |

### `pf-code-review`

| Skill | Use when |
|-------|----------|
| `pf-review` | Default consolidated check for code / PR / MR |
| `pf-state-audit` | Data-dependent UI, missing empty/loading/error/unauthorized |
| `pf-adversarial-review` | Production-readiness / edge cases (if focus includes resilience) |
| `pf-security-scan` | User-controlled content in PF components, XSS risks |
| `pf-i18n-audit` | If focus includes i18n / global readiness |

### `pf-design-audit`

| Skill | Use when |
|-------|----------|
| `pf-color-scan` | Stylesheets / code with raw colors |
| `pf-css-token-check` | Hardcoded spacing, type, radius, shadow in CSS/JS styles |
| `pf-glass-check` | Glass Mode / glass surfaces mentioned or observed |
| `pf-ai-audit` | Chatbot / AI UI patterns in the prototype or PR |
| `pf-figma-check` / `pf-figma-token-check` / `pf-icon-finder` | When a Figma source is also in scope with the code/prototype |

## Suggested bundles (trim by focus / `pf-assist`)

| Artifact | Default invoke set |
|----------|-------------------|
| GitHub PR / GitLab MR (UI, PF-signaled) | `pf-assist` → `pf-review` → `pf-a11y-audit` → `uxd-evaluate-code-heuristics` |
| Shareable prototype URL (PF-signaled) | Browser open + inspect → `pf-assist` → `pf-a11y-keyboard` → `pf-a11y-audit` → `pf-review` (if code reachable) → design-audit as signaled |
| Local code / vibe-coded prototype (PF-signaled) | `pf-assist` → `pf-review` → `pf-a11y-audit` → `pf-color-scan` / `pf-css-token-check` as signaled |
| Prototype URL + linked Figma (PF-signaled) | Above + `uxd-figma-read` and design-audit Figma skills as needed |

## Synthesis rules

1. Attribute each finding to the PF (or UXD) skill that produced it.
2. Deduplicate overlaps (e.g. color issues from multiple scanners).
3. Map into at most a few user-facing priorities (Fix first / Also improve) — not a full scanner dump.
4. If `pf-assist` says PatternFly routing does not apply, skip PF skills and say why; continue with UXD critique lenses.
5. Honor presenter constraints before recommending PF “fixes.”
