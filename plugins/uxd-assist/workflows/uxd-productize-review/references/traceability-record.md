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

<One next decision or stated action, with UTC time and any stated owner or review status. Record a stated action here without requiring a report. If no action is stated, name the evidence gap and leave the decision open. Link an optional report only if one exists.>

## Scope

- **Prototype:** <link, exact revision, and whether the preview matches>
- **Focus:** <agreed action and states; what remains unverified>
- **Run:** <run ID> · Productize <version or revision> · <scope confirmed and Evaluate approved times, or pending approval>

## Details (if needed)

- <Linked inputs and revisions, finding IDs, methods, route used, or changes to scope not already explained above>
- <For requirements triage: confirmed packet, Evaluate approval, native run ID, digest, verdict code, and link to pe-state.json>
- <Previous run, reviewer access gaps, unresolved concerns, or corrections, if any>
```

- **Status:** `Planned` is waiting to run; `Skipped` is a user choice;
  `Blocked` needs something to proceed; `Not applicable` does not fit.
  Use `Not run` for other unexecuted work. Say why. `Completed` means there's
  evidence for the check, not that it passed. Say `Supplied result — not rerun`
  for reused evidence.
- **Time:** Use the date and time in UTC. For new checks, record start and
  finish (or when an attempt stopped). For supplied results, distinguish
  original timing from when the result was recorded here. For checks that
  did not run, give when the status was recorded, not an execution time.
  Use `Unknown` for missing times; don't infer them from filenames.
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
