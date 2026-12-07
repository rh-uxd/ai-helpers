# Design Review Checklist (universal)

Product-agnostic prompts for design critique. Use as a guide — not a scorecard. Prefer concrete evidence (measurements, contrast ratios, DOM/ARIA, frame names) over impressions.

**When to use:** Default for any artifact that is **not** PatternFly-signaled. For PF / Red Hat product UI, use [checklist.md](checklist.md) instead.

**How to use with `uxd-critique`**

- Walk dimensions that match the current stage ([norms.md](norms.md)).
- **High-Fidelity:** cover thoroughly.
- **Mid-Fidelity:** favor §§1, 6 (flows/affordances), 8–9; skip pixel/token perfection unless asked.
- **Early Exploration:** hierarchy, IA, and user alignment only.
- Turn gaps into scannable findings (observation + impact + concrete suggestion).
- Respect presenter **constraints**; never suggest violating legal, brand, or technical hard limits.

**Baseline defaults (unless constraints say otherwise)**

- Accessibility target: **WCAG 2.2 Level AA**.
- Prefer the product’s existing design system / component library when one exists — don’t invent a parallel system.
- Don’t assume PatternFly tokens, Red Hat fonts, or PF components.

---

## 1. Visual hierarchy & layout

- One clear focal point; obvious primary action.
- Scan path follows importance (size, weight, color, position).
- Related items grouped; unrelated items separated.
- Alignment is intentional (shared edges, consistent columns/grids) — no near-miss layouts.
- Whitespace structures the page; density matches the product (roomy onboarding vs dense admin tables).

## 2. Typography

- Type scale has clear steps (heading vs body vs meta); sizes aren’t arbitrary one-offs relative to the system in use.
- Body line-length stays readable; hierarchy matches semantic heading order when markup exists.
- Weight and size support scanning; decorative type doesn’t undermine clarity.

## 3. Spacing & rhythm

- Gaps and padding feel consistent within the screen’s own system.
- Stacks and toolbars don’t collide; actions have clear separation.
- Touch/mobile layouts aren’t cramped like dense desktop chrome unless density is intentional.

## 4. Color & contrast

- Text and meaningful UI meet WCAG AA contrast (body/UI ≥ 4.5:1; large text / meaningful non-text ≥ 3:1 as applicable).
- Status and required fields don’t rely on color alone.
- Disabled / placeholder styles read as inactive but remain distinguishable.
- Honor stated brand color constraints; don’t invent a new palette.

## 5. Motion

- Motion is purposeful, not delaying.
- Respects `prefers-reduced-motion` when applicable.
- No layout shift or animation that traps focus or blocks primary actions.

## 6. Component states

- Interactive elements expose default, hover, focus-visible, active, and disabled as needed.
- Visible focus is clear; don’t remove outlines without an equivalent.
- Loading, empty, and error states exist for data-dependent UI — not only the happy path.
- Primary vs secondary actions are visually distinct.
- Destructive actions have confirmation when irreversible.
- Targets meet comfortable hit areas (WCAG 2.5.8 ≥ 24×24 CSS px minimum).

## 7. Accessibility

- Semantic structure: landmarks, heading order, correct control types.
- Icon-only controls have accessible names; form fields have labels; errors are associated.
- Full keyboard operability; logical focus order; focus returns from overlays.
- Essential actions aren’t hover-only.
- Status messages can be programmatically determined when dynamic.

## 8. Responsiveness

- No unintended horizontal scroll at common widths (~320–1450+).
- Primary actions remain reachable on small viewports.
- Content isn’t clipped or overlapping; media keeps usable aspect ratios.

## 9. Content & copy

- Headlines and CTAs are specific; jargon is explained or avoided per audience.
- Helper text and errors are actionable.
- Empty states explain what / why / next action.
- States aren’t misleading (e.g. success when the action failed).

## 10. Consistency

- Patterns reuse the product’s established controls and spacing language.
- Icons and controls are consistent in size and affordance.
- Custom one-offs are justified; otherwise match existing patterns.
- Visual language matches other screens in the same product family when those are in scope.
