# Retest decisions

Finding disposition and observation status answer different questions. Keep the shared Reporting statuses (Pass, Fail, N/A, Not tested, Inconclusive) on individual checks. Use the dispositions below to explain what happened to the original finding; do not silently change its ID or erase its evidence.

## Compare the right evidence

Record the original target, occurrences, state/transition, expected result, method, and known environment/revision. Link the candidate change to that finding. A newer revision is expected for a corrective retest: verify that the tested build contains the fix and repeats the relevant task. An unrelated route, different component variant, stale deployment, or unknown build cannot close a demonstrated failure without establishing equivalence.

Match the method to the original claim. A source-only ID-reference defect can be resolved by inspecting the corrected source and its target; that does not resolve a separately observed keyboard or screen-reader barrier. A clean automated scan cannot replace the failing keyboard journey. Browser accessibility-tree results do not establish spoken AT output. If conditions change materially, explain why results remain comparable or keep verification open.

For each executed check retain the action/command, observed outcome, revision or working-tree identity, and evidence location where available. Supplied evidence can support resolution when it explicitly maps the fix and comparable retest, but must remain attributed to its source. An absent pre-fix runtime reproduction does not justify inventing one.

## Dispositions

| Disposition | Evidence needed | What remains visible |
|---|---|---|
| Resolved in tested scope | The candidate addresses the finding and comparable checks verify the original expectation across its affected occurrences. | Original failure, corrective change, passing evidence, and unrelated untested coverage. |
| Partially resolved | Comparable evidence verifies only some affected occurrences or parts of the original finding. | Which parts passed and which still fail or lack verification; never close the whole finding. |
| Still failing | A relevant retest continues to demonstrate the barrier, even if other checks pass. | Current failure, attempted correction, and next action. |
| Changed, verification pending | A correction exists, but required retests are unexecuted or inconclusive. | Actual edit, Not tested/Inconclusive observations, reason, and required follow-up. |
| Open, not changed | No correction was made and resolution has not been established. | The finding, reason for no change, and next action. |
| Needs reassessment | Evidence questions the original allegation, applicability, or comparability. | Original allegation and any established failure, conflicting evidence, and decision needed. Do not present this as a successful fix. |

A documented accepted risk or exclusion remains a known unresolved finding with its decision and scope recorded. Do not mark it resolved, Pass, or N/A merely because someone accepts it. Newly discovered regressions get their own finding IDs linked to the change; they do not replace the original finding.

## Example: a source fix is not a completed keyboard retest

Original F-01: after keyboard-opening the Review dialog and pressing Escape on revision r10, the overlay remains visible. The fix on r11 updates the close handler. Source inspection passes, but no browser is available.

| ID | Change and evidence | Disposition | Next action |
|---|---|---|---|
| F-01 | r11 source inspection supports the handler correction; original r10 keyboard failure retained. Keyboard retest: Not tested. | Changed, verification pending | On the r11 build, repeat keyboard opening and Escape; verify the dialog closes, focus returns meaningfully, and subsequent navigation works. |

If a later comparable r11 keyboard retest verifies those outcomes for every affected occurrence, record Resolved in tested scope with that evidence. If focus returns but the overlay remains visible, the finding is Still failing. A result from another dialog or an unidentified deployment does not establish resolution.
