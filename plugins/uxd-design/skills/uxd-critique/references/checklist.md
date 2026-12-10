# Design Review Checklist (PatternFly + Red Hat)

PatternFly + Red Hat–oriented prompts for design critique. Use as a guide while reviewing — not a scorecard. Prefer concrete measurements and token names over impressions.

**When to use:** Only when **PatternFly is signaled** (same gate as [pf-orchestration.md](pf-orchestration.md)) or the presenter explicitly asks for PF / Red Hat brand checks. For everything else, use [checklist-universal.md](checklist-universal.md).

**How to use with `uxd-critique`**

- Walk the dimensions that match the current design stage ([norms.md](norms.md)).
- At **High-Fidelity** (and production PRs / live prototypes), cover the checklist thoroughly.
- At **Mid-Fidelity**, favor layout/flow/interaction items; skip token/pixel perfection unless asked.
- At **Early Exploration**, use only hierarchy, IA, and user-alignment items.
- Turn notable gaps into scannable findings (plain prose that covers observation, impact, and a concrete suggestion — actionable + specific).
- When gaps map to PatternFly skills, invoke them (see [pf-orchestration.md](pf-orchestration.md)) and attribute results.
- Cite evidence where helpful (screenshot crop, token name, contrast ratio, DOM/ARIA, frame name).
- Still honor presenter **constraints** (legal / brand / technical) over checklist defaults when they conflict.

**PatternFly defaults to assume**

- Semantic tokens (`--pf-t--…`), not raw hex/px one-offs.
- Typography: **Red Hat Display** (headings), **Red Hat Text** (body), **Red Hat Mono** (code / tabular numerals when aligning).
- Accessibility target: **WCAG 2.2 Level AA** (PatternFly’s published bar).
- Prefer PatternFly components over custom controls when a PF pattern exists.

---

## 1. Visual hierarchy & layout

- One clear focal point; obvious primary action. Eye knows where to go first.
- Scan path follows importance (size, weight, color, position) — e.g. page title → primary Button → supporting content.
- Related items grouped (proximity); unrelated items separated. Gestalt holds up (Card, Form, Toolbar, DataList groupings feel intentional).
- Layout aligns to PatternFly structure (Page / Gallery / Grid / Flex / Level) — shared edges, no near-miss alignments.
- Whitespace uses PatternFly **spacer** rhythm as structure, not leftover. Generous around focal elements; cramped chrome elsewhere only when density is intentional (e.g. tables).

**PF tip:** Prefer layout components and spacer tokens over magic margins. Flag custom absolute positioning that fights the page chrome (Masthead / Sidebar / PageSection).

---

## 2. Typography

- Uses Red Hat font pairing appropriately (Display for headings, Text for body/UI, Mono for code or aligning numerals).
- Type sizes come from PatternFly font-size tokens (heading + body scales), not arbitrary px. Steps are visually distinct.
- Line-height uses PatternFly tokens (body vs heading) — typically ~1.5 body; don’t invent a third line-height system.
- Line length stays readable (~20–100 characters for body; prefer mid-range for long-form). Avoid full-bleed paragraphs across ultra-wide content.
- Heading levels are semantic (`h1`–`h6`) and match visual hierarchy (or Title component sizing that preserves a11y order).
- No decorative type treatments that break RH brand (random display fonts, ultra-tight tracking on body, inconsistent weights).

**PF tip:** Check `--pf-t--global--font--size--*` and `--pf-t--global--font--line-height--*`. For Figma ↔ code, prefer semantic type tokens over “figma-only” absolute px.

---

## 3. Spacing & rhythm

- Spacing follows PatternFly spacer scale / gap tokens (`--pf-t--global--spacer--*`, purpose tokens like `spacer--gap--group--*`) — no arbitrary 13px/27px gaps.
- Vertical rhythm between PageSections / Cards / FormGroups is consistent; padding matches component norms (e.g. form group gaps).
- Density fits the product: admin tables may be denser; marketing/onboarding roomier. Touch/mobile layouts aren’t cramped like dense dashboards.
- Stacks and toolbars don’t collide; actions have clear separation without orphaned single-pixel gaps.

**PF tip:** Prefer purpose-specific gap tokens over generic spacers when grouping labels, inputs, and helper text. Invoke `pf-css-token-check` / `pf-color-scan` when auditing code.

---

## 4. Color & contrast

- WCAG AA: body/UI text ≥ **4.5:1**; large text (≥24px / ≥18.66px bold) and meaningful non-text UI (≥3:1) per WCAG 1.4.3 / 1.4.11. (AAA 7:1 only if the product claims it.)
- Never rely on color alone (status, required fields, charts) — add text, icon, pattern, or shape.
- Colors use **semantic** PatternFly tokens (status, text, background, border, `on-*` for foreground-on-background). No one-off brand hex in product UI without a token path.
- `on-*` foreground tokens match the background context (e.g. text on danger uses the matching on-danger token).
- Disabled / placeholder styles read as inactive but remain distinguishable; disabled isn’t confused with primary.
- Dark theme / color modes (if in scope) still meet contrast; glass/translucent surfaces don’t put text on uncontrolled imagery.

**PF tip:** Invoke `pf-color-scan`, `pf-css-token-check`, `pf-figma-token-check` as needed. For Glass Mode, use `pf-glass-check`.

---

## 5. Motion

- Motion is purposeful (attention, state change, continuity) — not decoration that delays tasks.
- Durations feel PF-appropriate: short UI feedback (~150–250ms); larger entrances ~300–500ms unless a PF component defines otherwise.
- Easing feels natural (ease-out enters, ease-in exits); avoid linear except continuous/indeterminate progress.
- Honors `prefers-reduced-motion` — reduced or instant variant available.
- No layout shift, jank, or animations that block interaction or trap focus.

**PF tip:** Prefer component-built transitions (Modal, Drawer, Alert) over custom keyframes. Flag motion that violates reduced-motion or delays primary actions.

---

## 6. Component states

- Interactive elements expose **default, hover, focus-visible, active, and disabled** (and aria-disabled when a tooltip must remain discoverable).
- Visible focus uses PatternFly focus treatment — don’t remove outline without a PF focus-ring replacement (`--pf-t--global--focus-ring--*`).
- **Loading, empty, and error** states are designed (Spinner/Skeleton, EmptyState, Alert/HelperText) — not only the happy path.
- Primary vs secondary vs tertiary / link buttons are clearly differentiated via PF Button variants — not color inventiveness alone.
- Destructive actions use danger variants + confirmation where appropriate.
- Pointer/touch targets meet WCAG **2.5.8** (≥24×24 CSS px minimum) and are comfortable in product chrome; denser tables still keep separable hit areas.
- Links look like links; buttons look like buttons; clickable Cards/rows have clear affordances and keyboard equivalents.

**PF tip:** Invoke `pf-state-audit`, `pf-a11y-keyboard`, `pf-review`. Prefer PF components (Modal, Dropdown, Select, etc.) so states come built-in.

---

## 7. Accessibility

- Semantic structure: landmarks, heading order, correct `button` vs `a`, lists for lists.
- ARIA only fills gaps PatternFly doesn’t already handle; no redundant/conflicting roles on PF components.
- Images have meaningful `alt` (or empty if decorative); icon-only controls have accessible names.
- Form controls have associated labels; errors are linked/announced (HelperText, `aria-invalid`, Alert).
- Full keyboard operability; logical focus order; focus never lost when opening/closing overlays (Modal/Drawer return focus).
- Experience parity: no essential actions only on hover; hover information also available on focus.
- Color contrast (see §4); supports zoom/reflow (200% / 400% expectations per WCAG); reduced motion (see §5).
- Status messages can be programmatically determined (live regions / Alert patterns).

**PF tip:** Invoke `pf-a11y-audit` and, on live prototypes, `pf-a11y-keyboard`. PatternFly targets WCAG 2.2 AA.

---

## 8. Responsiveness

- Layouts use PF breakpoints / responsive props (Grid, Flex, Toolbar collapse, Pagination, Drawer) — not fixed widths that overflow.
- No unintended horizontal scroll; content isn’t clipped or overlapping at common widths (≈320–1450+).
- Navigation and primary actions remain reachable on small viewports (hamburger / Drawer / stacked Toolbar).
- Touch vs pointer: adequate spacing; no hover-only essential UI.
- Images/media keep aspect ratio; charts remain readable or provide an alternative at narrow widths.
- Masthead / PageSection behavior remains coherent when sidebar collapses.

**PF tip:** Check `--pf-t--global--breakpoint--*` usage and component responsive APIs before inventing custom breakpoints.

---

## 9. Content & copy

- Headlines clear and specific; scannable; avoids unexplained jargon (or explains Red Hat product terms on first use).
- CTA labels describe the action (“Create cluster”, “Download logs”) — not generic “Submit” / “OK” when the action is specific.
- Microcopy guides: placeholders aren’t labels; helper text and errors are human and actionable.
- Empty states explain what / why / next action (PF EmptyState pattern).
- No misleading states (e.g. success toast when the action failed; “Saved” without persistence).
- Voice matches Red Hat / product tone: clear, helpful, concise — not playful at the cost of clarity in admin UIs.

**PF tip:** For AI/chat surfaces, also run `pf-ai-audit` and PF microcopy norms when applicable.

---

## 10. Consistency & brand (PatternFly + Red Hat)

- Design tokens reused (color, type, spacing, radius, shadow, focus) — no one-off values in high-fi / code.
- Corner radii, borders, and elevations match PF semantic tokens — not mixed shadow systems.
- Icons are PatternFly / RHDS icons at consistent sizes; stroke/weight consistent (`pf-icon-finder` when unsure).
- Custom components are justified; otherwise use PF React / layout primitives.
- Visual language matches the product family across screens (same Button hierarchy, Alert usage, table patterns).
- Red Hat brand signals aren’t distorted (logo misuse, off-brand illustration styles in product chrome, unauthorized purple/glow UI tropes that fight PF).
- Dark theme / theme switch (if in scope) uses PF theme tokens, not inverted one-offs.

**PF tip:** For code/PRs/prototypes, start with `pf-assist` → `pf-review`, then design-audit scanners. For Figma, `pf-figma-check` / `pf-figma-token-check`.
