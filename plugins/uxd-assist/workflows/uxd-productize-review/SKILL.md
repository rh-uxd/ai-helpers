---
name: uxd-productize-review
version: 0.4.0
description: >-
  Evaluate changed areas of an existing prototype using checks the user
  selects. Use when a user asks for Productize or wants a scoped review
  with evidence and no fixes.
audience: "People reviewing changes to an existing prototype"
inputs: "An existing prototype, the changed user action or outcome to review, inputs for the selected checks, and an agreed output workspace"
outputs: "A traceable run record, selected check results, and a combined report at the end of Evaluate"
---

# Productize Workflow

Evaluate selected changes, not the whole prototype. The phases are fixed;
the checks are selectable. The [run guide](references/run-guide.md) covers
how to start or resume from any host that can open the workflow and evidence.

Read authorized inputs and write only evaluation artifacts. Do not change
the prototype or source project, apply fixes, evaluate Figma directly,
certify readiness, or publish.

## Context management

Use inputs already provided; ask only for gaps that could change the plan.
When reopening a run, read `run.md` and the relevant saved results instead
of rerunning. Link the existing report if it links back to this record and
names the same prototype revision. A recap or evidence question does not
create or refresh a report. Supplying an old result alone is not a resume request.
A prior-build result is context, not coverage of the current build.
Confirm changes to scope before acting; a saved record grants no permission.

## Check menu

Show all three choices with the producing skill and what the check answers.
Say what is available, blocked by a missing prerequisite, or not applicable.
Available does not mean approved to run.

1. **Accessibility** — `uxd-a11y-review` for the agreed journey on the matching
   preview. See [coverage](references/accessibility-coverage.md). If runtime
   is blocked, offer `uxd-a11y-source-audit` of matching source as a scope
   change. Source evidence does not establish runtime behavior.
2. **Requirements triage** — `uxd-prototype-evaluate` Quick Checks with only `classify`,
   no fixes, and its [prepared handoff](references/requirements-triage.md).
   Categorize agreed criteria for later testing; no UI is tested. When selected,
   show what Jira returned (or why it couldn't be read) and the exact criteria
   with their sources, per the handoff, in the existing scope or Evaluate decision.
3. **PatternFly interaction fit** — use `pf-assist` to route to the interaction
   catalog in a confirmed PatternFly project. If the router is unavailable,
   use the same catalog directly and note the route. Open the relevant entry in the catalog
   shipped by `pf-catalog-interaction-patterns` in `pf-design-guide`
   ([source checkout](../../../patternfly/pf-design-guide/skills/pf-catalog-interaction-patterns/references/interaction-catalog.md)).
   Compare approved observation or readable source with version- and
   variant-specific guidance, which takes precedence. Link both and report
   only that interaction's fit. Missing catalog, evidence, or guidance blocks the check;
   confirmed non-PatternFly is not applicable. Do not invoke `/pf-review` or
   start other audits.

Use the [check inputs, results, and citations](references/check-evidence.md)
when recommending checks and reviewing their results. For each recommendation,
briefly say why it helps here, what it needs, and what the user will get back.
Use supplied inputs first; ask only for gaps that affect the selected checks.

## Phases

Name the current phase. Confirm scope before writing the record and obtain
approval before Evaluate. Selecting checks does not authorize execution.
Evaluate approval covers saving the results and report in the agreed workspace,
unless the user asks to skip the report. It does not approve or share findings.

Ask for one unresolved decision at a time. Put the relevant plan or result
beside the question; use the next named action rather than “Continue?”
Reuse explicit decisions for the same scope, including when the user answers
in chat. Carry approved scope and inputs to the producer without repeating
intake; separate tool or provider consent still applies. A check-specific
blocker does not hold up other approved, ready checks.
Share findings in chat. Discuss findings and record decisions directly, without
asking for Review approval.

### 0. Introduce Productize

On a new run, welcome the user with the `version` from this file's frontmatter.
Explain the plan using the change they brought. For example:

> Welcome to Productize, version {version}. We'll agree on what changed and
> which checks would help. With your approval, I'll run those checks and save
> a plain-language report alongside the evidence in your run record. Then we
> can review the findings and decide what to do next. The prototype stays unchanged.

Offer to adjust the plan and move straight to the scope question below in the
same reply. The introduction does not create artifacts or start any checks.
When resuming, read the existing record and recap the last outcome, any blockers,
and the next decision instead of repeating the welcome. For a question about
saved evidence alone, answer it without starting a new run.

### 1. Agree on scope

Scope agreement is required for every new run and every material scope change.
Never infer it from a request to “run Productize,” a check selection, supplied
inputs, or an earlier approval. First show a concrete plan with the prototype
and exact revision, the changed user action or outcome, selected checks and
what each would answer, known blockers, and the reviewer-accessible output
location. Ask the user to **Confirm scope** or **Change scope**. Do not create
`run.md` or start a check until the user confirms the plan. A change to the
prototype revision, journey, checks, or output location requires a new scope
confirmation. After scope is confirmed, obtain explicit Evaluate approval
before running checks; do not treat a scope confirmation alone as permission
to run.

Confirm the prototype revision and
what changed for the user. One **journey** means one user goal or action and
its relevant outcome, not a required journey map, persona, or walkthrough.
“Save a filter and see it in the saved list” is enough. Reuse that scope
from the request or criteria; ask “Which change should we focus on?” only
if the answer would change coverage. For an interaction check, identify the
relevant screen/state; text triage needs no screen capture or live preview.
Claim diff coverage only from the reviewed head
and base, and runtime observations only from a matching preview.

Show a short plan for one changed journey: which checks would help, what each
would answer, and when the user will review it. If checks are not yet chosen,
ask “Which checks should we include?” using the host's multi-select question
tool (GUI or terminal), when available.
Keep the menu numbers fixed even if a check is blocked or not applicable.
Offer an explicit “No checks” choice. If there is no multi-select, ask with
the same numbered menu in text and accept any subset by name or number.
A blank, dismissed, or conflicting choice is not a selection.
Recommend from the question: “what still needs verification?” → requirements
triage; “can I complete it with the keyboard?” → accessibility; “does this
interaction follow the PatternFly pattern?” → PatternFly interaction fit.
Explain any blocker. A recommendation never selects a check.
Recap the change, revision, selected checks, and reviewer-accessible output
location. Ask “Confirm scope” or “Change scope” using the host's question tool
when available, or in text. Reuse explicit answers, but do not skip showing the
plan and getting confirmation of it.

On scope confirmation, start `run.md` from the
[run record template](references/traceability-record.md). List all three
checks first. Record the confirmed scope, target revision, UTC confirmation
time, and next decision. Do not write for a tentative proposal. Wait for
approval to Evaluate if not already given. If no checks are selected,
stop without evaluating.

### 2. Evaluate the selected checks

Run only approved, ready checks. Pass each producer only the approved inputs
and scope. Obtain any separate tool or provider approval and use safe test data.
Full Evaluation and agentic walkthroughs are outside this workflow, even if
requested. Offer the scoped checks; never silently
substitute consistency checks or simulate a user.

Record Evaluate approval and each check's start and finish as they occur.
Update the record with what ran, what was reused, and what did not run.
Resume older records without guessing missing details or reformatting them.

Before marking a selected check **completed**, compare its `run.md` entry
with the actual invocation or saved producer output:

- **Who did what?** Name the producer and verified version or revision (or
  `Unknown`), the route used, and whether the result is new or supplied.
  For PF fit, open the router when available and the relevant catalog entry;
  if using the allowed direct fallback, record why. A guess is not a result.
- **Which revision?** Compare the target revision with the revision identified
  by the evidence. If different, say **prior build only**; if unidentified, say
  **build unknown**. Keep the current target unverified in both the summary and
  any structured status. Do not change the old record. For triage compare the
  reviewed packet identity; classifying its text leaves every AC `NOT_RUN`.
- **Can the reviewer reopen it?** Open the result and supporting sources; put
  clickable links beside the claim (for PF fit: observation and applicable
  guidance; for supplied results: task result and build evidence). Resolve
  links from the saved document. Never report a check as completed from a
  filename, pasted summary, or a skill that was only recommended.

If the check did not run, say **not run**; if a missing prerequisite prevents
it, say **blocked** and name what is missing. On an evidence-only question,
give the same attribution and links in chat without starting a run.

For runtime accessibility, compare the approved methods and states with the
producer's actual observations using the [Quick coverage rules](references/accessibility-coverage.md#outcomes).
Report **Partial accessibility review** if only part was covered; a producer's
“completed” label is not enough. Show the scope-qualified status in chat and
`run.md`. Include the compact coverage table in chat and the saved result.
Keep functional and requirements observations separate unless the evidence
demonstrates a specific accessibility impact.

For supplied local text evidence, the host uses the [read-only evidence
handoff](references/run-guide.md#local-evidence-handoff) before synthesis.
Use its source texts for interpretation and preserve the receipt in the
linked result or run details. Its receipt proves a read, not execution
of the producing skill.
Link native skill outputs. For chat-only results, save the full outward-facing
output as `checks/<check-id>.md` (`accessibility`, `requirements`, or `patternfly`).
Link each saved result from `run.md` with a clickable relative Markdown link.
Requirements triage produces a native run: use the validated run and receipts
in the prepared handoff, not the chat-only fallback.
For example, use `checks/patternfly.md` as the link target for a saved PatternFly finding. Keep findings and
qualifiers unchanged.

As results become available, post them in chat with `run.md`, evidence,
coverage limits, and useful next observations. Once the approved batch is
accounted for in `run.md`, write the combined report below in the same turn,
even if approved work was partial or blocked. Mark unapproved checks as
unrun or awaiting approval; do not wait for them to finish the report.
Lead the final reply with what ran, any important gaps, and the first useful
next step. Link the report first, then `run.md` for detailed evidence. If a
report write fails, still share findings and the record, and say what could
not be saved. Answer follow-up questions directly.

If the user states a next action, record it in the existing `run.md` with
the UTC time and any stated owner or review status. Preserve the evidence
and link a matching saved report if the user referenced it and the record
does not already link to it.
Briefly confirm what you recorded, answer any question they also asked, and
stop. “I'll test that tomorrow” is the user's plan, not permission to run
another check. If no action is stated, leave it open. Answer with the
specific gap, for example: “We haven’t observed whether the filter appears
in the saved list.” Ask at most one question about that gap if useful.
End there; do not append a menu of other checks, phases or reports.

### 3. Review findings and save the combined report

Enter Review once the approved batch is recorded and the report is due, or
when asked to write a report for an earlier run. Review is a results phase.
Use the [report template](references/report-template.md) to save
`productize-report.md` beside `run.md` when Evaluate finishes. Skip automatic
generation for scope-only confirmation, **No checks**, or an explicit opt-out.
An explicit request can generate the report from an earlier run's saved results
without running checks. Read the record and evidence first. Do not change
saved check statuses, evidence, or human decisions to produce a report.

Link the report and record to each other using relative links, adding the
backlink only after verifying the report was saved and matches the run and
revision. For a new batch on the same run and revision, refresh that run's
report using the accumulated evidence. If the user opts out of refreshing an
existing report, say which results are newer. Keep other runs and their reports
intact. Keep human decisions and review status in `run.md`; a generated report
is not sign-off. Writing it does not authorize prototype changes or sharing.

## Share feedback

After the approved checks finish and the saved report can be opened, link
the report before offering feedback in the same reply. If the user skips
the report, skip the completion offer. For a confirmed Red Hat project,
offer one feedback entry point for the completed run: **Give feedback on this
Productize run**. Invite what worked and what could be improved, plus time
spent (by phase if known), how many times they retried, and whether they
completed the task. Don't wait for an answer to finish the run or repeat the
offer when reopening the report.
Do not offer this internal feedback path when the project is not confirmed as
Red Hat.

Use the project scope to identify Red Hat work. A project scoped to a Red Hat
product (for example, OpenShift AI) qualifies even in a personal repo. If
the work is explicitly external or its Red Hat context is unknown, use the
generic draft path. The responder form handles any sign-in it requires.

If a blocker prevents progress at Scope, Evaluate, or Review, explain what
stopped and any recovery option first. Continue approved checks that can
still run. For a confirmed Red Hat project, offer the same feedback entry
point once per unresolved blocker. If a report and blocker are shared in
the same reply, offer feedback only once. Examples
include required access that cannot be resolved, an approved check that
cannot produce usable evidence, or a report that cannot be saved or reopened.
If nothing can proceed, leave the run in its current phase. Don't ask for a
phase approval that won't let the user make progress.
Routine approvals, requests for missing inputs the user can provide, skipped
checks, and cancellations do not trigger this offer. When resuming, don't
offer feedback again for a blocker already reported in the saved run or in
the conversation. Ask only about a new stop or when the user requests feedback.

Offer the single [Productize feedback form](https://docs.google.com/forms/d/e/1FAIpQLSderupdPx0G9iIZ3DpQRZynRA_6iRV1OwBbklmFxRPVslj8xw/viewform)
as the default entry point. The user submits it themselves. Do not list Slack
or Jira as parallel destinations for ordinary run feedback. Alongside the
form offer, give the user a short, copyable summary from the run record:
the actual run ID, a link to `run.md` (or its saved path), the prototype PR/MR
and revision, checks run, and the recorded outcome, when available. Include
recorded times and retry counts if known; otherwise invite the user to add
them and mark any time estimates as estimates. Do not guess missing details.
Tell the user they can ask in this session if they have questions about the
form or need help finding an answer in the run record. If the project is
external or Red Hat affiliation is unknown, don't show internal routes; offer
to help capture a generic feedback draft in chat instead. If the user
cannot open the form, offer the same draft fallback.

If the user specifically asks to request a new check or an RFE, load
`uxd-feedback` from `uxd-workshop` and use its Jira feedback-ticket path for
that request instead of sending it as routine run feedback. Pass **Productize**,
the run ID and `run.md` link, prototype PR/MR and revision when available, and
the user's request. A Jira write still requires a verified route, a preview,
and explicit confirmation; otherwise provide a clearly labeled draft. Do not
offer a Jira ticket for ordinary usability feedback. Do not offer the internal
form or Jira path for a project that is not confirmed as Red Hat.

When a host question tool is available, offer only **Open Productize feedback
form** and **Skip**; otherwise provide the single link in chat and say the user
can ignore it. Offer once per completed run or unresolved blocker, and don't
repeat on resume. Feedback must not alter the run's phase, scope, approvals,
or artifacts. A direct feedback request about Productize follows the same Red
Hat check and routing rules without starting a review.

## Artifacts

Use a fresh `artifacts/<KEY>/productize/<run-name>/` in the agreed output
workspace, outside the prototype checkout and installed plugins. Format each
new `<run-name>` as `YYYY-MM-DD_HH-mm-ss-UTC_<slug>`: the current UTC date and
time, followed by a short lowercase kebab-case description of the change.
For example, `2026-12-01_17-20-47-UTC_model-switch`. Use the same exact run
name as the run ID in `run.md`. When resuming, reuse the existing run name; do
not create a new one or overwrite prior runs. Use a safe ticket key or agreed
prototype ID. Keep native evaluator artifacts in place and prior runs intact.

Open evidence files before citing them. Resolve input paths from the output
workspace unless another base is supplied; link from the saved document's
directory. State access gaps
instead of inventing evidence. Do not store credentials or private reasoning.
