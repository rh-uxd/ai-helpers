# Tabs

Use for controls switching layered panels in the same view. Navigation links styled as tabs remain links; do not impose tablist roles or arrow navigation on page navigation. Identify manual or automatic activation and horizontal or vertical orientation before reviewing.

## TABS-01 — Names, selection, and relationships

Inspect the named tablist, its named tabs, and the associated named tabpanels. The selected tab’s `aria-controls` must resolve to its displayed panel, and rendered panels’ `aria-labelledby` references must resolve to the intended tabs. An unselected tab may reference a panel that is not yet rendered; verify that the relationship resolves when it is selected. Do not report absence before activation alone as a defect. Check repeated instances and conditional rendering. Check the rendered result rather than demanding consumer attributes already supplied by a component library.

For a single-selection tablist, one tab exposes `aria-selected="true"`; the others expose false. Selection, visible panel, and visual selected indicator must agree after activation. Keyboard focus is separate: manual navigation can focus an unselected tab. An inactive panel must not leave hidden controls reachable or obsolete content exposed. Attribute inspection alone does not prove this behavior.

## TABS-02 — Keyboard navigation and activation

Use real Tab/Shift+Tab entry and exit and record the starting point. In the APG model, entry reaches the selected tab and internal arrows move focus without making every tab a sequential stop. Test wrapping at both ends, forward and reverse exit, and re-entry after moving focus without selecting.

- Horizontal tabs use Left/Right; leave Up/Down available for normal browser scrolling.
- Vertical tabs expose vertical orientation and use Up/Down. Do not apply a horizontal-only test to them.
- Manual activation: arrows move focus; Enter and Space select the focused tab. Confirm both selection and displayed content, not just focus.
- Automatic activation: focus selects the tab. Accept this when panels appear without noticeable delay; investigate latency before recommending it for fetched content.
- Home/End and tab deletion are optional. Do not fail a widget solely for omitting them. If deletion exists, verify meaningful successor focus and selection, including the last tab.

Activation normally keeps focus on the tab. Tab proceeds to meaningful panel content: make the panel focusable when its first meaningful content is not focusable; direct entry to an interactive first element is also valid. Do not require a redundant panel stop in that case. Test that hidden panels are skipped and focus can leave in both directions.

## TABS-03 — Visible state and evidence

Distinguish the focus indicator from selection, including when focus rests on an unselected tab. Check that selection is not conveyed by color alone and that focused tabs remain visible when the list overflows. Record visual conditions actually tested; DOM state is not a contrast or screen-reader result.

Map findings to existing NAME-02, ARIA-01/02, KEY-04, and visual checks where useful without duplicating findings. APG interaction guidance is distinct from normative WCAG requirements: identify the demonstrated barrier before assigning a WCAG failure. Source-only reviews leave live keyboard and AT behavior Not tested; supplied traces are attributed evidence, not newly executed tests.

## Test coverage

Use the project's existing runner. Assert focus, selection, visible panel, relationship targets, and subsequent navigation separately. A focus-only assertion can pass while selection stays stale. Include valid manual and automatic variants and a negative case with a specific seeded defect. Browser fixtures under `../tests/browser/tabs/` verify fixture behavior; skill eval cases verify interpretation separately. Neither establishes full conformance.

## Sources

- [axe-core 4.14.1 ARIA value check](https://github.com/dequelabs/axe-core/blob/v4.14.1/lib/checks/aria/aria-valid-attr-value-evaluate.js) — skips unresolved `aria-controls` on unselected tabs; scanner behavior is not proof of correct activation.

- [W3C APG tabs pattern](https://www.w3.org/WAI/ARIA/apg/patterns/tabs/) — interaction models and semantics.
- [WCAG Keyboard](https://www.w3.org/WAI/WCAG22/Understanding/keyboard.html) and [Focus Order](https://www.w3.org/WAI/WCAG22/Understanding/focus-order.html) — assess demonstrated access barriers.
- [WCAG Name, Role, Value](https://www.w3.org/WAI/WCAG22/Understanding/name-role-value.html) — exposed control semantics and changes.
- [WCAG Use of Color](https://www.w3.org/WAI/WCAG22/Understanding/use-of-color.html) and [Focus Visible](https://www.w3.org/WAI/WCAG22/Understanding/focus-visible.html) — visual state checks.
