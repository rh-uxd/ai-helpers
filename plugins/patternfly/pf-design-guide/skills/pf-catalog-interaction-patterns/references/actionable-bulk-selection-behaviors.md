# Actionable bulk selection for high-frequency decisions

Use this composition for repeated bulk decisions, such as Approvals, using Table, Checkbox, Toolbar/header actions, Button, Tooltip, and Modal. These are source-backed application behaviors, not automatic component guarantees or a universal table-selection policy.

## Scope before composition

The source's ordinary bulk-action pattern places actions in a toolbar kebab to the right of the primary button. Its **high-frequency decision exception** exposes decision actions directly in a header toolbar instead. Choose that exception only when the task calls for it; do not move every table's actions into an always-visible header.

## Coordinated behavior (B1–B5)

Track selected row identities independently of the currently rendered page, row actionability and row-scoped permission, filter/sort state, and transient dialog note state.

| ID | Condition / transition | Required behavior | Verify |
|----|------------------------|-------------------|--------|
| B1 | A row is actionable, such as a pending decision | Offer a selection Checkbox. If permission for that row's scope is absent, disable selection. | Mix permitted and non-permitted actionable rows; only the permitted ones can be selected. |
| B1 | A row is already decided or completed | Render no selection checkbox, rather than a selectable or merely disabled checkbox. | Mix pending and completed rows; completed rows have no checkbox. |
| B2 | User changes pages | Preserve selection across pagination, including selections not rendered on the new page. | Select on page 1, visit page 2 and return; page 1 selection remains. |
| B2 | Filter or sort changes | Clear selection on either change. | Test filter and sort independently starting with selections on more than one page. |
| B3 | User invokes header select-all | Select only selectable rows on the **current page**, excluding non-actionable and permission-disabled rows. This is not select-all-results. | Preserve existing off-page selection under B2, but do not newly select unseen rows or count disabled/completed rows as selected. |
| B4 | High-frequency decision composition | Expose decision Buttons directly in the header toolbar, not hidden in its kebab; show “{n} selected” when selection is greater than zero. | Check both zero and positive counts, including selection retained from another page. |
| B4 | No rows selected | Keep the decision actions present but disabled, with a Tooltip explaining that at least one item must be selected to take action. | Zero selection cannot launch a decision. The explanation remains available; use version-matched accessible disabled-control guidance. |
| B5 | User cancels a decision Modal, then reopens it | Cancel closes the dialog **without clearing selection**; reopening resets note fields. | Enter a note, cancel, and reopen: the same rows are selected and the prior note is gone. Selection and dialog draft state have separate lifetimes. |

These rules specify observable transitions, not an exhaustive list of selection-clearing events. Do not say that **only** filter/sort changes can ever clear selection: post-operation and background-change policies remain unspecified. B5 requires an empty note on reopen, not a particular draft-storage/deletion time or a live-versus-snapshotted dialog selection model. Do not invent those implementation policies.

## Baseline overlap and unresolved boundaries

- [Table selection](https://www.patternfly.org/components/table#selectable-with-checkbox) supplies row/header selection; current-page selection is baseline context, not a new PatternFly capability.
- [Toolbar guidance](https://www.patternfly.org/components/toolbar/design-guidelines/) already covers bulk selectors, partial selection, direct action buttons, and responsive overflow. The extracted delta is actionable-row eligibility and scoped permission, persistence/reset transitions, and selection-preserving dialog cancellation with fresh notes.
- **Responsive conflict remains open:** the source exception says header actions are always visible and not in a kebab, while baseline Toolbar guidance permits primary/secondary actions to collapse into overflow at smaller sizes. Flag this conflict for a product/design decision. Do not invent a breakpoint, claim mobile overflow is forbidden everywhere, or silently collapse these exception actions.
- Approval/rejection note requiredness, note length, icons, application wrappers, and authorization endpoints are product-specific details, not reusable requirements here.
- All-results selection, partial-failure behavior, post-success selection clearing, and background permission/status-change selection pruning are **unspecified**. Ask for policy when needed rather than declaring a reconciliation algorithm or inferring it from Cancel. This reference does not define select-all deselection behavior beyond baseline documentation.

## Exact provenance

Behavior IDs refer to the B1–B5 sections in [FELT-6318](https://redhat.atlassian.net/browse/FELT-6318), whose full description was read December 12, 2026. No numerical source locators were visible in that ticket description. Do not invent ticket line numbers or treat ticket sections as source line numbers. The shared team Definition of Done is not product acceptance criteria.

The original MegaSkill identified via [UXDOPS-2789](https://redhat.atlassian.net/browse/UXDOPS-2789) is `automation-nexus/nexus-combined`, `.claude/skills/frontend-patternfly-ux/SKILL.md`, pinned to commit `3dad0a62316e5ed9ece109ac8a1a88fbb9dc2b9c`, retrieved and checked December 12, 2026. Its “Bulk Actions” section contains the following verified passages:

| Ticket section (not source lines) | Immutable source locator | Verified scope |
|---|---|---|
| Ordinary pattern / exception boundary | [L949–959](https://github.com/automation-nexus/nexus-combined/blob/3dad0a62316e5ed9ece109ac8a1a88fbb9dc2b9c/.claude/skills/frontend-patternfly-ux/SKILL.md#L949-L959) | Toolbar kebab is ordinary; direct header decisions are the Approvals exception. |
| B1 | [L963–964](https://github.com/automation-nexus/nexus-combined/blob/3dad0a62316e5ed9ece109ac8a1a88fbb9dc2b9c/.claude/skills/frontend-patternfly-ux/SKILL.md#L963-L964) | Only actionable rows get checkboxes; permission gates row selection. |
| B2 | [L965](https://github.com/automation-nexus/nexus-combined/blob/3dad0a62316e5ed9ece109ac8a1a88fbb9dc2b9c/.claude/skills/frontend-patternfly-ux/SKILL.md#L965) | Pagination persists; filter/sort clears. |
| B3 | [L966](https://github.com/automation-nexus/nexus-combined/blob/3dad0a62316e5ed9ece109ac8a1a88fbb9dc2b9c/.claude/skills/frontend-patternfly-ux/SKILL.md#L966) | Header selection is selectable current-page rows only. |
| B4 | [L970–974](https://github.com/automation-nexus/nexus-combined/blob/3dad0a62316e5ed9ece109ac8a1a88fbb9dc2b9c/.claude/skills/frontend-patternfly-ux/SKILL.md#L970-L974) | Visible header actions, positive count, disabled explanation at zero. Product button styling/icons are excluded. |
| B5 | [L984](https://github.com/automation-nexus/nexus-combined/blob/3dad0a62316e5ed9ece109ac8a1a88fbb9dc2b9c/.claude/skills/frontend-patternfly-ux/SKILL.md#L984) | Cancel preserves selection; reopening resets notes. |

Baseline Toolbar comparison was checked against [the immutable design guidance](https://github.com/patternfly/patternfly-org/blob/7637a02a651895ca568938e71621ecc717224e44/packages/documentation-site/patternfly-docs/content/components/toolbar/toolbar.md), specifically “Bulk selector,” “Button group,” “Overflow menu,” and “Mobile toolbars.” No behavioral disagreement between the ticket and pinned MegaSkill was found; the responsive tension above is retained, not resolved by this extraction.
