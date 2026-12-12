# Resource-detail behaviors

Two separate applicability sections follow: deleted related-resource references across lists/details, and structured-data panels in workflow builders. These are source-backed application coordination behaviors, not new PatternFly component guarantees or universal product policy. A resource detail page does not automatically need a data-panel switcher.

## Deleted related-resource references (R1)

**Applicability:** A list/table cell or resource detail value references a related resource known to have been soft-deleted. This does not establish treatment for unknown, inaccessible, or temporarily unavailable resources.

**Required state/data:** The related resource's display text and known soft-deletion state.

**Behavior:** Replace the related resource's dead navigation link with plain text. Pair it with a **Deleted** Label wrapped in a Tooltip explaining that the related resource was deleted. Use the same semantics for that relation in a Table/list and a DescriptionList/detail value. A tooltip on a still-clickable dead link is not a replacement; nor is simply disabling the link or removing the identifying text.

**Verify:** Inspect the same deleted relation in a list and its detail view: name remains visible, no dead resource anchor/navigation remains, Deleted is visible, and its tooltip explains the deletion on both surfaces. This rule does not require removing valid navigation to other resources.

## Workflow structured-data panels (R2–R4)

**Applicability:** Input/output panels displaying structured data in a workflow builder. Do not generalize these capabilities or defaults to every resource detail page or every structured dataset.

**Required state/data:** Whether panel data exists, the workflow input/output context, and the context's supported views and default. Product-provided view choices must be explicit; the source does not define view-applicability tests.

### Coordinated views (R2)

Use a ToggleGroup to switch representations of the panel's data:

| View | Data behavior | PatternFly mapping |
|------|---------------|--------------------|
| Schema | Show data shape with type labels; read-only, not a schema editor | TreeView |
| Table | Derive column headers from data keys | Table |
| JSON | Formatted, searchable, read-only JSON | CodeEditor |

These mappings explain the source's modes; they do **not** mandate all three for every dataset. Do not invent shape/type/size thresholds to choose applicable modes. If the requested view set is unspecified, ask for product evidence or a reviewed decision rather than presenting a new algorithm as sourced guidance.

### Data presence and capabilities (R3–R4)

- **Data exists:** show the view switcher and the selected representation.
- **No data:** hide the switcher and show an EmptyState instead. Do not leave a disabled switcher beside the empty state. Verify populated → empty and empty → populated transitions.
- **Defaults:** preserve context-specific defaults. JSON for output and Schema for input are source examples, not mandatory global defaults or a universal Schema default.
- **Workflow output:** read-only, with no drag-and-drop, including in Schema mode. Changing the selected view must not enable editing or dragging.
- **Workflow input:** may optionally allow dragging from schema fields. Read-only schema inspection is distinct from dragging a field; optional dragging does not turn the schema into an editor. Its absence is not a defect under R4. Do not add drag-and-drop as a new implementation mandate.

**Verify:** For a populated panel, check the agreed view set, data-key Table columns, a typed read-only Schema tree, and formatted searchable read-only JSON when those modes are provided. With no data, confirm no switcher remains and the empty state is shown. Compare output inspection (no editing/dragging) with input both with and without optional schema-field dragging. Verify the context's chosen default rather than enforcing one globally.

## Exact provenance and extraction boundaries

R1–R4 identify the behaviors in [FELT-6323](https://redhat.atlassian.net/browse/FELT-6323). The original MegaSkill was identified through [UXDOPS-2789](https://redhat.atlassian.net/browse/UXDOPS-2789). Source links pin `.claude/skills/frontend-patternfly-ux/SKILL.md` in `automation-nexus/nexus-combined` to commit `3dad0a62316e5ed9ece109ac8a1a88fbb9dc2b9c`, retrieved and verified December 11, 2026.

The ticket's **M** locators refer to a different, unspecified snapshot. They are not line numbers in this pinned revision; the table preserves both locators rather than silently treating them as identical.

| ID | Ticket locator | Verified pinned passage | Extraction boundary |
|----|----------------|-------------------------|---------------------|
| R1 | Deleted-Entity Reference Indicator, M L1170–1172 | [L1146–L1148](https://github.com/automation-nexus/nexus-combined/blob/3dad0a62316e5ed9ece109ac8a1a88fbb9dc2b9c/.claude/skills/frontend-patternfly-ux/SKILL.md#L1146-L1148) | Plain text instead of a dead link, Deleted indicator and explanation consistently across list/detail. Color and identifier styling are not extracted. |
| R2 | Data Panel View Modes, M L1406–L1416 | [L1382–L1392](https://github.com/automation-nexus/nexus-combined/blob/3dad0a62316e5ed9ece109ac8a1a88fbb9dc2b9c/.claude/skills/frontend-patternfly-ux/SKILL.md#L1382-L1392) | Workflow data representations and switching. The product's DataTableView/ViewToggle wrappers are not PatternFly APIs or required dependencies; map their roles to Table/ToggleGroup. |
| R3 | M L1418 | [L1394](https://github.com/automation-nexus/nexus-combined/blob/3dad0a62316e5ed9ece109ac8a1a88fbb9dc2b9c/.claude/skills/frontend-patternfly-ux/SKILL.md#L1394) | Data presence controls switcher versus empty state. No universal data-emptiness predicate is specified. |
| R4 | M L1419–L1420 | [L1395–L1396](https://github.com/automation-nexus/nexus-combined/blob/3dad0a62316e5ed9ece109ac8a1a88fbb9dc2b9c/.claude/skills/frontend-patternfly-ux/SKILL.md#L1395-L1396) | Context-specific default examples; output read-only/no dragging, input schema-field dragging optional. |

**Unresolved applicability gap:** The supplied ANS-DATA-014 proposes showing only applicable views, but the verified MegaSkill passage supplies no applicability tests. Preserve that gap; neither requiring all three everywhere nor inventing a selection algorithm resolves it. Seek source evidence or a separate reviewed product decision. Such a decision must not be attributed to R2.

**Excluded:** Syn* or other product wrappers, exact heights, fullscreen implementations, identifier styling, colors, generic code-copy behavior, and basic copy/expand controls. Do not export surrounding product implementation details as behavioral requirements.

## Official component guidance (baseline, not the new behavior)

- [Toggle group design](https://www.patternfly.org/components/toggle-group/design-guidelines/) covers basic view switching.
- [Tree view design](https://www.patternfly.org/components/tree-view/design-guidelines/) and [Code editor design](https://www.patternfly.org/components/code-editor/design-guidelines/) cover their basic uses.
- [Tooltip design](https://www.patternfly.org/components/tooltip/design-guidelines/) and [Label design](https://www.patternfly.org/components/label/design-guidelines/) cover supplemental information and status presentation.

Retrieve version-matched documentation and examples through PatternFly MCP when available. These component guides do not establish deleted-reference semantics or workflow panel capability policy.
