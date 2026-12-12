# Permission-aware URL tabs and breadcrumb coordination

Use this composition for PatternFly routed-detail navigation involving Tabs, Nav, Breadcrumb, and access-denied content. It does not require every local tab set to own a URL, nor prohibit disabled tabs in unrelated designs. Routing and authorization are application responsibilities, not automatic component capabilities.

## Behaviors

- **N1 — URL owns routed detail-tab state.** Derive the active tab from the URL, not competing local active-tab state. Validate the segment against the available tab set. A valid segment selects its corresponding view; a missing segment selects the configured default, and an invalid segment redirects to that default. `NxUrlTabs` is the source application's wrapper, not a PatternFly export; adapt the behavior to the host router.
- **N2 — Hide until confirmed.** Do not render permission-gated tabs while permissions are unresolved. Once confirmed, include only permitted tabs. Filter inaccessible navigation items; omit a parent group when none of its children remain permitted. Do not briefly display unauthorized content and remove it after the check.
- **N3 — Keep the two fallback policies distinct.** Hub pages filter their tabs and redirect to the **first visible tab**. Detail pages pass the visible set into the **configured default-tab validation mechanism** (`validTabs` / `defaultTab` in the source wrapper). Do not normalize both to “first permitted tab.” The detail rule is only actionable when its configured default is permitted; see unresolved cases below. Do not redirect prematurely using a transient loading-time empty set.
- **N4 — Resource breadcrumbs across peer views.** Per FELT-6322, switching among a resource's detail tabs does not add breadcrumb hierarchy: keep the resource as the final non-link segment. For a distinct subordinate route such as Edit, add that segment instead of treating a peer tab as a child. This ticket-level coordination is more specific than the pinned passage; see the evidence limitation below.
- **N5 — No inaccessible breadcrumb destinations.** If a user may read a resource but cannot access its parent list/section, do not link to that parent. Hide the breadcrumb entirely or render non-link text. A permitted detail route does not imply permission to visit its parent.

## Decision boundaries

- **Forbidden configured default:** the source does not settle what a detail page should do when its configured default is not permitted. Record a product decision needed; do not silently replace it with first-visible, render forbidden content, or assert a particular access-denied redirect.
- **Zero visible tabs:** the source does not settle an outcome for either hub or detail pages when no tabs are permitted. Flag a decision needed instead of choosing a route, inventing a new tab, or asserting an automatic access-denied page. Unresolved permissions and a confirmed empty set are distinct states.
- Access-denied content can be composed with PatternFly EmptyState when an explicit access-denial policy calls for it; it is not evidence that either unresolved case has that fallback. Hiding navigation does not itself enforce authorization.
- Exclude self-profile exceptions, protected mutation-form route implementation, CSS, breakpoints, tab microcopy, and general accordion/tree keyboard policies. Ordinary Tabs/Breadcrumb/Nav design guidance remains separate from these coordination rules.

## Provenance and evidence limits

Ticket: [FELT-6322](https://redhat.atlassian.net/browse/FELT-6322), “Extract permission-aware URL tabs and breadcrumb coordination.” Shared team Definition of Done is not part of this extraction.

Verified source: `automation-nexus/nexus-combined`, `.claude/skills/frontend-patternfly-ux/SKILL.md`, immutable commit `3dad0a62316e5ed9ece109ac8a1a88fbb9dc2b9c`. Ticket **M** locators refer to an unspecified snapshot; do not present them as pinned line numbers.

| ID | Ticket M locator | Verified pinned passage | Evidence / limitation |
|----|------------------|-------------------------|-----------------------|
| N1 | Tabs L276–281 | [L264–267](https://github.com/automation-nexus/nexus-combined/blob/3dad0a62316e5ed9ece109ac8a1a88fbb9dc2b9c/.claude/skills/frontend-patternfly-ux/SKILL.md#L264-L267) | Default, invalid-segment validation and URL state ownership |
| N2 | Navigation Gating L1281–1292; Hide-Until-Confirmed L1375–1395 | [L1259–1261](https://github.com/automation-nexus/nexus-combined/blob/3dad0a62316e5ed9ece109ac8a1a88fbb9dc2b9c/.claude/skills/frontend-patternfly-ux/SKILL.md#L1259-L1261), [L1267–1268](https://github.com/automation-nexus/nexus-combined/blob/3dad0a62316e5ed9ece109ac8a1a88fbb9dc2b9c/.claude/skills/frontend-patternfly-ux/SKILL.md#L1267-L1268), [L1351–1371](https://github.com/automation-nexus/nexus-combined/blob/3dad0a62316e5ed9ece109ac8a1a88fbb9dc2b9c/.claude/skills/frontend-patternfly-ux/SKILL.md#L1351-L1371) | Tree filtering, empty groups, gated tab hiding during loading |
| N3 | L1290–1291 and L280 | [L1266–1267](https://github.com/automation-nexus/nexus-combined/blob/3dad0a62316e5ed9ece109ac8a1a88fbb9dc2b9c/.claude/skills/frontend-patternfly-ux/SKILL.md#L1266-L1267), [L265–267](https://github.com/automation-nexus/nexus-combined/blob/3dad0a62316e5ed9ece109ac8a1a88fbb9dc2b9c/.claude/skills/frontend-patternfly-ux/SKILL.md#L265-L267) | Hub first-visible versus detail configured-default mechanism; forbidden-default and zero-tab outcomes unspecified |
| N4 | Breadcrumbs L254–258 | [L237–244](https://github.com/automation-nexus/nexus-combined/blob/3dad0a62316e5ed9ece109ac8a1a88fbb9dc2b9c/.claude/skills/frontend-patternfly-ux/SKILL.md#L237-L244) | Pinned L242 establishes the current page as non-link text. It does **not explicitly state** peer-resource-tab or subordinate Edit coordination. Retain those as the ticket requirement, not a verified verbatim pinned rule; snapshot gap unresolved |
| N5 | Breadcrumbs Must Not Link to Inaccessible Routes L1397–1402 | [L1373–1378](https://github.com/automation-nexus/nexus-combined/blob/3dad0a62316e5ed9ece109ac8a1a88fbb9dc2b9c/.claude/skills/frontend-patternfly-ux/SKILL.md#L1373-L1378) | Hide breadcrumb or use non-link text for inaccessible parents |

Line-number drift remains unresolved because the ticket's source snapshot is not identified. N4 has the additional specificity gap above; do not claim full textual equivalence. No conflicting fallback rule was found in the pinned passages. Keep these evidence limits distinct from product-policy decisions still needed.
