# PatternFly Interaction Catalog

Components indexed by the user interactions they support. Use this catalog to find the right component for a given interaction need.

**Important**: PatternFly does not trigger Popovers, Menus, or Dropdowns on hover. These are click-activated. Only Tooltip and Truncate respond to hover.

---

## Click — Single-click actions

### Toggle state (on/off)

| Component | Behavior |
|-----------|----------|
| Switch | Binary toggle with visible on/off state |
| ToggleGroup | Mutually exclusive or multi-select button group |
| Checkbox | Check/uncheck for multi-select scenarios |
| Radio | Select one option from a group |
| MenuToggle | Opens/closes an attached Menu or Select |

### Trigger action

| Component | Behavior |
|-----------|----------|
| Button | Primary action trigger; supports variants (primary, secondary, danger, link) |
| ActionList | Grouped actions, often in toolbars or card footers |
| OverflowMenu | Click to reveal additional actions that don't fit |

### Expand/collapse content

| Component | Behavior |
|-----------|----------|
| ExpandableSection | Click header to show/hide content region |
| Card (expandable) | Click toggle to expand card body |
| Accordion | Click item to expand; optionally collapses siblings |
| TreeView | Click node to expand/collapse children |
| DataList (expandable) | Click row to reveal detail content |
| Table (expandable) | Click row to reveal nested content |

### Open overlay

| Component | Behavior |
|-----------|----------|
| Modal | Click trigger to open; supported dismiss actions request closure (apply unsaved-work protection for editing workflows) |
| Drawer | Click trigger to slide panel in from edge |
| Popover | Click trigger to show contextual content (NOT hover) |
| Wizard | Click actions to progress through steps; validation-gated flows need application-owned eligibility checks |

### Navigate

| Component | Behavior |
|-----------|----------|
| Nav | Click item to navigate; supports nested groups |
| Breadcrumb | Click crumb to navigate up hierarchy |
| Tabs | Click tab to switch visible panel |
| Pagination | Click page number or prev/next to paginate |
| JumpLinks | Click link to scroll to section |

---

## Permission-aware routed navigation

For URL-owned detail tabs and permission coordination, use [permission-navigation-behaviors.md](permission-navigation-behaviors.md) (N1–N5). These are composition rules, not built-in authorization or routing guarantees of the components.

| Component | Composition responsibility |
|-----------|----------------------------|
| Tabs | Render permitted peer views; application router owns the active routed tab and context-specific fallback |
| Nav | Filter inaccessible destinations and omit groups with no permitted children; explicitly warn that hiding navigation does not block direct-URL access, which needs application authorization |
| Breadcrumb | Keep the resource current across peer detail tabs; never link an inaccessible parent |
| EmptyState | Present access-denied content when access is denied; no invented forbidden-default or zero-tab fallback |

---

## Hover — Hover-triggered behaviors

**PatternFly hover behaviors are limited by design.** Interactive content should be click-accessible.

| Component | Behavior |
|-----------|----------|
| Tooltip | Displays on hover after configurable delay; auto-positions |
| Truncate | Shows full text on hover when content overflows |
| Table (hoverable rows) | Visual hover state for row; does NOT trigger actions |
| DataList (hoverable rows) | Visual hover state; does NOT trigger actions |

**Not hover-triggered** (common misconception):
- Popover — click only
- Menu — click only
- Select — click only

---

## Keyboard — Keyboard interaction patterns

### Arrow navigation

| Component | Keys | Behavior |
|-----------|------|----------|
| Menu | ↑↓ | Move focus between items |
| Select | ↑↓ | Navigate options |
| Tabs | ←→ | Move between tabs (horizontal); ↑↓ (vertical) |
| Nav | ↑↓ | Navigate items within a group |
| TreeView | ↑↓←→ | Navigate and expand/collapse nodes |
| DataList | ↑↓ | Navigate rows |
| Table | ↑↓ | Navigate rows (when keyboard navigation enabled) |
| Calendar | ←→↑↓ | Navigate dates |
| DualListSelector | ↑↓ | Navigate items in each pane |

### Type-ahead / search

| Component | Behavior |
|-----------|----------|
| Select (typeahead) | Type to filter options |
| Menu (searchable) | Type in search input to filter |
| ComboBox | Type to filter or enter custom value |
| TreeView (searchable) | Type to filter visible nodes |

### Enter/Space activation

| Component | Behavior |
|-----------|----------|
| Button | Activates on Enter or Space |
| Checkbox | Toggles on Space |
| Radio | Selects on Space |
| Switch | Toggles on Space |
| MenuToggle | Opens menu on Enter or Space |
| ExpandableSection | Toggles on Enter or Space |
| Accordion item | Expands on Enter or Space |

### Escape to close

| Component | Behavior |
|-----------|----------|
| Modal | Requests closure; editing workflows apply the shared abandonment policy before closing and restoring focus |
| Drawer | Closes panel |
| Popover | Closes popover |
| Menu | Closes and returns focus to toggle |
| Select | Closes dropdown |
| DatePicker | Closes calendar |
| Wizard | Modal-host Escape dismissal must use the same abandonment policy as Cancel and Close |

### Tab navigation

| Component | Behavior |
|-----------|----------|
| Form | Tab moves between form fields |
| Toolbar | Tab moves between toolbar items |
| Card | Tab moves to interactive elements within |
| Modal | Tab cycles within modal (focus trap) |

---

## Drag — Drag-and-drop interactions

| Component | Behavior |
|-----------|----------|
| DragDrop | Reorder items within a list or transfer between lists |
| DualListSelector | Drag items between available/chosen panes |
| Table (with DragDrop) | Reorder table rows |
| DataList (with DragDrop) | Reorder data list items |
| Drawer (resizable) | Drag edge to resize panel width |
| Sidebar (resizable) | Drag edge to resize sidebar |

---

## Focus — Focus management patterns

### Focus trap

| Component | Behavior |
|-----------|----------|
| Modal | Traps focus within modal while open |
| Wizard (within Modal) | Modal host traps focus; in-page wizards do not need a dialog focus trap |
| Drawer (modal) | Traps focus when `isInline={false}` |
| Popover | Traps focus when interactive content present |

### Focus restore

| Component | Behavior |
|-----------|----------|
| Modal | Returns focus to trigger on close |
| Drawer | Returns focus to trigger on close |
| Popover | Returns focus to trigger on close |
| Menu | Returns focus to MenuToggle on close |
| Select | Returns focus to toggle on close |

### Roving tabindex

| Component | Behavior |
|-----------|----------|
| Menu | Single tab stop; arrows move within |
| Tabs | Single tab stop; arrows move between tabs |
| ToggleGroup | Single tab stop; arrows move between toggles |
| ActionList | Single tab stop with arrow navigation |

---

## Selection — Selection patterns

### Single select

| Component | Behavior |
|-----------|----------|
| Select | Choose one option from list |
| Radio | Choose one option from group |
| Menu (single-select) | Choose one item |
| Tabs | One tab active at a time |
| ToggleGroup (single) | One toggle active |

### Multi-select

| Component | Behavior |
|-----------|----------|
| Select (multi) | Choose multiple options with checkboxes |
| Checkbox group | Multiple independent selections |
| ToggleGroup (multi) | Multiple toggles can be active |
| Table (with selection) | Select multiple rows |
| DataList (with selection) | Select multiple items |
| DualListSelector | Select items to transfer |

### Bulk selection

| Component | Behavior |
|-----------|----------|
| Table (bulk select) | Select all / deselect all via header checkbox; [actionable decision-row eligibility and page scope](actionable-bulk-selection-behaviors.md) |
| DataList (bulk select) | Bulk selection toolbar pattern |
| Toolbar (bulk select) | Bulk selection dropdown with count; [scoped high-frequency header-action exception](actionable-bulk-selection-behaviors.md) |

For high-frequency bulk decisions, coordinate [actionable bulk selection](actionable-bulk-selection-behaviors.md): Table/Checkbox eligibility, pagination persistence versus filter/sort reset, Toolbar/Button/Tooltip zero-selection state, and Modal Cancel/reopen state. This exception does not replace ordinary toolbar kebab actions or settle responsive overflow policy.

## Permission-aware action composition

For consistent permission checks across alternate entry points, use [permission-action-behaviors.md](permission-action-behaviors.md). This source-derived composition is conditional, not a universal unavailable-action policy or built-in component behavior.

| Components | Coordinated behavior |
|------------|----------------------|
| Button, Menu/Dropdown, Tooltip | Preserve readable content when mutation is denied; toolbar and row actions remain focusable with keyboard-discoverable explanations but cannot execute (P1/P2). |
| EmptyState, Button | Same underlying permission decision as the toolbar; hide unauthorized empty-state CTAs (P3). |
| Button, Tooltip | Explain API-sourced quota limits separately from permission denial (P4). |

---

## Feedback — Background resource status

For resource lists, detail pages, and canvases, use [background resource-status feedback](background-status-behaviors.md). Component selection alone does not establish these application behaviors.

| Interaction / outcome | Components and coordination |
|-----------------------|-----------------------------|
| Background status transition | Alert / AlertGroup through the shared application toast system; entity name in description, not a bespoke overlay (A1) |
| Success already evident in control, navigation, saved state, or bulk rows | Success toast optional; retain creation success, errors, and essential context (A2) |
| Primary action succeeds, dependent non-fatal step fails | Persistent warning toast, not normal auto-dismissing success or total failure (A3) |
| Page-level loading failure | Error inside content frame; preserve header, shell, and navigation away (A4) |
| List/detail resource status | Use semantic status Label with its defined status color and icon, not a nonstatus colored label; entity state does not replace shared background error notification |

---

## Resource-detail coordination — separate applicability

These mappings supplement basic component interactions. Read [Resource-detail behaviors](resource-detail-behaviors.md) for R1–R4, exact provenance, and boundaries.

| Interaction need | Components | Scoped behavior |
|------------------|------------|-----------------|
| A related resource was soft-deleted | Table / DescriptionList, Label, Tooltip | Replace its dead link with plain text plus Deleted and an explanation, consistently in list/detail (R1) |
| Switch workflow structured-data representations | ToggleGroup, TreeView, Table, CodeEditor | Typed read-only Schema, data-key Table columns, formatted searchable read-only JSON; no invented view-applicability tests or all-three-everywhere requirement (R2) |
| Workflow panel changes between data and no data | ToggleGroup, EmptyState | Show the switcher only with data; hide it and show the empty state without data (R3) |
| Inspect workflow output versus input | TreeView, Table, CodeEditor | Preserve contextual defaults; output read-only/no dragging, input schema-field dragging optional (R4) |

---

## Filter composition and populated-selector filtering

Read [Filter and selector behaviors](filter-selector-behaviors.md) for F1–F4, exact source mappings, verification, and limits. These are application-level compositions, not intrinsic component guarantees.

| Interaction need | Components | Coordinated behavior |
|------------------|------------|----------------------|
| Choose several bounded status/type/role values | Toolbar, Select, Checkbox | One IN filter with a string-array value; single-value only when appropriate (F1) |
| Count selections and act on the option group | Select, Badge, option-group actions | Count on toggle; Select All / Clear All above options; remote/searched scope unresolved (F2) |
| Search static versus server-side filter values | SearchInput, Select | Source product hides search below 10 static options; async always shows search (F3) |
| Filter an already-populated project-style selector | Select, SearchInput | Retain existing data during filtering; reserve loading for initial fetch in this composition (F4) |

Collection visibility/reset is separate; no debounce, selected-value retention, or all-results policy is established here.

---

## Attached-file completion and post-upload downloads

Read [Attachment completion and download coordination](attachment-download-behaviors.md) for U1–U4, exact provenance, transitions, and exclusions. These are application-level compositions, not intrinsic component guarantees.

| Interaction need | Components | Coordinated behavior |
|------------------|------------|----------------------|
| Drop new files into a collapsed attached-file list | MultipleFileUpload, ExpandableSection | Automatically expand on drop; initial collapse is allowed (U1) |
| Distinguish completed attachments from upload progress/errors | MultipleFileUpload, ExpandableSection | All-success attached-file count versus uploaded/total during active upload or errors (U2) |
| Download a successfully uploaded attachment | Button | Fetch and trigger browser download preserving the server-provided filename (U3) |
| Coordinate actions during an attachment download | Button, Spinner | Replace that file's download with progress and download Cancel; hide its remove action until completion or cancellation (U4) |

---

## Workflow — Form and wizard behaviors

These interactions require application state and coordinated handlers, not just component selection. Read [Form and wizard behaviors](form-wizard-behaviors.md) for applicability, required state, defaults, exceptions, and verification.

| Interaction need | Components | Behavior reference |
|------------------|------------|--------------------|
| Collect related input in a suitable editing surface | Form, FormGroup, Modal, Wizard | [Surface and baseline guidance](form-wizard-behaviors.md#surface-and-baseline-guidance) |
| Validate ordered steps without sidebar bypasses | Wizard, WizardStep, Form | [Validated wizard progression](form-wizard-behaviors.md#validated-wizard-progression) |
| Cancel or dismiss without losing meaningful edits | Form, Wizard, Modal | [Shared unsaved-work protection](form-wizard-behaviors.md#shared-unsaved-work-protection) |
| Explain errors and make updates perceivable | FormGroup, FormHelperText, HelperText, HelperTextItem, Alert | [Accessible validation feedback](form-wizard-behaviors.md#accessible-validation-feedback) |
| Save once, show pending status, and recover from failure | Form, ActionGroup, Wizard, Button, Spinner, Alert | [Shared submission and recovery](form-wizard-behaviors.md#shared-submission-and-recovery) |

The default PoC is **Details → Configuration → Review**, with a small Form and a mock asynchronous save. The four behavior sections are reusable across products; validation rules, dirty-state criteria, and recovery semantics remain explicit application policies.

## Workflow — Collection surface behaviors

These interactions coordinate Table, Toolbar, Pagination, EmptyState, and loading/error feedback. Read [Collection surface behaviors](collection-behaviors.md) for applicability, state, exceptions, and verification.

| Interaction need | Components | Behavior reference |
|------------------|------------|--------------------|
| Keep server-sorted lists restorable and reset paging on sort | Table, Pagination | [Server-sorted list state](collection-behaviors.md#server-sorted-list-state) |
| Reset the cursor when history-list filters change | Toolbar, Pagination | [Filters and cursor pagination in history lists](collection-behaviors.md#filters-and-cursor-pagination-in-history-lists) |
| Disable toolbar filter/action controls during refetch | Toolbar | [Toolbar state during refetch](collection-behaviors.md#toolbar-state-during-refetch) |
| Branch loading, error, empty, and filtered-empty states | Toolbar, Table, EmptyState | [Collection state branching](collection-behaviors.md#collection-state-branching) |
| Avoid duplicating the create action | EmptyState, PageSection | [Empty-state primary action](collection-behaviors.md#empty-state-primary-action) |
