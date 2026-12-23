# Filter composition and populated-selector filtering

Use this source-backed application composition for bounded enumerable filters and an already-populated project-style selector. It coordinates Toolbar, SearchInput, Select, Checkbox, Badge, and option-group actions; it is not an automatic guarantee of those components or a universal rule for resource pickers.

## States and transitions (F1–F4)

| ID | Condition | Coordinated behavior | Verification |
|----|-----------|----------------------|--------------|
| F1 | A bounded enumerable field such as status, type, or role can reasonably accept multiple values | Use a checkbox Select multi-select. Emit **one IN filter with a string-array value**, not independent equality filters for each option. Reserve a single-value dropdown for a field where only one value can reasonably apply. | Select two statuses and inspect the logical filter: one IN operation containing both strings. API encoding belongs to the adapter. |
| F2 | Options in that multi-select are selected or cleared | Show the selected count as a Badge on the toggle. Put Select All and Clear All actions **above the option list**. | Select two, then clear: verify the count follows selection and both group actions precede the options. Exact zero-state wording is not specified. |
| F3 | A filter dropdown has fewer than 10 **static** options in the originating product | Hide its SearchInput. Ten is the source product's threshold, not a universal PatternFly cutoff. | Compare a small static list to the asynchronous case; do not hide search merely because an asynchronous result page currently has few entries. |
| F3 | A filter is asynchronous/server-side | Always show search, since it drives the server query; the small-static-list exception does not apply. | An asynchronous filter returning three options still has search. No new debounce or submission-key policy is implied. |
| F4 | An already-populated project-style selector is filtering | Preserve existing option **data** during filtering to avoid loading/error flashes. Show loading on the initial fetch only in this composition. | Compare initial fetch with a subsequent filter request: the first may show loading; the latter retains existing data instead of replacing the populated selector with loading/error flash states. |

**Unresolved scope:** F2 does not define whether Select All in a remote or searched option list means loaded options, matching options, or all server values. Ask for a product decision; do not silently choose all-results selection. This is option-group selection, not Table current-page bulk selection.

F4 concerns existing data during filtering. It does **not** establish selected-value persistence when options are replaced, indefinite retained data after a failed refresh, retry behavior, or a universal failure-recovery policy. Generalize the project name only for this composition; do not apply its continuity rule to every resource picker.

## Component roles and baseline overlap

- **Toolbar** composes the filter controls; collection-level visibility, chips, and reset ownership remain the separate [collection-surface work (FELT-6316)](https://redhat.atlassian.net/browse/FELT-6316), [PR #97](https://github.com/rh-uxd/ai-helpers/pull/97).
- **Select + Checkbox** present bounded multi-value choices; **Badge** communicates the selected count on the toggle.
- **SearchInput** is conditional for a small static option list but always available for server-side filtering.
- **Option-group actions** provide Select All / Clear All above options; a particular wrapper or component prop is not required.

[Select design](https://www.patternfly.org/components/menus/select/design-guidelines/) already covers typeahead, multi-selection, labeling, favorites, no-results, and loading more. [Search input design](https://www.patternfly.org/components/search-input/design-guidelines/) covers search interaction; [Toolbar design](https://www.patternfly.org/components/toolbar/design-guidelines/) covers control composition. Link those baselines rather than re-extracting them. Use version-matched documentation for implementation APIs.

## Exact provenance and scope limits

F1–F4 are the behavior IDs in [FELT-6317](https://redhat.atlassian.net/browse/FELT-6317). Original source identified through [UXDOPS-2789](https://redhat.atlassian.net/browse/UXDOPS-2789): `automation-nexus/nexus-combined`, `.claude/skills/frontend-patternfly-ux/SKILL.md`, pinned commit `3dad0a62316e5ed9ece109ac8a1a88fbb9dc2b9c`, retrieved December 12, 2026.

| Requirement | Ticket locator | Verified immutable source locator | Extraction |
|-------------|----------------|-----------------------------------|------------|
| F1 | F1, bounded enumerable multi-value filters | [Filter Bar Components, L290](https://github.com/automation-nexus/nexus-combined/blob/3dad0a62316e5ed9ece109ac8a1a88fbb9dc2b9c/.claude/skills/frontend-patternfly-ux/SKILL.md#L290) | One IN filter / string array; source-specific MultiSelectFilter wrapper and file path are adapters, not a required abstraction. |
| F2 | F2, count and option-group actions | [L290](https://github.com/automation-nexus/nexus-combined/blob/3dad0a62316e5ed9ece109ac8a1a88fbb9dc2b9c/.claude/skills/frontend-patternfly-ux/SKILL.md#L290) | Toggle count; Select All / Clear All above options. Remote/searched scope unspecified. |
| F3 | F3, static versus asynchronous dropdown search | [L289](https://github.com/automation-nexus/nexus-combined/blob/3dad0a62316e5ed9ece109ac8a1a88fbb9dc2b9c/.claude/skills/frontend-patternfly-ux/SKILL.md#L289) | Fewer than 10 static options; async always searchable. Threshold belongs to originating product. |
| F4 | F4, populated project-selector filtering | [Project Selector (with favorites), L380–389; continuity at L389](https://github.com/automation-nexus/nexus-combined/blob/3dad0a62316e5ed9ece109ac8a1a88fbb9dc2b9c/.claude/skills/frontend-patternfly-ux/SKILL.md#L380-L389) | Retain existing data during filtering; initial-fetch loading only in this composition. |

Ticket locators and pinned-source locators are distinct: the ticket's MegaSkill snapshot is unspecified. Its keyword-search note uses M L299, while the pinned revision places that baseline at [L285](https://github.com/automation-nexus/nexus-combined/blob/3dad0a62316e5ed9ece109ac8a1a88fbb9dc2b9c/.claude/skills/frontend-patternfly-ux/SKILL.md#L285). Do not relabel ticket numbers as immutable-source lines. Keyword contains-all-content is not a new extraction here. No behavioral conflict was found for F1–F4; the snapshot/locator mismatch remains unresolved.

Do not invent debounce timing, Apply/Enter commit semantics, cancellation, stale-response ordering, selected-value persistence across option replacement, retry behavior, or API serialization. The source's conflicting filled-versus-outline filter-chip guidance is excluded rather than resolved here. Chip styling and collection visibility/reset remain outside F1–F4.
