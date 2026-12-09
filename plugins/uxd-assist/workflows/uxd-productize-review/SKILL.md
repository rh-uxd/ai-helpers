---
name: uxd-productize-review
version: 0.3.4
description: >-
  Evaluate changed areas of an existing prototype using checks the user
  selects. Use when a user asks for Productize or wants a scoped review
  with evidence and no fixes.
audience: "People reviewing changes to an existing prototype"
inputs: "An existing prototype, the changed user action or outcome to review, inputs for the selected checks, and an agreed output workspace"
outputs: "A traceable run record, selected check results, and a combined report after Review approval"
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
When reopening a run, read `run.md` and its relevant evidence instead of
rerunning. Open the report beside the record before saying Review has
started: it must link back to this record and name the same revision.
If Evaluate is complete and the report is absent, say “No report yet —
waiting for Review approval,” even if the record says “Pending review.”
If the report exists but can't be verified, explain the gap before offering
to write anything. Supplying an old result alone is not a resume request.
A prior-build result is context, not coverage of the current build.
Confirm changes to scope before acting; a saved record grants no permission.

## Ask questions the user can answer

Put the plan or saved-run recap in the conversation before asking. Ask one
decision at a time, with self-contained choices in plain language. Use the
host's native picker by default for starting points, resume decisions,
check selection, and approvals. The user doesn't have to request it.
Check the current mode's direct tools before falling back to chat. Native
question tools can be available even when the connector catalog has none.
If unsure, check the [native wait instructions](references/run-guide.md#native-wait)
before sending the question as a final message.

- If a picker waits for an answer, use it directly. For checks, prefer
  multi-select. If the picker only supports one selected option, offer
  valid single-check choices and **No checks** within its option limit,
  and tell the user they can enter any combination in its free-text field.
  Keep the full numbered check menu in chat.
- If a picker acknowledges display and returns immediately, use the
  [native wait instructions](references/run-guide.md#native-wait). After
  the picker accepts the question, wait immediately, once, for up to
  two minutes. Keep the turn open so the user can click an answer; don't
  send a final message or do dependent work while waiting. If input
  interrupts the wait, inspect the actual reply before advancing.
- If there's no compatible picker or native interruptible wait, or the
  question fails, is dismissed, or times out unanswered, put the pending
  question and choices in chat. Don't retry in a loop or use shell delays.
  Respect an explicit request to stop.

An unanswered, dismissed, conflicting, or default-highlighted choice does
not select a check, resume a run, or grant approval. Wait for an explicit
answer before advancing. If an approval picker highlights its first option,
put the option that leaves the run unchanged first. Answer questions about
the plan without treating them as confirmation. In user-facing progress, questions, and recaps, use
only plain language for internal statuses. Replace “prototype-verifiable”
with “could be tested in the prototype” and `NOT_RUN` with “we didn't test
it.” Do not repeat the raw labels, including in parentheses or code
formatting. Preserve them in the linked evidence and artifacts.

## Check menu

Show all three choices with the producing skill and what the check answers.
Say what is available, blocked by a missing prerequisite, or not applicable.
Available does not mean approved to run. This workflow offers only these
three checks; ask what the user wants to learn if their request is unclear.
Don't offer requirements verification or other checks outside this menu.

1. **Accessibility** — `uxd-a11y-review` for the agreed journey on the matching
   preview. See [coverage](references/accessibility-coverage.md). If runtime
   is blocked, offer `uxd-a11y-source-audit` of matching source as a scope
   change. Source evidence does not establish runtime behavior.
2. **Requirements triage** — `uxd-prototype-evaluate` Quick Checks with only `classify`,
   no fixes, and its [prepared handoff](references/requirements-triage.md).
   Use Jira or reviewed written criteria to identify what still needs verification.
   Missing criteria block the check. It does not observe the UI or verify any criteria.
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

## Phases

Name the current phase. Confirm scope before writing the record, obtain approval
before Evaluate, and wait for Review approval before creating the report.
Selecting checks does not authorize execution.

### 0. Introduce Productize

On a new run, welcome the user with the `version` from this file's frontmatter.
Explain the plan using the change they brought. For example:

> Welcome to Productize, version {version}. We'll agree on what changed and
> which checks would help. With your approval, I'll run those checks and save
> the evidence in a run record. Then we can review the findings together and
> decide what to do next. The prototype itself won't be edited.

Move straight to the scope question below in the same reply, including the
check menu. The introduction does not create artifacts or start checks.
When resuming, use the saved-run recap below instead of repeating the welcome.
For a question about saved evidence alone, answer without starting a new run.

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

If the target is unclear, offer a short list of relevant starting points:
the current prototype workspace, a recent worktree or MR for this project,
or a matching saved run. Use project context or a read-only worktree listing
in the prototype repository. Label each option and include **Another
prototype or change** for a link, path, or user outcome. Don't invent
options, search unrelated workspaces, or silently choose a default. If the
user already named the target, skip this choice.

The checkout that supplies these workflow instructions is a tool source,
not a prototype candidate. Don't propose its commits or user flows just
because it is the current directory or was named to load the workflow. If
there is no known prototype candidate, ask for a prototype workspace, MR,
preview, or saved run and still show the check menu.

If the user hasn't decided whether to resume a matching run or start fresh,
ask that question first. Link the saved run and say which prototype and user
action it covered and what is still pending. Let the user start fresh with
the same prototype or another one. Show the check menu for context but wait
for the run choice before asking for check selection or approval.
If the user explicitly asks to resume, open `run.md` and its relevant linked
evidence before proposing checks; don't ask whether to resume again. In the
recap, name the prototype, recorded revision, user action, and run date.
Give each check its own line with its recorded UTC time, outcome, main
limit, and evidence link where available. Get the time from `run.md` or linked
results (for triage, the `classify` timestamp in `pe-state.json`). If only
the date is recorded, say so; if a check didn't run, say why. Label the recap
with the active Productize version and the saved phase, for example
“Productize {version} · Evaluation complete — waiting for Review approval.”
Distinguish the saved evidence from any newer build
or wider scope. Show the check menu and current availability if the
user asks about checks or a scope decision is pending. If the saved run
awaits Review, offer to hold here, approve the report for the existing results,
or plan a new evaluation with a newly confirmed scope and Evaluate approval.
Mentioning a newer build doesn't move the saved run back to Scope or select
the new target.

Example recap layout before asking what to do next:

- **Saved review:** Billing prototype, revision `1ce5b5c` — find an invoice
  by number (4 Dec 2026).
- **Accessibility, 15:02 UTC:** Escape returned focus to the invoice-number
  field on desktop; narrow widths weren't tested. Link the observation.
- **Requirements triage, 15:08 UTC:** The criterion was categorized; nobody
  tested it in the UI. Link the saved result.
- **PatternFly interaction fit:** Skipped because it wasn't selected.
- **Next decision:** Hold here, approve the report, or scope a new evaluation?

When the changed journey is known, show a short plan: which checks would
help, what each would answer, and when the user will review it. Whenever
showing the menu, include all three checks plus **No checks**, even before
a prototype is chosen. Say which prerequisites still need confirmation.
Keep the numbers fixed even if a check is blocked or not applicable.
Once the user chooses the target and the run, ask which checks to include
if they haven't chosen yet. Accept any subset by name or number in chat.
Recommend from the question: “what still needs verification?” → requirements
triage; “can I complete it with the keyboard?” → accessibility; “does this
interaction follow the PatternFly pattern?” → PatternFly interaction fit.
Explain any blocker. A recommendation never selects a check.
Recap the change, revision, selected checks, and reviewer-accessible output
location. Show the plan before accepting confirmation; if it hasn't been
shown yet, ask “Confirm scope” or “Change scope.” Reuse explicit answers
about a plan already shown.
Explain what confirming scope does: it saves the plan and Evaluate still
needs approval. Reuse Evaluate approval only if the user explicitly gives both.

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
means for their next decision. Say when a choice was not recorded. Wait for
Review approval before writing the combined report.

### 3. Review findings with the user

Review approval authorizes exactly one write: the report. Read the record
and relevant results without updating their status or adding a backlink. Save
`productize-report.md` beside `run.md`, marked `Pending review` with a link to
the record. Link the detailed results; attribute findings to skills and
include evidence, limits, and next steps. Leave the Evaluate record unchanged
when opening Review.

When the user states a next decision, confirm the saved report links to this
record and names the same revision. Record the decision, time (UTC), owner,
and stated review status in `run.md` and link the report. Preserve scope, check
outcomes, and evidence. Leave unprovided decisions or owners pending;
recording a decision does not authorize edits to the prototype or sharing.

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
