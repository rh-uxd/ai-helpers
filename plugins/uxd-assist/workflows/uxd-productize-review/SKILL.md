---
name: uxd-productize-review
version: 0.3.4
description: >-
  Evaluate changed areas of an existing prototype using checks the user
  selects. Use when a user asks for Productize or wants a scoped review
  with evidence and no fixes.
audience: "People reviewing changes to an existing prototype"
inputs: "An existing prototype, the changed user action or outcome to review, inputs for the selected checks, and an agreed output workspace"
outputs: "A traceable run record, selected check results, and an optional combined report on explicit request"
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
For any explicit resume or question about saved evidence, read this workflow
before opening the saved record, results, or report. For a same-build resume,
read `run.md`, its linked results, and look for a sibling
`productize-report.md` even when `run.md` has no report link. Verify that the
report links to the record and names the same prototype revision. In the
recap, provide clickable Markdown links to `run.md`, each relevant result, and
the verified matching report. Resolve links from the record's directory and
verify their targets; a backticked filename is not a link. Do not offer to
create or write a report as part of resuming. If no matching report exists,
omit its absence from the recap unless the user asks; then state accurately
that none exists, without offering to create it or implying Review is pending.
An explicit request to write a report is handled under Phase 3 and itself
authorizes that write. If a report exists but cannot be verified, explain the
gap. A saved-evidence question
alone is not a resume: answer from the workflow, record, and relevant result
without advancing the phase or changing artifacts. If the same message also
independently states a next action, record that action as described in the
Evaluate ending, answer the question, and stop without advancing phase,
resuming, or rerunning.
Supplying an old result alone is not a resume request.
A prior-build result is context, not coverage of the current build.
Any material scope change—including prototype revision, journey, selected
checks, or output location—requires a newly shown concrete plan and fresh
scope confirmation before writing, plus fresh execution approval before
running checks. Saved approvals do not carry to changed scope.

## Check menu

Show all three choices with the producing skill and what the check answers.
Say what is available, blocked by a missing prerequisite, or not applicable.
Every check-selection menu, including a host picker, must include all three
checks and **No checks**, even when some checks are blocked or not applicable.
Use a synchronous waiting multi-select picker when available; never use an
async picker that can disappear before the user answers. In Codex Desktop's
async-only Default mode, use the [Plan mode or chat handoff](references/run-guide.md#planning-mode-handoff)
after Phase 0 has identified the prototype and change, or after recapping an
explicit resume when a decision is due. Do not precede a bare first-use
introduction with mode choices. Otherwise present the menu in plain text.
State each check's availability; available or selected does not mean approved
to run. This workflow offers only these three checks; ask what the user wants
to learn if their request is unclear. Don't offer requirements verification
or other checks outside this menu. If a picker is dismissed, closes without an
answer, or returns no selection, treat that as no selection: do not infer a
choice or advance the run. Present the same choices in plain text and wait for
an explicit response. **No checks** is exclusive: if it is selected together
with any check, in a picker or in text, treat the response as no selection.
Clarify the conflict, present the choices in text, and wait; do not write or
run checks. Accept any valid subset by name or number in text.

1. **Accessibility** — `uxd-a11y-review` for the agreed journey on the matching
   preview. See [coverage](references/accessibility-coverage.md). If runtime
   is blocked, offer `uxd-a11y-source-audit` of matching source as a scope
   change. Source evidence does not establish runtime behavior.
2. **Requirements triage** — `uxd-prototype-evaluate` Quick Checks with only `classify`,
   no fixes, and its [prepared handoff](references/requirements-triage.md).
   Use Jira or reviewed written criteria to identify what still needs verification.
   Missing criteria block the check. It does not observe the UI or verify any criteria.
3. **PatternFly interaction fit** — verify the target's PatternFly dependency
   and version from the resolved target manifest when supplied and readable,
   or from equivalent authorized, verified project evidence. Do not require a
   local manifest or ignore a supplied manifest in favor of a summary. Record
   the evidence source and verified version. Resolve and read the active or
   staged `pf-assist` router from the target/workspace/plugin paths; do not
   assume it lives at the current checkout root. If the host can invoke the
   router, invoke it once and record the actual route. If the source is absent
   after checking resolved paths, or is present but this host has no callable
   route, state that precise limitation. Only then use the permitted direct
   fallback: open the relevant entry in the catalog shipped by
   `pf-catalog-interaction-patterns` in `pf-design-guide`
   ([source checkout](../../../patternfly/pf-design-guide/skills/pf-catalog-interaction-patterns/references/interaction-catalog.md))
   and note the direct route and reason. A present-but-uncallable router is
   not an absent router; never claim an invocation or routed handoff that did
   not occur.
   Compare approved observation or readable source with version- and
   variant-specific guidance, which takes precedence. Link both and report
   only that interaction's fit. Missing catalog, evidence, or guidance blocks the check;
   confirmed non-PatternFly is not applicable. Do not invoke `/pf-review` or
   start other audits.
4. **No checks** — save the confirmed scope and stop without running checks.

## Phases

Name the current phase. Confirm scope before writing the record and obtain
approval before Evaluate. Create the optional report only when explicitly
requested; the request itself is Review approval. Selecting checks does not
authorize execution.

### 0. Introduce Productize

For a bare first-use request such as “Let's get started with Productize,”
welcome the user with the `version` from this file's frontmatter. Briefly
explain that Productize scopes one changed journey in an existing prototype,
runs only selected checks after explicit approval, and saves traceable
evidence without editing the prototype. If the prototype or user-visible
change is missing, ask one focused question for only the missing detail(s).
Do not show the check menu or ask for a revision, output location, or approval
until the prototype and change are understood.

For a contextual request, reuse the supplied prototype, change, revision, and
evidence; do not ask for known details again or ask whether they are correct.
Fold the versioned introduction into a short plan using the supplied change.
Invite corrections only if the information is ambiguous or contradictory.
Continue only to the next unresolved scope decision: clarify the journey if
it could affect coverage, offer the check choices, then resolve remaining plan
details and show the plan for confirmation. Ask one decision at a time.

For example, given a PatternFly filter diff and no preview:

> Welcome to Productize, version {version}. We'll agree on what changed and
> review how the Name filter narrows the list. The diff is enough to compare
> it with PatternFly guidance; keyboard behavior needs a matching preview.
> Confirming scope saves the plan, and I run only checks you explicitly
> approve. The prototype itself won't be edited.

The introduction does not create artifacts or start checks. When explicitly
resuming, read the saved record and linked results (and any matching report)
and recap the active workflow version, saved phase, prototype revision,
journey, and run date. For each check, link its evidence and state the outcome,
coverage limits, and recorded UTC time; for requirements triage, read
`pe-state.json` and use `classify` timing. If only a date is available, say
the time was not recorded. Keep different-build results and proposed checks
separate from saved results. Link an existing matching report if present and
state its saved status accurately, without prompting for approval or offering
to create another report. If no matching report exists, do not introduce its
absence unless the user asks; then answer that none exists, without offering
to create it or implying Review is pending. For a question about
saved evidence alone, first read this workflow, the record, and relevant
result, then answer read-only without advancing a phase or changing artifacts.
If the same message also independently states a next action, follow the
Evaluate ending: record the action, answer the question, and stop without
advancing phase, resuming, or rerunning.
In chat, explain `prototype-verifiable` and `NOT_RUN` as “could be tested in
the prototype, but we didn't test it”; do not echo the raw codes to the user,
and keep them in saved evidence.

### 1. Agree on scope

Confirm the prototype revision and
what changed for the user. One **journey** means one user goal or action and
its relevant outcome, not a required journey map, persona, or walkthrough.
“Save a filter and see it in the saved list” is enough. Reuse that scope
from the request or criteria; ask “Which change should we focus on?” only
if the answer would change coverage. For an interaction check, identify the
relevant screen/state; text triage needs no screen capture or live preview.
Claim diff coverage only from the reviewed head
and base, and runtime observations only from a matching preview.

If the target is unclear, offer known project workspaces, worktrees, or
MRs, plus **Another prototype or change**. The tooling checkout alone
isn't a prototype. If the user explicitly resumes a matching run, link it
and recap its saved scope, revision, outcomes, timing, and limits; read each
linked result and any existing matching report. Keep a different build's
results separate and do not count them as coverage of the current build. Do
not resume merely because the user asks a question about saved evidence.

Once the prototype and change are understood and check selection is the next
unresolved decision, show the three checks in menu order plus **No checks**.
On Codex Desktop, apply the linked mode handoff only at this point, not before
the bare Phase 0 intake.
Note prerequisites and recommend checks for the changed journey.
Recommend from the question: “what still needs verification?” → requirements
triage; “can I complete it with the keyboard?” → accessibility; “does this
interaction follow the PatternFly pattern?” → PatternFly interaction fit.
Explain any blocker. A recommendation never selects a check.
Recap the change, revision, selected checks, and reviewer-accessible output
location in a concrete plan. Show that plan before accepting confirmation.
Ask “Confirm scope” or “Change scope” using the host's question tool when
available, or in text. A selection alone is not scope confirmation or
execution approval. A reply confirming the shown plan's scope alone saves
`run.md` and then waits; it does not approve Evaluate.
One reply may authorize both scope and execution only when it explicitly
confirms the shown scope and explicitly approves running ready check(s). If
multiple checks are selected and the user names only a subset, record approval
for that subset and run only those checks once; the other selected checks
remain pending and must not run without separate approval. For example,
“Confirm scope and run PatternFly” approves only PatternFly, while “Confirm
scope and run the selected checks” approves every selected ready check. In a
write-capable mode, record both approvals and do not ask again before running
the approved subset. In a planning-only mode, retain the exact approvals in
the thread and defer the record write and execution until the user returns to a
write-capable mode. Do not infer either approval from “looks good,” a picker
selection, or a request to start Productize.

On scope confirmation in a write-capable mode—or after returning to one with
an unchanged plan previously confirmed in Plan—start `run.md` from the
[run record template](references/traceability-record.md). List all three
checks first. Record the confirmed scope, target revision, verified UTC
confirmation time when available (otherwise `Unknown` or a verified date only),
selected checks, approval state, and next decision. Never invent midnight or
timestamp precision. Do not write for a
tentative proposal. In a planning-only mode, keep the confirmed plan and
explicit approvals in this thread without writing artifacts or running checks.
After returning to a write-capable mode, carry prior scope confirmation and
execution approval only if the exact plan is unchanged, and write `run.md`
first. If **No checks** is the sole selection, record the scope and stop without
evaluating or asking for Evaluate approval. Otherwise, if scope was confirmed
without execution approval, ask for or wait for explicit Evaluate approval;
if execution was already explicitly approved, run only the explicitly
approved ready checks once. Leave other selected checks pending. A scope-only
confirmation with selected checks still needs explicit Evaluate approval.
Switching modes grants no approval. If the
prototype revision, journey, selected checks, or output location changes,
show the updated concrete plan and obtain fresh scope confirmation before
writing or acting; obtain fresh execution approval before running any selected
ready checks.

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
  For PF fit, inspect the supplied/readable manifest or equivalent authorized,
  verified project evidence and the resolved router source; record whether the
  router was actually invoked or a direct fallback was used and why. Do
  not infer an invocation or an exactly-once count from selection, reasoning,
  or artifact writes. If the host cannot expose whether it was invoked, say
  the invocation is unverified. A guess is not a result.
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

Determine choice and applicability before readiness. **No checks** or an
explicit choice not to run a check remains **Skipped**; a confirmed non-fit
remains **Not applicable**. Report readiness separately for those checks and
do not overwrite either status with **Blocked**. Put readiness blockers in
separate prose or Details (for example,
`Readiness: blocked — no matching preview`). Use **Blocked** (`blocked`) in
narrative and machine-readable status only when an applicable, selected check
cannot proceed because a required prerequisite is missing; name that
prerequisite. Use **Not run** only when an unattempted check has no known
blocker and was not explicitly skipped. On a saved-evidence question alone,
first read the workflow, record, and relevant result, then answer with
the same attribution and links without advancing a phase or changing
artifacts. If that message also independently states a next action, record
the action in `run.md`, answer the evidence question, and stop; do not resume
or rerun the check or advance phase.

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

In chat, link to `run.md` and briefly explain why you checked, what you
recommended, what the user selected, what actually ran, and what the result
means for their next decision. Say when a choice was not recorded. An
evidence question alone is read-only and does not advance the run. If the user
states a next action, always record it in the existing `run.md` with a verified
UTC timestamp when an authorized clock source is available, plus any stated
owner or review status; preserve the evidence and confirm what you recorded.
If no verified time is available, record `Unknown` or a date-only value when
the date is verified. Never invent a time or encode a date-only value as
midnight. If the user also asked a question, answer it. Then stop without
advancing phase. A stated future action is not permission to run
another check. If no action is stated, leave the decision open and explain the
specific evidence gap; ask at most one question about that gap if useful. Do
not prompt for a report, create a report, or leave the run in a pending Review
state unless the user explicitly asks for the optional combined report.

### 3. Review findings with the user

An explicit request to write the optional combined report is itself Review
approval; do not ask for a separate approval. That request authorizes writing
`productize-report.md` beside `run.md`, marked `Pending review` and linked to
the record. Link the detailed results; attribute findings to skills and
include evidence, limits, and next steps. Do not update the Evaluate record's
status or add a report backlink as part of report creation.

Recording a user's stated next action is independent of Review and does not
require an existing report. Follow the Evaluate ending: record the action,
verified UTC time when available (otherwise `Unknown` or a verified date only),
and any stated owner or review status in `run.md`; never invent midnight or
timestamp precision. Confirm it, and stop. Do not require, offer, or create a report as a condition for recording
that action. If the user explicitly requests both a report and a next-action
record, perform both authorized writes and confirm them; preserve scope,
check outcomes, and evidence. A report request does not authorize edits to
the prototype or sharing.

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
