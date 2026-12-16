# Productize run record

Use this as `run.md` at scope confirmation. Keep all three checks first, in
menu order. Include the environment line; leave out other details that do not apply.

```markdown
# Productize — <change>

## Checks

| Check | What ran | Result or gap | Evidence |
| --- | --- | --- | --- |
| Accessibility | <status and scope> | <main finding or reason coverage is missing> | <result and observation links> |
| Requirements triage | <status> | <what still needs UI verification, or why triage did not run> | <criteria and receipt links> |
| PatternFly interaction fit | <status and scope> | <fit, mismatch, or what is missing> | <observation and guidance links> |

## Next step

<One next decision, or the reviewer's decision, time, next action, and owner. Link the report when recording the decision.>

## Scope

- **Prototype:** <link, exact revision, and whether the preview matches>
- **Focus:** <agreed action and states; what remains unverified>
- **Run:** <run ID> · Productize <version or revision> · <scope confirmed and Evaluate approved times, or pending approval>

## Details

- **Environment:** <host/harness> · **Model:** <model> · **Input mode:** <source, preview, source and preview, written criteria only, or Unknown>
- <For each check: UTC timing, skill and verified version; distinguish actual work from the intended skill>
- <Linked inputs and revisions, finding IDs, methods, route used, or changes to scope not already explained above>
- <For requirements triage: confirmed packet, Evaluate approval, native run ID, digest, and link to pe-state.json>
- <Previous run, reviewer access gaps, unresolved concerns, or corrections, if any>
```

- **Next step:** Name the decision still needed, including the check names
  when awaiting Evaluate approval. Keep this distinct from approving a report.
- **Check summary:** Use one short row per check. Put the concrete finding or
  missing coverage next to the status, and link to detail rather than putting
  IDs or long diagnostics in the row. Use `—` when no evidence exists.
- **Status:** For a selected, ready check awaiting Evaluate approval, write
  `Planned — awaiting your approval to run`. `Skipped` is a user choice;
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
- **Environment:** Record the harness and model only when exposed by the host
  or supplied by the user; use `Unknown` for unavailable details. Input mode
  describes the inputs used, not the connections available. If the inputs or
  environment change on a later attempt, record that beside the attempt.
- **Evidence:** Say `Matching build`, `Prior build only`, or `Build unknown`.
  The latter two do not cover the target. Keep limits like “desktop keyboard
  only” or “source only” next to the result. For requirements triage, link the
  criteria and say they were not verified (`NOT_RUN`). Keep local links
  relative to `run.md`.
