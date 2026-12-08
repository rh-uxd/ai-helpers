# Run Productize Quick

1. **Start:** Ask UXD Assist “Help me review this prototype change” or ask for
   Productize by name. UXD Assist is the entry router.
   Any host with access to [the workflow file](../SKILL.md), the selected
   inputs, and a writable output workspace can follow the same instructions.
   A new run starts with the workflow version and a short plan. To resume,
   provide the existing `run.md` for a recap of outcomes and the next decision.
2. **Agree on the plan:** Identify the exact prototype revision, one changed
   user action/outcome, the checks and what each answers, any blockers, and an
   output workspace the reviewer can open. A journey map is not required.
   Confirm the plan before Productize writes `run.md` or starts any check.
   A request to run, a selected check, or an earlier approval does not replace
   this confirmation. If the revision, journey, checks, or output changes,
   confirm the updated plan again.
3. **Approve Evaluate:** After scope is confirmed, explicitly approve the
   selected ready checks. Scope agreement is not permission to run. For “what
   still needs verification?”, requirements triage needs reviewed criteria;
   classification does not verify the UI or acceptance criteria.
4. **Open the results:** Start at
   `artifacts/<KEY>/productize/<run-name>/run.md`. The first section shows all
   three checks, what ran or did not run, UTC timing, skill versions, and links
   to evidence. Use this path to ask “What was blocked?” or “Show me the
   source-only findings” without repeating checks.
5. **Review and decide:** Explicitly approve Review to create
   `productize-report.md`. Tell the assistant which next action and owner to
   record. Recording a decision does not apply fixes. Verify the reviewer can
   open the package; a path on another machine is not a shared link.
6. **Give feedback (Red Hat projects):** Use the single Productize feedback
   form entry point and include the run ID, `run.md` link, and prototype
   PR/MR and revision when available, along with time spent by phase, retries,
   and whether you completed your task. A personal or local repo is eligible
   if the run was for Red Hat work; tell the assistant if this is unclear.
   For a new check or RFE, use the **UXD Skills feedback** shortcut in
   [#uxd-ai-experiments](https://redhat.enterprise.slack.com/archives/C08MC2GJ7NE).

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
