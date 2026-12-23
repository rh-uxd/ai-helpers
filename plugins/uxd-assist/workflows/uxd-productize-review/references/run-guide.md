# Run Productize Quick

Findings are shared in chat as they become available. Once the approved checks
are accounted for, Productize saves a plain-language report beside `run.md`
unless you ask to skip it. You can discuss findings as soon as they appear.

1. **Start:** Ask UXD Assist “Help me review this prototype change” or ask for
   Productize by name. UXD Assist is the entry router.
   Any host with access to [the workflow file](../SKILL.md), the selected
   inputs, and a writable output workspace can follow the same instructions.
   A new run starts with the workflow version and a short plan. To resume,
   provide the existing `run.md` for a recap of outcomes and the next decision.
2. **Agree on the plan:** Identify the exact prototype revision, one changed
   user action/outcome, the checks and what each answers, any blockers, and an
   output workspace the reviewer can open outside the prototype checkout.
   A journey map is not required. Pick checks by name or number.
   Confirm the plan before Productize writes `run.md` or starts any check.
   A request to run, a selected check, or an earlier approval does not replace
   this confirmation. If the revision, journey, checks, or output changes,
   confirm the updated plan again.
3. **Approve Evaluate:** After scope is confirmed, explicitly approve the
   selected ready checks. Scope agreement is not permission to run. For “what
   still needs verification?”, requirements triage needs reviewed criteria;
   classification does not verify the UI or acceptance criteria.
4. **Open the results:** Start with `productize-report.md` in
   `artifacts/<KEY>/productize/<run-name>/` for what ran, what the evidence
   showed, and what to do next. Open `run.md` for scope, timing, skill versions,
   and evidence, even if you skipped the report. Ask “What was blocked?”
   without repeating checks.
5. **Decide what happens next:** Discuss the finding in chat. For example,
   “I’ll check tomorrow whether the saved filter appears in the list.”
   Productize records that action in `run.md`, confirms it, and stops.
   If you haven't decided, Productize explains what remains unverified
   and leaves the decision open. There is no report prompt. When sharing
   evidence, verify the reviewer can open it from their own machine.
6. **Give feedback (Red Hat projects):** Use the single Productize feedback
   form entry point and include the run ID, `run.md` link, and prototype
   PR/MR and revision when available. Include time spent, retries, and
   whether you completed your task. Work scoped to a Red Hat product can
   qualify even in a personal repo. Ask for the Jira feedback-ticket path
   only when requesting a new check or RFE.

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
