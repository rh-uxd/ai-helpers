# Productize run record

Use this as `run.md` at scope confirmation. Keep all three checks first, in
menu order. Leave out optional details that do not apply.

```markdown
# Productize — <change>

## Checks

- **Accessibility — <status>.** <what happened or why not; link to the result and evidence>
  - <UTC timing> · <skill and version>
- **Requirements triage — <status>.** <say what was categorized and what hasn't been tested in the prototype; link the result and criteria>
  - <UTC timing> · <skill and version>
- **PatternFly interaction fit — <status>.** <what happened or why not; link to the result, observation, and guidance>
  - <UTC timing> · <skill and version>

## Next step

<One next decision or stated action, with a verified UTC time when available; otherwise use `Unknown` or a verified date only. Never invent midnight or timestamp precision. Record a stated action here without requiring a report. If no action is stated, name the evidence gap and leave the decision open. Link a matching report only if it exists.>

## Scope

- **Prototype:** <link, exact revision, and whether the preview matches>
- **Focus:** <agreed action and states; what remains unverified>
- **Run:** <run ID> · Productize <version or revision> · <scope confirmed and Evaluate approved times, or pending approval>

## Details (if needed)

- <Linked inputs and revisions, finding IDs, methods, route used, or changes to scope not already explained above>
- <For requirements triage: confirmed packet, Evaluate approval, native run ID, digest, verdict code, and link to pe-state.json>
- <Previous run, reviewer access gaps, unresolved concerns, or corrections, if any>
```

- **Status:** Determine user choice and applicability before readiness.
  `Planned` is waiting to run; `Skipped` is an explicit user choice not to run
  that check, including a **No checks** selection; `Not applicable` means
  confirmed context does not fit. Preserve
  `Skipped` and `Not applicable`; do not overwrite them with `Blocked`. Report
  readiness separately in Details/prose for those statuses (for example,
  `Readiness: blocked — no matching preview`). `Blocked` means an applicable,
  selected check cannot proceed because a required prerequisite is missing;
  set narrative and structured status to `blocked` and name the prerequisite.
  Use `Not run` only when no blocker explains an unattempted check and it was
  not explicitly skipped. `Completed` means there's evidence for the check,
  not that it passed. Say
  `Supplied result — not rerun` for reused evidence.
- **Time:** Use the date and time in UTC. For new checks, record start and
  finish (or when an attempt stopped). For supplied results, distinguish
  original timing from when the result was recorded here. For checks that
  did not run, give when the status was recorded, not an execution time.
  Use `Unknown` for missing times; don't infer them from filenames. Use a
  verified clock source for timestamps. If only the date is verified, record
  the date only; never fabricate `00:00:00Z` or other unsupported precision.
- **Skill:** Use the version that actually ran. For older results, do not
  assume today's installed version. Use a verified revision or `Unknown`
  if needed. For an unrun check say `Intended <skill> — not run`.
- **Evidence:** Say `Matching build`, `Prior build only`, or `Build unknown`.
  The latter two do not cover the target. Keep limits like “desktop keyboard
  only” or “source only” next to the result. Keep internal verdict codes in
  Details and evidence. Keep local links relative to `run.md`.
- **Report and next step:** A report is optional. A direct request to write it
  is Review approval; do not ask for a separate approval. Recording a stated
  next action is independent and does not require a report to exist.
