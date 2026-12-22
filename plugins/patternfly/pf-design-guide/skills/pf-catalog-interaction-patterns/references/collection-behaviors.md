# Collection surface behaviors

Use this reference when a Table, Toolbar, Pagination, EmptyState, and loading/error feedback work together as one collection view. These are application-level coordination behaviors, not new PatternFly component guarantees or adopted cross-product policy.

Baseline component guidance is not repeated here. Table Design covers column sorting and selection controls; Pagination Design covers pagination controls and unknown-total presentation; Empty State Design covers state types and recovery actions. This reference adds only URL/query coordination, refetch toolbar behavior, state branching, and duplicate-action coordination.

## Server-sorted list state

**Applicability:** List views where the server performs sorting.

**Required state/data:** Active sort column and direction, current page or pagination position, and the URL query parameters that carry the sort state. Pagination position need not be URL-backed.

**Default behavior:**

1. Preserve sort state in the URL so reload, back/forward, and shared links restore the same ordering.
2. When sorting changes, reset pagination to the beginning. The previous page position no longer refers to the same rows.

**Exceptions:** Do not assume filters, page size, or cursors are URL-backed because sorting is. State explicitly which parts of the view state live in the URL. Parameter names and sort-direction encoding are application choices.

**Verify:** Change the sort from a later page and confirm the first page loads. Reload and navigate back/forward, and confirm the sort is restored.

## Filters and cursor pagination in history lists

**Applicability:** Time-ordered execution or history lists. Coordinate their filters with cursor pagination; do not generalize the cursor choice to every list.

**Required state/data:** Active filters, current cursor, and the cursor history needed to support the pagination controls in use.

**Default behavior:**

1. Coordinate filters and cursor pagination as one query state.
2. When any filter changes, reset the cursor to the beginning. An old cursor is not valid for a different result set.

**Exceptions:** Pagination choices outside time-ordered execution/history lists, including any item-count threshold, are product policy. Do not adopt a fixed threshold as a universal rule or abandon cursor pagination for a history list merely because its current result count is small. Filters and cursors are not URL-backed unless the application says so.

**Verify:** Advance past the first page, change a filter, and confirm the first results for the new filter are shown. Confirm the previous cursor is not sent.

## Toolbar state during refetch

**Applicability:** List refetches (for example after a filter, sort, or page change) where the Toolbar's filter and action controls would otherwise accept input against stale or in-flight state.

**Required state/data:** Refetch-in-progress status for the collection query.

**Default behavior:**

1. While the list refetches, disable the collection Toolbar's wrapped filter and action controls as one group.
2. Provide a screen-reader legend for that disabled group, so assistive technology users learn why the controls are unavailable.

**Exceptions:** Scope this to the collection Toolbar's filter/action group. Do not extend it to every control on the page. This reference does not define a retained-row policy or a live-region announcement policy; add those only as separately reviewed decisions.

**Verify:** Trigger a refetch and confirm the grouped controls are disabled and the legend is exposed to a screen reader. Confirm they re-enable when the refetch settles, including on error.

## Collection state branching

**Applicability:** Collection views with a filter bar and a result area.

**Required state/data:** Query status (loading/error), whether any results exist, and whether any filters are active.

**Branching (C4 current-condition formulation):** After the product confirms what qualifies as truly empty, branch in this order:

1. **Query loading or error:** show loading or error feedback.
2. **Truly empty, no active filters:** show the empty state and hide the filter bar, since there is nothing to filter.
3. **Data, or an active-filter empty result:** keep the filter bar. Render filtered-empty content inside the result area, so users can adjust or clear filters.

**Unresolved filter-visibility conflict:** The two source snapshots use different line numbers:

| Formulation | Ticket’s M snapshot | Pinned GitHub snapshot |
|-------------|---------------------|------------------------|
| Hide filters only when the resource has never had data | M L301 | L287 |
| Hide filters when current data and active filters are absent | M L495 | L478 |

First use and active-filter empty results are unambiguous; a previously populated, now-empty unfiltered resource is not. Do not silently choose either formulation, invent historical-state tracking, or claim the conflict resolved. Request source evidence or an explicit later review decision before implementing that ambiguous branch.

**Verify:** Cover loading and error before interpreting an empty response; first use with no data/no filters (filter bar hidden); an active filter matching nothing (filter bar retained, empty content inside the results); and normal data. For previously populated, now-empty/no-filter views, record the unresolved decision rather than asserting either visibility outcome.

## Empty-state primary action

**Applicability:** Views where the empty state owns the primary create or configure action.

**Default behavior:** When the empty state shows that action, hide the equivalent page-header action rather than rendering it twice. Restore the equivalent header action when data exists and the empty-state action no longer owns that operation.

**Exceptions:** Applies only when both actions perform the same operation. Do not hide unrelated header actions.

**Verify:** In the truly empty state, exactly one create/configure action is present. Once data exists, the header action returns.

## Source mappings and applicability

C1–C5 are the behavior identifiers in [FELT-6316](https://redhat.atlassian.net/browse/FELT-6316). The original MegaSkill was identified through [UXDOPS-2789](https://redhat.atlassian.net/browse/UXDOPS-2789). The links below pin `.claude/skills/frontend-patternfly-ux/SKILL.md` in `automation-nexus/nexus-combined` to commit `3dad0a62316e5ed9ece109ac8a1a88fbb9dc2b9c` (verified December 11, 2026), rather than a moving branch.

| ID | Exact source | Applicability / extraction boundary |
|----|--------------|--------------------------------------|
| C1 | [Table Component, L307–L308](https://github.com/automation-nexus/nexus-combined/blob/3dad0a62316e5ed9ece109ac8a1a88fbb9dc2b9c/.claude/skills/frontend-patternfly-ux/SKILL.md#L307-L308) | Server-sorted lists: URL-backed sort and return to beginning on sort change. Product hook names and sort encoding are not exported. |
| C2 | [Run History Panel, L1764–L1769](https://github.com/automation-nexus/nexus-combined/blob/3dad0a62316e5ed9ece109ac8a1a88fbb9dc2b9c/.claude/skills/frontend-patternfly-ux/SKILL.md#L1764-L1769) | Time-ordered execution/history lists: filters coordinate with cursor pagination; filter changes reset the cursor. The approximately 20-item threshold is product policy, not a universal cutoff. |
| C3 | [List panel composition, L210–L216](https://github.com/automation-nexus/nexus-combined/blob/3dad0a62316e5ed9ece109ac8a1a88fbb9dc2b9c/.claude/skills/frontend-patternfly-ux/SKILL.md#L210-L216) | The wrapped toolbar filter/action group during refetch, with a screen-reader legend; not every page control. |
| C4 | [Three-state branching, L476–L479](https://github.com/automation-nexus/nexus-combined/blob/3dad0a62316e5ed9ece109ac8a1a88fbb9dc2b9c/.claude/skills/frontend-patternfly-ux/SKILL.md#L476-L479) and [conflicting filter visibility, L287](https://github.com/automation-nexus/nexus-combined/blob/3dad0a62316e5ed9ece109ac8a1a88fbb9dc2b9c/.claude/skills/frontend-patternfly-ux/SKILL.md#L287) | Query status first; first-use empty versus data/active filters; filtered-empty content inside results. The prior-data/no-filter case remains unresolved. |
| C5 | [CTA deduplication, L474](https://github.com/automation-nexus/nexus-combined/blob/3dad0a62316e5ed9ece109ac8a1a88fbb9dc2b9c/.claude/skills/frontend-patternfly-ux/SKILL.md#L474) | Empty states owning the primary create/configure action: hide the equivalent header action, not unrelated actions. |

The ticket's **M** line labels refer to a different, unspecified snapshot; they are not line numbers in this pinned revision. Its **M L226** refetch-group rule is independently supported here at L215. The supplied **ANS-DATA-002** extends that rule with retained content and announcements; those additions are not established by this source and are not requirements of C3.

## Negative example — unsupported scope expansion

**Incorrect extraction:** “C1–C5 also require resetting page size on sort, moving to the preceding page after deletion, enforcing stale-response ordering, and synchronizing top/bottom pagination.”

**Correct response:** None of those four policies is established by the mapped passages. Reset the pagination *position* for a sort change (C1), not the page size. Do not present deletion recovery, response ordering, or multiple-pagination synchronization as sourced requirements. They may be separate application decisions with their own evidence and review; they are not additions to this extraction. Likewise, sorting's URL backing does not establish URL-backed filters/cursors, and C3 does not mandate retained rows or live-region announcements.

## Official guidance

| Source | Use |
|--------|-----|
| [Table design guidelines](https://www.patternfly.org/components/table/design-guidelines/) | Baseline sorting and selection |
| [Pagination design guidelines](https://www.patternfly.org/components/pagination/design-guidelines/) | Pagination controls, unknown totals |
| [Toolbar design guidelines](https://www.patternfly.org/components/toolbar/design-guidelines/) | Filter and action grouping |
| [Empty state design guidelines](https://www.patternfly.org/components/empty-state/design-guidelines/) | State types and recovery actions |

If MCP is available, retrieve version-matched guidance and examples with `searchPatternFlyDocs` and `usePatternFlyDocs`. Otherwise use the linked guidance and state any verification gaps.
