# Run Productize Quick

Findings are shared in chat as they become available. Ask follow-up questions
and record decisions in `run.md` without a report. A request to write the
optional combined report is all the approval needed for that file.

1. **Start:** Ask UXD Assist “Help me review this prototype change” or ask for
   Productize by name. UXD Assist is the entry router.
   Any host with access to [the workflow file](../SKILL.md), the selected
   inputs, and a writable output workspace can follow the same instructions.
   A new run starts with the workflow version and a short plan. To resume,
   provide the existing `run.md` for a recap of outcomes and the next decision.
2. **Confirm scope:** Say what changed for the user (for example, “Save a
   filter and see it in the saved list”). No journey map is required. Pick
   checks in the picker or reply with names or numbers. For “what still needs
   verification?”, choose requirements triage and confirm the cited criteria.
   Give the revision and inputs the chosen checks need. Agree on an output
   workspace the reviewer can open, outside the prototype checkout. Confirm
   scope to start `run.md`; approve Evaluate when ready to run.
3. **Open the results:** Start at
   `artifacts/<KEY>/productize/<run-name>/run.md`. The first section shows all
   three checks, what ran or did not run, UTC timing, skill versions, and links
   to evidence. Use this path to ask “What was blocked?” or “Show me the
   source-only findings” without repeating checks.
4. **Decide what happens next:** Discuss the finding in chat. For example,
   “I’ll check tomorrow whether the saved filter appears in the list.”
   Productize records that action in `run.md`, confirms it, and stops.
   If you haven't decided, Productize explains what remains unverified
   and leaves the decision open. There is no report prompt. When sharing
   evidence, verify the reviewer can open it from their own machine.

For a dry run, fill the [traceability record](traceability-record.md) by hand
if needed. When comparing entry routes, check whether users
can choose, review, and reopen the same results.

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
