# Productize report

If the report already exists, verify its record link and revision before
replacing it. If either cannot be matched, leave both files untouched.

Write for the person deciding what to do next. Use the verified evidence in
`run.md` and its linked results. Put the biggest coverage gap and the first
recommended action above the technical details.

```markdown
# Productize report — <changed user action>

## At a glance

<In one or two sentences: did the approved checks run, what is still unverified,
and what is the first thing to fix or verify?>

| Check | What ran | What the evidence showed |
| --- | --- | --- |
| Accessibility | <status and scope or reason it did not run> | <finding or limit; link to evidence> |
| Requirements triage | <status and source or reason it did not run> | <what needs UI verification; link to criteria and receipt> |
| PatternFly interaction fit | <status and source/runtime scope or reason it did not run> | <fit or specific mismatch; link to observation and guidance> |

## What to do next

1. <Most useful fix or verification step, with its finding or coverage gap.>

## Scope and evidence

- **Journey:** <agreed action and states>
- **Prototype:** <name, exact target revision from the run record, and preview match if known>
- [Run record and human review status](run.md)
- <Detailed results and supporting evidence>
```

- On refresh, rebuild the summary from the record and linked results, not
  the previous report. Keep each finding tied to the revision it covers.
  If newer evidence supersedes a finding, link the new result and keep
  earlier attempts in the record.
- Separate execution from findings. “Completed” can include failures. Say
  what matched, what needs a change, or what remains unverified within the
  tested scope. Do not give the prototype a blanket pass/fail. Distinguish
  partial, blocked, skipped, unapproved, and prior-build evidence.
- For accessibility, retain method coverage and reasons for omissions in a
  compact table under **Scope and evidence**. Keep unrelated functional and
  requirements observations separate. For triage, say “UI not tested” and
  preserve criterion attribution and `NOT_RUN`; do not report UI verdicts.
- Order concrete next steps by importance. Mark recommendations as such;
  link to the record for decisions or owners the user has actually given.
  Keep timestamps, producer versions and internal IDs in the linked evidence
  unless needed to explain a finding. Reopen relative links before sharing.
