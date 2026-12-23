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
   showed, and what to do next. Open `run.md` in the same folder even if you
   skipped the report. It starts with all three checks, coverage, and linked
   findings or open questions. **Scope and evidence** explains the approved
   methods, skills, and limits. **Details** lists timing and environment.
   Ask “What was blocked?” without repeating checks. To get a report after
   opting out, ask “Generate the report from this run’s saved results.”
   To reopen one, provide `run.md`; Productize checks the report beside it
   even when the record has no link. Reopening does not rewrite either file.
5. **Decide what happens next:** Discuss the finding in chat. For example,
   “I’ll check tomorrow whether the saved filter appears in the list.”
   Productize records that action and any stated owner in `run.md`, confirms
   it, and stops without applying fixes.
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
observation or source as `--result`, versioned guidance as `--support`, and the resolved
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

## What access do I need?

For first use, follow the [setup for your host](https://github.com/rh-uxd/ai-helpers/blob/main/README.md#quick-start)
to install `uxd-assist`. Ask UXD Assist, “Use Productize to review the changed
Name filter in this PR. What can you check from the diff?” If your host
cannot discover the workflow, add a current ai-helpers clone to its workspace
and point it at [the workflow file](../SKILL.md). Check the version in the welcome.

- **Source or diff:** A readable local checkout doesn't need a GitLab
  connection. A private MR link needs repo access from the session. If that
  repo requires sign-in or VPN, connect or provide authorized local source
  and revision details instead.
- **Requirements triage:** Use accessible Jira or provide reviewed written
  criteria. This categorizes requirements for later verification. It needs
  no preview and gives no UI verdict.
- **Runtime accessibility:** Runtime observations need a matching preview,
  and the browser doing the check must reach it. For `localhost`, confirm the
  session's browser can open it. If it can't, provide a matching reachable
  preview, explicitly choose a matching-source audit, or leave runtime
  blocked. A running mock preview supports observations of the states it
  implements. Label mock data and unexercised paths; a static screenshot
  alone cannot establish keyboard behavior.
- **PatternFly interaction fit:** Use readable source or an observation plus
  applicable versioned guidance, after confirming that the project uses
  PatternFly. A source comparison can proceed without a preview; it doesn't
  prove how the UI behaved.
- **Run record:** The assistant needs a writable folder outside the prototype
  checkout. For a second review or another session, use a location where the
  reviewer can open `run.md` and its linked evidence.

Explain connections relevant to the plan, not a global setup checklist.
Say what access is unverified and what it could block. Offer an alternative
when one exists. Don't ask for credentials in chat.

## Link a finding to its evidence

In the detailed result, show the **state or trigger**, **what was found**,
and **the applicable guidance**. For example: **Dataset compatibility error —
“View details” is inside helper text.** Link the verified component and lines
and the applicable PatternFly helper-text guidance. Say if other states were
not checked.

For source, open the file and verify the lines. Use a repo-relative file
and line range as the label. Use a commit-pinned link only if it contains the
reviewed code; otherwise link the accessible local file relative to the result
and disclose working-tree changes or reviewer access limits. For a runtime
claim, link the screen, state, screenshot, or recorded observation. Say when
the source location is unknown. Don't infer runtime behavior from source.
