# Permission-aware actions and empty states

Use this reference when a PatternFly product adopts the source-derived authorization/quota composition below, using Button, Menu/Dropdown, Tooltip, and EmptyState. These are conditional application behaviors, not automatic component capabilities or a universal hide-versus-disable law. General unavailable-action policy deferred by PR #84 is not replaced here.

## States and coordinated behavior (P1–P4)

Use the same underlying permission decision for every alternate entry point to an action: toolbar button, row/menu item, and empty-state CTA. Presentation differs by location; authorization must not. Reusing the same decision in several render paths is expected; a second independent decision that can diverge is not a fix. In authorization-scope and alternate-entry-point reviews, state the server-enforcement boundary explicitly rather than promising that client gating prevents every backend failure. UI gating is not server-side authorization: enforce authorization on the server as well. This reference does not mandate an auth endpoint, hook, wrapper API, or named policy.

| ID | Condition / entry point | Behavior | Verify |
|----|-------------------------|----------|--------|
| P1 | No read permission | Do not expose the protected content or its actions; the source uses access-denied content on direct access. Navigation/tab mechanics are out of scope here. | Distinguish no-read from readable-but-no-mutation, not one generic disabled screen. |
| P1 | Read permitted, mutation denied | Preserve readable content; editing controls are read-only and mutation entry points follow P2/P3. | A read-only user can inspect the data without invoking a write. |
| P1 | Read and relevant mutation permitted | Expose the corresponding editable controls/actions, subject to independently applicable constraints such as P4. | Do not infer every mutation is allowed from one granted action. |
| P2 | Toolbar/button action denied | Keep a focusable disabled-with-explanation action, remove its action handler, and explain the blocked action, required policy, and how to request access. | Keyboard focus reveals the explanation; mouse and keyboard activation do not execute the action. Visual disabled styling alone is insufficient. |
| P2 | Row Menu/Dropdown action denied | Use the same permission decision and focusable explanatory treatment; remove that item's handler. | The row entry cannot bypass the toolbar decision; test explanation discovery and non-execution separately. |
| P3 | Empty-state action replaces a toolbar action | Apply the same permission check, but hide the unauthorized empty-state CTA rather than showing a link/button that fails later. | Switch between populated and empty states: denial never becomes an enabled create path. When allowed, the authorized entry point remains available. |
| P4 | Permission granted but business quota/limit blocks action | Reuse disabled-with-explanation interaction, explaining the quota rather than claiming missing permission. Obtain the limit from the API, not a hardcoded product constant. | With permission unchanged, change the API-provided limit; feedback reflects quota data, not a request for a role. |

For P2, the source uses `isAriaDisabled` to retain focusability and omits `onClick` when denied. An ARIA attribute alone does **not** prevent execution: remove the handler and verify all activation paths. Tooltip explanations must be discoverable by keyboard, not only hover. Menu and Dropdown remain click-triggered; their explanatory Tooltip is not a hover-open menu. Use version-matched component documentation for implementation details.

The explanation conveys the actual blocked action, the relevant required policy, and how to request access (the source directs users to their admin). Do not invent policy names or reuse permission-denied copy for a quota. For example: “To edit this resource, you need a role with the {required policy} policy. Contact your administrator to request access.” Replace the placeholder only with product-provided policy data, not a guessed “update role.” Quota relief/escalation and whether a limit can be raised are product-specific; do not mandate admin escalation for quota. If multiple blockers coexist, preserve their distinct reasons; these passages do not define precedence or copy ordering.

## Component mapping and baseline overlap

- **Button:** toolbar action with focusable non-executing state; empty-state CTA only when authorized.
- **Menu/Dropdown:** row action entry points use the same permission decision as other entries.
- **Tooltip:** keyboard-discoverable explanation of why a visible action is blocked.
- **EmptyState:** retains readable/empty-state context, but omits unauthorized action CTAs.

Baseline disabled-state styling, tooltip anatomy, and no-access content/recovery already belong to component design guidance. The extracted delta is cross-entry-point consistency, source-specific focusable gating, hidden unauthorized empty-state actions, and authorization-versus-quota explanations—not a redesign of those components.

## Exact provenance

P1–P4 are from [FELT-6321](https://redhat.atlassian.net/browse/FELT-6321), excluding the shared team Definition of Done. Original MegaSkill identified via [UXDOPS-2789](https://redhat.atlassian.net/browse/UXDOPS-2789): `automation-nexus/nexus-combined`, `.claude/skills/frontend-patternfly-ux/SKILL.md`, section 15, pinned to commit `3dad0a62316e5ed9ece109ac8a1a88fbb9dc2b9c`, retrieved December 12, 2026.

Ticket **M** locators refer to an unspecified snapshot, not this revision. Keep them separate from verified immutable lines:

| ID | Jira M locator | Verified pinned locator | Scope |
|----|----------------|-------------------------|-------|
| P1 | Permission Tiers L1225–1231; Gating Strategy Decision Tree L1268–1278 | [L1201–1207](https://github.com/automation-nexus/nexus-combined/blob/3dad0a62316e5ed9ece109ac8a1a88fbb9dc2b9c/.claude/skills/frontend-patternfly-ux/SKILL.md#L1201-L1207), [L1244–1254](https://github.com/automation-nexus/nexus-combined/blob/3dad0a62316e5ed9ece109ac8a1a88fbb9dc2b9c/.claude/skills/frontend-patternfly-ux/SKILL.md#L1244-L1254) | No-read/read-only/read-write distinctions; readable content preserved; location-specific action treatment. |
| P2 | Action Gating L1295–1328; Permission Tooltip Message Format L1340–1344 | [L1271–1285](https://github.com/automation-nexus/nexus-combined/blob/3dad0a62316e5ed9ece109ac8a1a88fbb9dc2b9c/.claude/skills/frontend-patternfly-ux/SKILL.md#L1271-L1285), [L1289–1297](https://github.com/automation-nexus/nexus-combined/blob/3dad0a62316e5ed9ece109ac8a1a88fbb9dc2b9c/.claude/skills/frontend-patternfly-ux/SKILL.md#L1289-L1297), [L1316–1320](https://github.com/automation-nexus/nexus-combined/blob/3dad0a62316e5ed9ece109ac8a1a88fbb9dc2b9c/.claude/skills/frontend-patternfly-ux/SKILL.md#L1316-L1320); focusability/handler rationale [L1241–1242](https://github.com/automation-nexus/nexus-combined/blob/3dad0a62316e5ed9ece109ac8a1a88fbb9dc2b9c/.claude/skills/frontend-patternfly-ux/SKILL.md#L1241-L1242) | Focusable disabled toolbar/row actions with explanations and no action handler. Source wrappers are not required APIs. |
| P3 | Empty-State Actions Must Be Permission-Gated L1359–1371 | [L1335–1347](https://github.com/automation-nexus/nexus-combined/blob/3dad0a62316e5ed9ece109ac8a1a88fbb9dc2b9c/.claude/skills/frontend-patternfly-ux/SKILL.md#L1335-L1347); decision tree [L1250](https://github.com/automation-nexus/nexus-combined/blob/3dad0a62316e5ed9ece109ac8a1a88fbb9dc2b9c/.claude/skills/frontend-patternfly-ux/SKILL.md#L1250) | Same check as toolbar, unauthorized empty-state CTA hidden. |
| P4 | M L1311 | [L1287](https://github.com/automation-nexus/nexus-combined/blob/3dad0a62316e5ed9ece109ac8a1a88fbb9dc2b9c/.claude/skills/frontend-patternfly-ux/SKILL.md#L1287) | Same explanatory mechanism for quota, distinct reason, API-sourced limit. |

**Conflicts and gaps:** The line mismatch remains unresolved because the ticket snapshot is unspecified; no behavioral conflict was found for P1–P4. A numerical offset does not establish which revision is older, why lines moved, or any source history; do not infer it. The broad read-only tier description is narrowed by the explicit empty-state CTA exception, not treated as a demand to disable every unauthorized control. The source does not specify combined-blocker precedence, quota-response schema, auth endpoints, or concrete policy names. Do not invent them.

**Out of scope:** navigation/tab rules (FELT-6322), permission OR logic, profile overrides, builder lockdown, source wrapper/hook APIs, and generic validation/loading/business-unavailable-action policy. Do not copy these as P1–P4 requirements. Separately reviewed product choices may address gaps, but must not be presented as sourced mandates or universal prohibitions.
