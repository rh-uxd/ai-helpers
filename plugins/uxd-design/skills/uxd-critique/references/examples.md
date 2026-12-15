# Sample invocations

Copy/adapt these prompts to trigger `uxd-critique` correctly.

## 1. Critique (design / prototype / PR)

```text
Critique this Figma file using uxd-critique in review mode:
https://www.figma.com/design/EXAMPLE/My-Flow
Problem: simplify cluster create for new admins.
Target users: OpenShift admins new to the product.
Constraints: must use existing nav IA; no new primary brand colors.
Stage: mid-fidelity. Focus on layout and flow. Out of scope: final illustration polish.
```

**PF-signaled live URL variant:**

```text
Run uxd-critique review on https://example.gitlab.io/my-app/ — it's a PatternFly React app.
Focus on accessibility and whether the primary flow is clear.
Constraints: WCAG 2.2 AA; cannot change the API response shape.
```

**Non-PF live URL variant:**

```text
Critique https://example.netlify.app/onboarding/ with uxd-critique.
Custom React UI — not PatternFly. Stage: high-fidelity.
Focus: first-run clarity and mobile layout.
Constraints: legal disclaimer text on step 1 cannot move or shorten.
```

## 2. Preliminary critique before a human session

```text
I'm presenting this prototype in a critique tomorrow. Run uxd-critique so I can
improve anything obvious first and bring talking points:
https://www.figma.com/design/EXAMPLE/My-Flow
Problem: … Stage: mid. Focus: …
```

## 3. Draft a written feedback request (`request`)

```text
Use uxd-critique in request mode: help me ask for async feedback on
https://www.figma.com/design/EXAMPLE/My-Flow
Problem: cluster admins can’t tell which nodes are degrading until alerts fire.
Stage: mid-fi. Focus: status visibility and empty states. Out of scope: color theming.
Feedback needed by Friday.
```

## 4. Facilitate a live critique (`facilitate`)

```text
Use uxd-critique in facilitate mode: build a 45-minute sync critique plan for
https://www.figma.com/design/EXAMPLE/My-Flow
Presenter: me. Goal: decide whether the mid-fi flow is clear enough to prototype.
Focus questions: status visibility, empty states. 5 invitees.
```

## 5. Where should feedback land (`where`)

```text
Use uxd-critique in where mode: I have a mid-fi Figma flow and a GitLab Pages
prototype of the same screen. Where should reviewers leave feedback, and when
should we meet live instead?
```

## 6. Skill self-review

```text
Use uxd-critique to review the skill at plugins/uxd-design/skills/uxd-critique/.
Goal: accurate, useful, scannable feedback for anyone asking for a review.
Constraints: keep tool-agnostic instructions; don't require MCP.
Stage: mid. Focus on discoverability and reviewer output quality.
```

## 7. Specialized redirect (Step 0)

```text
I only need a CSS token check on this PR — hardcoded spacing and colors vs PatternFly tokens.
Don't do a full design critique unless I say so.
```

Expected: match [specialized-skill-redirects.md](specialized-skill-redirects.md) and offer the best-fit skill(s) with A/B/C — for this ask, typically `pf-css-token-check` and `pf-color-scan`. Do **not** silently run full critique.

**Other specialized examples:**

```text
Run an accessibility audit only on this page — WCAG/ARIA, not a full design critique.
```

Expected: offer `pf-a11y-audit` (and `pf-a11y-keyboard` if a live URL is in play).

```text
I just need a voice and tone / microcopy pass on this UI copy. Skip the full critique.
```

Expected: offer `pf-content-review` (and voice-and-tone agents when active).
