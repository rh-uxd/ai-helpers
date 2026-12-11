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
When reopening a run, read `run.md` and its linked evidence instead of
rerunning. Review has started only if the saved report links back to this
record and names the same revision. If Evaluate is complete and the report
is absent, say “No report yet — waiting for Review approval.” If a report
exists but can't be verified, explain the gap before offering to write
anything. Supplying an old result alone is not a resume request.
A prior-build result is context, not coverage of the current build.
Confirm changes to scope before acting; a saved record grants no permission.

## Ask questions the user can answer

Show the plan or recap in chat and ask one decision at a time. Use the
host's direct waiting picker by default. In Codex Desktop without one,
offer [Plan mode or chat](references/run-guide.md#planning-mode-handoff)
once before scope or resume. Honor requests to use chat or stop.
For check selection, use multi-select if available; otherwise allow any
combination by name or number via free text. If a picker fails or closes
unanswered, repeat the choices in chat. Only an explicit answer advances
the run; put the non-approval option first when a picker preselects it.
In chat, replace `prototype-verifiable` and `NOT_RUN` with “could be tested
in the prototype, but we didn't test it.” Never echo the raw labels in
chat; preserve them in the evidence.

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

If the target is unclear, offer known project workspaces, worktrees, or
MRs, plus **Another prototype or change**. The tooling checkout alone
isn't a prototype. If a matching run is known, link it and say what it
covered and what's pending. Ask whether to resume or start fresh before
asking for checks. Skip that question on an explicit resume.

On resume, recap the active workflow version, saved phase, prototype,
revision, journey, and run date. For each check, link the evidence and
give its outcome and coverage limits. Put the recorded UTC time in each
check's label (for triage, open `pe-state.json` and use `classify` timing).
If only the date is known, show it and say the time wasn't recorded.
Keep newer builds and proposed checks separate from saved results.
If Review approval is pending, offer to hold here, approve the report,
or plan a separately scoped evaluation.

Show the three checks in menu order plus **No checks** before asking for
a choice, even if the prototype hasn't been chosen. Note prerequisites
and recommend checks for the changed journey once it is known.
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

In a planning-only mode, keep confirmed scope in chat. Ask the user to
return to a mode that can write and run checks; reuse the confirmed plan
in the same thread, then ask separately for Evaluate approval. Switching
modes grants no approval.

Once scope is confirmed and the current mode allows writes, start `run.md` from the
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
