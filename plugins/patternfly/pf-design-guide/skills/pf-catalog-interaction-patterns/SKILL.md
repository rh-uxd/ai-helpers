---
name: pf-catalog-interaction-patterns
description: Catalog interaction patterns (click, hover, keyboard, drag) and coordinated behaviors across PatternFly components, including collections, forms, and wizards. Use when selecting components by interaction, looking up supported interactions, coordinating list queries and empty states, reviewing collection toolbar behavior during refetch, or defining validation, navigation, unsaved-work protection, and submission/recovery. Also use when coordinating actionable bulk selection in high-frequency decision tables. Also use when coordinating background resource-status feedback. Also use when coordinating deleted-resource references and workflow structured-data panels. Also use when composing enumerable filters and populated-selector filtering. Also use when coordinating completed attachments and downloads.
version: 0.1.0
---

Find the right PatternFly component for a given interaction pattern, or look up the interactions a component supports. This skill indexes components by **how users interact with them**, complementing component-centric documentation that answers "what can this component do?" It also covers coordinated interaction patterns across components, including form and wizard workflows that require application state rather than a component alone.

## Scope

If the request explicitly uses a different UI stack or asks for non-PatternFly guidance, state that this catalog is PatternFly-specific and stop. Do not append hypothetical PatternFly recommendations.

## PatternFly MCP

If `@patternfly/patternfly-mcp` is available, use it to fetch full documentation, props, and examples **after** identifying the right component from this catalog.

For form and wizard implementation, retrieve their design guidelines and relevant examples, plus Helper text accessibility guidance. Match APIs and examples to the project's installed PatternFly version. If MCP is unavailable, use the linked official guidance in the behavior reference; do not invent props or claim examples implement every application policy.

## When to use this skill

- "I need a component that lets users reorder items"
- "What supports keyboard shortcuts?"
- "Which components can expand/collapse content?"
- "What's the right component for a toggle action?"
- Coordinating URL-addressable detail tabs, permission-gated navigation, or resource breadcrumbs
- "How should a wizard validate steps and protect unsaved work?"
- "How should a form report errors and recover from a failed save?"
- Prototyping a UI and need to select components based on required interactions
- Background resource health changes, redundant-success feedback, partial-success warnings, or page-error containment
- Coordinating permission-denied toolbar/row actions, empty-state CTAs, and quota explanations
- Coordinating sort/filter changes, refetching toolbars, or first-use versus filtered-empty collection views

## Interaction catalog

The catalog lives in [references/interaction-catalog.md](references/interaction-catalog.md). It maps interaction patterns to components, organized by category (Click, Hover, Keyboard, Drag, Focus, Selection, Workflow).

For form or wizard workflows, read [references/form-wizard-behaviors.md](references/form-wizard-behaviors.md). It covers validated progression, unsaved-work protection, accessible validation feedback, and submission/recovery. Cancellation and submission have one shared policy for both components.

For background list/detail/canvas status changes, read [background resource-status feedback](references/background-status-behaviors.md) for shared Alert/AlertGroup routing, entity context, A1–A4 exceptions, semantic status Labels with defined icons (not nonstatus colored labels), and shell-preserving errors. Use it for coordinated behavior, not only component lookup.

For high-frequency bulk decisions (such as Approvals), read [Actionable bulk selection behaviors](references/actionable-bulk-selection-behaviors.md). It coordinates row eligibility, selection across pages/filter/sort changes, header actions, and decision-dialog cancellation. This is an explicit composition exception, not the default for every table.

For source-derived permission-aware actions, read [permission-action-behaviors.md](references/permission-action-behaviors.md): P1–P4 cover readable content, focusable non-executing explanations, consistent alternate entry points, and quota-specific reasons. Apply only to this conditional composition, not as a universal disabled-action policy.

For routed tabs and permission-aware navigation, read [permission-navigation-behaviors.md](references/permission-navigation-behaviors.md) before recommending behavior. It distinguishes hub/detail fallbacks, permission loading, breadcrumb destinations, and unresolved edge cases. Do not generalize it to all local tab sets.

For collection views that combine Table, Toolbar, Pagination, EmptyState, and loading/error feedback, read [references/collection-behaviors.md](references/collection-behaviors.md). It covers sort/filter query coordination, toolbar behavior during refetch, state branching, and duplicate-action coordination.

## Resource-detail behavior lookup

For deleted related-resource links in lists/details or workflow input/output data panels, read `references/resource-detail-behaviors.md`. Keep its two applicability sections separate. Return the scoped behavior, component mapping, source boundary, and verification steps—not just component names. Preserve unresolved view applicability; do not invent an algorithm or require all three views for every dataset. When explaining provenance, report both the ticket’s M locator and the verified pinned passage/commit; they are different snapshots, not interchangeable line numbers.

## Filter and selector behavior lookup

For bounded enumerable multi-value filters, static versus async dropdown search, or populated project-style selector filtering, read `references/filter-selector-behaviors.md`. Return applicable F1–F4 transitions, component roles, verification steps, provenance, and unresolved scope—not only component names. Do not turn the product threshold or project-selector continuity rule into a universal PatternFly requirement.

## Attachment behavior lookup

For attached-file completion or post-upload downloads, read `references/attachment-download-behaviors.md`. Return the applicable U1–U4 state transitions, component mapping, verification steps, and source boundaries—not just component names. When tracing provenance, report both ticket M locators and distinct pinned commit/line locators; preserve unresolved gaps. Distinguish download Cancel from upload cancellation and do not invent upload recovery policy.

## Workflow

### Finding a component for an interaction

1. User describes the interaction they need (e.g., "reveal help text on hover").
2. Look up the interaction category in `references/interaction-catalog.md`.
3. For background resource-status feedback, apply the scoped reference's conditions, exceptions, and verification checks; do not return a component-only list.
4. Return matching components with a one-line summary of how each supports that interaction.
5. If the user wants implementation details, use the PatternFly MCP to fetch full docs.

### Reviewing permission-aware actions

Read `references/permission-action-behaviors.md` and apply only relevant P1–P4 rules. When reviewing authorization scope or alternate entry points, explicitly state that UI gating does not replace independent server authorization. Require one underlying permission decision across entry points; repeating its use is fine, but do not endorse a second independent decision. Keep blocked-action, required-policy, and access-request copy explicit; use placeholders for product policy names. Leave unknown snapshot history and combined-blocker precedence unresolved.

### Coordinating a collection view

Read `references/collection-behaviors.md` and apply only the relevant C1–C5 behaviors. Explain applicability, query/state transitions, and how to verify them, rather than returning only component matches. Preserve source boundaries and flag the unresolved filter-visibility conflict when relevant.

### Verifying component capabilities

1. User asks what interactions a component supports.
2. Search the catalog for that component name.
3. Return all interaction patterns the component appears in.

### Coordinating form and wizard behaviors

1. Choose a surface based on task complexity, dependencies, and context; do not force simple forms into wizards.
2. Read the form and wizard behavior reference and identify the applicable behaviors and their required state.
3. State product-specific validation gates, meaningful-edit criteria, supported exit paths, and submission/retry semantics. Ask for missing policy when it affects correctness.
4. Recommend components together with the application-owned coordination, exceptions, and interaction checks. For implementation details, retrieve version-matched MCP guidance if available.
5. Distinguish guidance coverage from verified behavior. Do not report success based only on compilation, component props, or a prose checklist.

## Output format

When returning matches:

```
## Components supporting [interaction pattern]

| Component | How it supports this interaction |
|-----------|----------------------------------|
| Tooltip | Displays on hover after configurable delay; auto-positions |
| Truncate | Shows full text on hover when content overflows |
```

When listing a component's interactions:

```
## Interactions supported by [Component]

- **Click**: Opens/closes the panel
- **Keyboard**: Enter/Space to toggle; Escape to close
- **Focus**: Traps focus when open; restores on close
```

For coordinated workflows, add the applicable behavior, required application state/policy, and verification checks after the component matches. Keep the response scoped to the user's task; do not reproduce the entire reference.

## Common misconception

**Popovers, Menus, and Dropdowns are click-triggered** — PatternFly does not trigger these on hover. Only Tooltip and Truncate respond to hover.
