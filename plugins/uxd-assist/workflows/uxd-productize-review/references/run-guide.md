# Run Productize Quick

1. **Start:** Ask UXD Assist “Help me review this prototype change” or ask for
   Productize by name. UXD Assist is the entry router.
   Any host with access to [the workflow file](../SKILL.md), the selected
   inputs, and a writable output workspace can follow the same instructions.
   A new run starts with the workflow version and a short plan. To resume,
   provide the existing `run.md` for a recap of outcomes and the next decision.
2. **Select checks and confirm scope:** Once the prototype and changed user
   action are understood, choose from the three checks plus **No checks**.
   Use a synchronous waiting picker; never use an async picker that can
   disappear before the user answers. A dismissed picker means no selection:
   offer the same choices in plain text and wait for an explicit response.
   **No checks** is exclusive; if chosen with any check in a picker or in
   text, clarify the conflict and wait without writing or running. No journey
   map is required. For “what still needs verification?”, requirements
   triage needs reviewed criteria and does not verify the UI or acceptance
   criteria. Give the target revision, selected checks and inputs, known
   blockers, and an output workspace the reviewer can open outside the
   prototype checkout. Show this concrete plan and ask for scope confirmation
   before writing `run.md`.
3. **Approve execution:** In a write-capable mode, scope confirmation writes
   the plan. If **No checks** is the sole selection, stop without evaluating
   or asking for Evaluate approval. Otherwise, scope confirmation alone waits; it does
   not approve Evaluate. Explicitly approve execution of the selected ready
   checks. A single reply that clearly confirms the shown scope and explicitly
   says to run ready check(s) is both approvals. If the user names only a
   subset of multiple selected checks, run only that approved subset once;
   the remaining selected checks stay pending and must not run. Explicitly
   approving all selected checks permits each selected ready check to run
   once. Selection or an ambiguous “looks good” is not approval to execute.
4. **Open or resume results:** Start at
   `artifacts/<KEY>/productize/<run-name>/run.md`. The first section shows all
   three checks, what ran or did not run, UTC timing, skill versions, and links
   to evidence. Use this path to ask “What was blocked?” or “Show me the
   source-only findings” without repeating checks. For an explicit same-build
   resume, read the workflow, record, linked results, and look for a sibling
   `productize-report.md` even when the record has no report link. Verify any
   report matches the record and revision. Use clickable Markdown links to the
   record, relevant results, and verified matching report—not backticked
   filenames. If no matching report exists, omit it unless the user asks; then
   say it does not exist, without offering to create one. Absence is not
   pending Review. Only a direct request to write the report authorizes it.
   Recap the active workflow version, saved phase, prototype revision,
   journey, run date, each check's linked outcome and coverage limits, and
   recorded UTC timing when available. For triage, use `classify`
   timing from `pe-state.json`; if only a date is known, say the time was not
   recorded. Explain internal `prototype-verifiable` and `NOT_RUN` codes in
   chat as “could be tested in the prototype, but we didn't test it”; do not
   echo the raw codes to the user, and preserve them in evidence.
   A saved-evidence question alone is read-only: read the workflow, record,
   and relevant result, then answer without advancing a phase or changing
   artifacts. If the same message also independently states a next action,
   record that action, answer the question, and stop without advancing phase,
   resuming, or rerunning. A result from another build is context, not coverage
   of this build.
5. **Decide what happens next:** Discuss findings in chat. If the user states
   a next action, record it in the existing `run.md` with a verified UTC time
   if available, otherwise `Unknown` or a verified date only, and any stated
   owner or review status. Never invent midnight or timestamp precision.
   Confirm what was recorded, answer any
   question they also asked, and stop. Recording a decision does not apply
   fixes or authorize another check. If no action is stated, explain the
   specific evidence gap and leave the decision open. Do not prompt for or
   create a report unless the user explicitly requests it; that direct request
   is approval and does not need a separate Review confirmation. Recording a
   stated next action never depends on a report existing.
   Verify the reviewer can open the evidence package; a path on another
   machine is not a shared link.

For a dry run, fill the [traceability record](traceability-record.md) by hand
if needed. When comparing entry routes, check whether users
can choose, review, and reopen the same results.

## Planning-mode handoff

In Codex Desktop, use a direct waiting question tool when available. If
Default mode offers only an async picker, do not use it for Productize
decisions. Do not introduce a mode choice during bare Phase 0. Once the
prototype and user-visible change are known (or an explicit resume has been
recapped), explain once:

> Switch to **Plan** in this thread for clickable choices, or stay here and
> answer in chat. The Default-mode picker can disappear before you answer.
> Neither choice starts checks or creates artifacts.

In **Plan**, show the concrete plan before asking for scope confirmation.
Keep the confirmed plan and explicit approvals in the same thread; if a picker
is dismissed, fall back to the same choices in text. Plan mode cannot write
artifacts or run checks, so ask the user to return to **Default** before those
actions. If the user explicitly confirmed scope **and** approved execution
for the shown plan in Plan, carry both approvals into Default if the plan is
unchanged. On return, first write `run.md` with the confirmed scope and
recorded approvals. If **No checks** is the sole selection, stop without
evaluating or asking for Evaluate approval. Otherwise, if execution was
approved in Plan, run only the explicitly approved ready checks once and
leave any other selected checks pending. If they confirmed scope only, first
write `run.md`, then ask for or wait for explicit Evaluate approval in Default.
Returning to Default or switching modes never grants execution approval. If
the prototype revision, journey, selected checks, or output location changes,
show the updated concrete plan and obtain fresh scope confirmation before
writing or acting; obtain fresh execution approval before running any selected
ready checks. Saved approvals do not carry to changed scope. A saved-evidence
question does not invoke this handoff or advance the run.

## Local evidence handoff

Hosts consuming saved local text results should prepare the evidence before
asking a model to interpret it. Use Python 3 and the bundled
`scripts/prepare_evidence.py` from the resolved workflow directory:

```bash
python3 scripts/prepare_evidence.py --producer "$ACTUAL_PRODUCER" \
  --target "$TARGET_REV" --observed "$OBSERVED_REV" \
  --result "$TASK_RESULT" --support "$BUILD_RECORD" --link-from "$REVIEW_DIR"
```

Pass only authorized files. Identify the producer and observed revision from
the reviewed source, not the current URL or a model's guess. Omit `--observed`
if identity cannot be established. For an approved PF comparison pass the
observation as `--result`, versioned guidance as `--support`, and the resolved
`--pf-router` and `--catalog` files (or `--direct-reason` instead of the router
if it is unavailable). `--link-from` is the directory containing the document
that will show the links; for chat use the agreed reviewer workspace.

The helper returns JSON with the opened source texts, hashes, coverage scope,
and a Markdown `record_line`; it writes no files. Use the source contents for
the scoped comparison. Keep the record line intact in the linked result or
run details, with links based on that document's folder. Take any structured
coverage fields from that same result. Missing files block attribution. Check
reviewer access separately. If the host cannot run Python, open the same files
and perform these checks directly; if it cannot establish the route, revision,
or evidence links, do not claim completion. Native requirements triage still
requires the evaluator's canonical validator.
