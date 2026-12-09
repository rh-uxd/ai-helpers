# Run Productize Quick

1. **Start:** Ask UXD Assist “Help me review this prototype change” or ask for
   Productize by name. UXD Assist is the entry router.
   Any host with access to [the workflow file](../SKILL.md), the selected
   inputs, and a writable output workspace can follow the same instructions.
   A new run starts with the workflow version, the check menu, and a short
   plan. If the target is open, choose a suggested prototype or give another
   link, path, or change. To resume, provide the existing `run.md` for a recap
   of the prototype, revision, checks, dates, coverage gaps, and next decision.
2. **Confirm scope:** Say what changed for the user (for example, “Save a
   filter and see it in the saved list”). No journey map is required. The
   workflow opens a native picker on hosts that can wait for you to answer.
   For a single-select picker, you can type a combination in its free-text
   field. If a picker isn't usable or disappears, use the choices in chat. A
   highlighted default or missing reply never advances the review. For “what
   still needs verification?”, choose requirements triage and confirm the cited criteria.
   Give the revision and inputs the chosen checks need. Agree on an output
   workspace the reviewer can open, outside the prototype checkout. Confirm
   scope to start `run.md`; approve Evaluate when ready to run.
3. **Open the results:** Start at
   `artifacts/<KEY>/productize/<run-name>/run.md`. The first section shows all
   three checks, what ran or did not run, UTC timing, skill versions, and links
   to evidence. Use this path to ask “What was blocked?” or “Show me the
   source-only findings” without repeating checks.
4. **Review and decide:** Approve Review to create `productize-report.md`.
   Tell the assistant which next action and owner to record. Recording a
   decision does not apply fixes. Verify the reviewer can open the package;
   a path on another machine is not a shared link.

For a dry run, fill the [traceability record](traceability-record.md) by hand
if needed. When comparing entry routes, check whether users
can choose, review, and reopen the same results.

## Native wait

In Codex Desktop Default mode, call `request_user_input_async` and `sleep`
as **direct tools**, outside `exec` or `ALL_TOOLS`. For example, use
`{"questions":[{"title":"What would you like to do next?","options":["Hold here","Approve the report","Plan a new evaluation"]}]}`.
On `{"accepted":true}`, call `sleep` immediately with
`{"duration_ms":120000}`. A reply interrupts it; use the submitted reply
to make the decision. Don't finish the turn before the wait returns.
In Plan mode, use the direct waiting `request_user_input` tool with its
own schema. Use chat if the direct tools for the current mode are unavailable
or the wait ends without a reply.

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
