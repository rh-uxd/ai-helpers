# Productize accessibility coverage

Use the installed `uxd-a11y` methods only for approved states and evidence.
At Evaluate, compare the methods in the confirmed scope with the method-level
coverage in the producer result. Report a compact table with the method,
planned status, outcome on the target build, and evidence or reason. Keep
untested/inconclusive outcomes explicit; do not infer conformance.

## Quick — primary journey

Unless the confirmed method scope is explicitly narrower, Accessibility Quick
plans each applicable method below across the agreed states. Use available,
approved methods; distinguish a missing capability from work that could
have been done but was omitted. Record a narrower keyboard-only or other
method scope before Evaluate; methods excluded by that agreement are not
untested Quick coverage.

- **Keyboard (`uxd-a11y-keyboard-audit`):** reachability, activation, focus
  visibility and order, overlay dismissal, and focus return where applicable.
- **Names and forms (`names-and-semantics.md`, `forms-and-updates.md`):**
  meaningful headings, control names and labels, image/icon alternatives,
  required fields and instructions, errors, and recovery on the journey.
- **Rendered semantics (`runtime-scanning.md`):** inspect exposed names, roles,
  states, relationships, and significant structures in visited states.
- **Visual (`visual-runtime.md`, `design-checks.md`):** spot-check contrast,
  color-only meaning, narrow-layout usability, focus, target sizes, and
  applicable visual states. Do not infer hit areas or behavior from screenshots
  without reliable evidence.
- **Automated scan (`runtime-scanning.md`):** run an available scanner against
  visited states. Scanner absence blocks only this method; it does not prevent
  keyboard or rendered-semantic checks.
- **Reporting (`reporting.md`):** identify the check, state, method, evidence,
  and clickable source citation. Record what was not tested and why.

Supporting screenshots or specs can inform `uxd-a11y-design-review` when
approved; label those findings static, not runtime. This check excludes test
generation, component-internals review, and comprehensive assistive-technology
or cross-browser testing.

## Outcomes

- **Completed — scoped method:** all methods in the confirmed scope were
  performed and have usable results. A keyboard-only scope may complete as a
  keyboard-only review; excluded methods are not coverage and do not invalidate
  that scoped result.
- **Partial accessibility review:** some work was performed, but an applicable
  planned method or state remains untested, blocked, or inconclusive.
  Label it **Partial accessibility review** in chat, the run
  record, and any combined report. A failed check is still a performed method;
  completion is not a pass or conformance verdict.
- **Blocked:** a missing prerequisite prevented the review from running.
  Name the prerequisite. Otherwise work that never ran is **Not run**.
- **Skipped:** Accessibility was not selected. Preserve the workflow's
  unselected status rather than creating a review or coverage table.

For every row, evidence counts toward the target only when it identifies the
matching target build. Mark prior-build-only or unknown-build results
explicitly and leave that method unverified for the current target. A server
error encountered while using a keyboard can block the task without showing
a keyboard defect. Record where the task stopped and keep its functional
cause separate. For an explicitly approved source audit, report source
coverage at the reviewed revision; it supplies no runtime observations.
