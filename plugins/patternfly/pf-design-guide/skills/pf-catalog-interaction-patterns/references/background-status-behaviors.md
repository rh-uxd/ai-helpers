# Background resource-status feedback

Use for background health/status transitions on resource lists, detail pages, or canvases. These are application coordination rules composed with Alert, AlertGroup, and existing resource status Labels, not automatic component guarantees. Keep an entity's visible state distinct from the notification describing its transition.

## Coordinated behavior (A1–A4)

| ID | Situation | Required behavior | Verify |
|----|-----------|-------------------|--------|
| A1 | A resource changes status asynchronously, potentially while attention is elsewhere | Route feedback through the **shared application toast system**, backed by Alert/AlertGroup, rather than a bespoke positioned overlay. Include the affected **entity name in the notification description**. | While viewing another area, transition a named integration to failed. Its toast identifies that integration and uses the shared stacking/dismissal path, not an absolutely positioned Alert with local dismiss/z-index/pointer-events machinery. |
| A2 | Success is already evident from an inline control change, confirming navigation, a saved-state indicator, or visibly updated bulk rows | A success toast is **not required**. This permits omitting redundant feedback; it does not prohibit success toasts or suppress errors. | Update bulk status and visibly refetch rows; omission is allowed. Separately verify a newly created resource still gets a success toast even if visible. |
| A2 | Creation, an error, or an alert carrying essential context | Preserve **creation success toasts**, **error feedback**, and **essential-context alerts** despite the redundancy permission. | A create action still confirms creation; an error remains surfaced; disabling an administrator still communicates the sign-out warning, even if the toggle visibly updates. |
| A3 | The primary action succeeds but a dependent, non-fatal step fails | Show a **persistent warning toast** instead of the normal auto-dismissing success toast. Describe both the successful primary outcome and the dependent failure, identifying the entity. Disable automatic dismissal (source application option: `autoDismiss: false`). | Publishing succeeds but schedule sync fails: the warning remains available for follow-up; neither clean success nor total publish failure misrepresents the outcome. Persistent does not mean non-dismissible. |
| A4 | Page-level data loading fails | Render the error **inside the content frame** while preserving the page header and application shell, including navigation away. | Fail list or detail loading: the error occupies the content frame; header and shell remain visible and the user can navigate away. Do not replace the entire shell with an error screen. |

## Component mapping and reuse boundaries

- **Alert / AlertGroup:** reuse the application's shared toast path for A1/A3. `useAlerts()` is the source application's hook, not a PatternFly API or a requirement to introduce that exact hook in every application. Likewise `autoDismiss` belongs to that application API; consult version-matched component docs rather than passing it blindly to Alert.
- **Label:** resource status on a list row or detail view is persistent entity context; it is not itself the shared background notification system. A visible Label does not establish a blanket exemption from A1. A2 permits omitting redundant **success** toasts, not background error feedback.
- **Page / content frame:** A4 preserves the surrounding header and shell. The source's `NxPanel`, `NxPageBody isCentered`, and `NxErrorState` are application wrappers, not required public PatternFly exports.

For ordinary Alert severity, toast versus inline placement, dismissal, and timeout behavior, reuse the [PatternFly Alert guidelines](https://www.patternfly.org/components/alert/design-guidelines/). Do not duplicate those rules here or infer a universal timeout. The delta is shared routing plus entity context, redundant-success exceptions, the qualified-success warning, and error containment. For asynchronous **form submission and retry**, use the separate [form/wizard contribution, PR #84](https://github.com/rh-uxd/ai-helpers/pull/84); this reference does not fork that workflow or assume it is merged.

## Status indicators: use status Labels, not nonstatus colors

Apply this flag to **every resource health/status indicator** on lists, detail pages, and canvases: use a PatternFly **status Label with its defined status color and icon**, alongside meaningful status text. A generic nonstatus label colored red, green, or blue is not an equivalent status indicator. Use the same product-approved status mapping on every surface. Tags, categories, and filter selections remain nonstatus labels; do not convert them all to statuses.

For PatternFly React v6, use Label's `status` prop (`success`, `warning`, `danger`, `info`, or `custom`) rather than only `color`. For example, when the product maps Failed to danger, use `<Label status="danger">Failed</Label>`, not `<Label color="red">Failed</Label>`. Built-in statuses supply their appropriate icon and color; an explicit `icon` overrides that default, so do not replace it casually. For a product-specific custom status, use the approved mapping and icon; ask for missing semantics rather than inventing `status="error"`, `status="pending"`, or other unsupported values. Check version-matched APIs before implementation.

Verify each health/status indicator has the semantic status styling, corresponding icon, and readable status text consistently across surfaces, while ordinary tags retain nonstatus styling. This is entity context, not an Alert variant or a substitute for A1 error feedback.

This additional component guidance comes from the [PatternFly Label guidelines](https://www.patternfly.org/components/label/design-guidelines/) and [React Label API](https://www.patternfly.org/components/label/react/), not a newly extracted A1–A4 rule from the pinned MegaSkill.

## Exact provenance and locator differences

[FELT-6320](https://redhat.atlassian.net/browse/FELT-6320) supplies A1–A4. Original MegaSkill: `.claude/skills/frontend-patternfly-ux/SKILL.md` in `automation-nexus/nexus-combined`, identified through [UXDOPS-2789](https://redhat.atlassian.net/browse/UXDOPS-2789), pinned to commit `3dad0a62316e5ed9ece109ac8a1a88fbb9dc2b9c`.

Ticket M locators belong to an unspecified ticket snapshot; they are **not** line numbers in this immutable revision. The snapshot offset is unresolved; no behavioral conflict was found in these mapped passages.

| Behavior | Ticket locator (M) | Verified immutable passage |
|----------|--------------------|----------------------------|
| A1 shared background toast routing | Async / Background Status Changes L935–937 | [L911–913](https://github.com/automation-nexus/nexus-combined/blob/3dad0a62316e5ed9ece109ac8a1a88fbb9dc2b9c/.claude/skills/frontend-patternfly-ux/SKILL.md#L911-L913) |
| A1 entity name in description | Success Feedback L917 | [L893](https://github.com/automation-nexus/nexus-combined/blob/3dad0a62316e5ed9ece109ac8a1a88fbb9dc2b9c/.claude/skills/frontend-patternfly-ux/SKILL.md#L893) (success-feedback source context; ticket applies entity context to A1) |
| A2 redundant-success permission and exceptions | Success Feedback L920–933 | [L896–909](https://github.com/automation-nexus/nexus-combined/blob/3dad0a62316e5ed9ece109ac8a1a88fbb9dc2b9c/.claude/skills/frontend-patternfly-ux/SKILL.md#L896-L909) |
| A3 dependent non-fatal failure after primary success | Partial success (non-fatal failure) warnings L939 | [L915](https://github.com/automation-nexus/nexus-combined/blob/3dad0a62316e5ed9ece109ac8a1a88fbb9dc2b9c/.claude/skills/frontend-patternfly-ux/SKILL.md#L915) (worded “Persistent warning toast for partial-success outcomes” in this revision) |
| A4 contain page error, preserve shell | Error Feedback L948 | [L924](https://github.com/automation-nexus/nexus-combined/blob/3dad0a62316e5ed9ece109ac8a1a88fbb9dc2b9c/.claude/skills/frontend-patternfly-ux/SKILL.md#L924) |

## Deliberate limits

No universal polling, WebSocket, timeout, stale-event ordering, or retry policy is specified here. The neighboring polling passage (ticket M941; pinned L917) is conditional infrastructure advice and is outside this extraction. Notification history, unread/read counts, and retained-data refresh-failure UX are also outside A1–A4. Do not add these as acceptance criteria or treat exclusions as universal bans on separately reviewed product decisions. Shared team Definition of Done is not product behavior.
