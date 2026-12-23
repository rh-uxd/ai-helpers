# Productize run record

Use this as `run.md` at scope confirmation. Keep all three checks first, in
menu order. Include the environment line; leave out other details that do not apply.

```markdown
# Productize — <change>

## Checks

| Check | Coverage | Finding or open question |
| --- | --- | --- |
| Accessibility | <status and tested or missing coverage> | <main finding or open question; link the observation beside the claim> |
| Requirements triage | <status; UI not tested if triage completed> | <what still needs verification; link the criterion and classification receipt when available> |
| PatternFly interaction fit | <status and source or runtime scope> | <fit, mismatch, or open question; link the observation and guidance when available> |

## Next step

<Record the reviewer's decision, next action, UTC time and any stated owner. Otherwise name the open finding or decision. Link the combined report once saved and verified for this run and revision.>

## Scope and evidence

- **Prototype:** <link, exact revision, and whether the preview matches>
- **Confirmed scope:** <agreed journey and states, selected checks and methods, and relevant source, preview or criteria links>
- **Skill and purpose:** <for each selected check, why it addresses the journey, what was intended, and what actually ran or was reused; link the verified skill and result when available>
- **Evidence and limits:** <links to the underlying observations, source or criteria, applicable guidance, and gaps; label supplied evidence and its build match>
- **Run:** <run ID> · Productize <version or revision> · <scope confirmed and Evaluate approved times, or pending approval>

## Details

- **Environment:** <host/harness> · **Model:** <model> · **Input mode:** <source, preview, source and preview, written criteria only, or Unknown>
- <UTC timing for check attempts or when an unrun status was recorded>
- <Linked inputs and revisions, finding IDs, methods, route used, or changes to scope not already explained above>
- <For requirements triage: confirmed packet, Evaluate approval, native run ID, digest, and link to pe-state.json>
- <Previous run, reviewer access gaps, unresolved concerns, or corrections, if any>
```

- **Next step:** Name the decision still needed, including the check names
  when awaiting Evaluate approval.
- **Check summary:** Use one short row per check. Put the concrete finding or
  open question beside the coverage status. Add a descriptive link beside the
  claim it supports. If there is no result, state what remains unverified and
  why; don't add a placeholder citation.
- **Status:** For a selected, ready check awaiting Evaluate approval, write
  `Planned — awaiting your approval to run`. `Skipped` is a user choice;
  `Blocked` needs something to proceed; `Not applicable` does not fit.
  Use `Not run` for other unexecuted work. Say what remains unverified for
  partial coverage. `Completed` means the approved check ran with usable
  evidence, not that the UI passed. For reused evidence, say
  `Supplied result — not rerun` alongside its coverage.
- **Time:** Use the date and time in UTC. For new checks, record start and
  finish (or when an attempt stopped). For supplied results, distinguish
  original timing from when the result was recorded here. For checks that
  did not run, give when the status was recorded, not an execution time.
  Use `Unknown` for missing times; don't infer them from filenames.
- **Accessibility:** Name the scope and link the result's method coverage
  table. Use [Quick outcomes](accessibility-coverage.md#outcomes), e.g.,
  `Partial accessibility review — visual check omitted` or `Completed —
  keyboard-only scope` when that narrower scope was agreed and covered.
- **Skill:** Distinguish an observed invocation from producer attribution in a
  supplied result. Use the verified version or revision, or `Unknown`; don't
  substitute today's installed version. For a selected check that hasn't run,
  say `Intended <skill> — not run` and explain why it is pending or blocked.
- **Environment:** Record the harness and model only when exposed by the host
  or supplied by the user; use `Unknown` for unavailable details. Input mode
  describes the inputs used, not the connections available. If the inputs or
  environment change on a later attempt, record that beside the attempt.
- **Evidence:** Say `Matching build`, `Prior build only`, or `Build unknown`.
  The latter two do not cover the target. Keep limits like “desktop keyboard
  only” or “source only” next to the result. For requirements triage, link the
  criteria and say they were not verified (`NOT_RUN`). In Scope and evidence,
  distinguish the observation from the applicable rule or requirement. Cite
  the actual source lines, runtime state or receipt when available, and state
  which links or evidence a reviewer cannot access. Keep local links relative
  to `run.md`.
