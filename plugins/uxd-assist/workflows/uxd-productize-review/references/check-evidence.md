# What each Productize check needs and returns

Use these details for the proposed change. Start with one short bullet per
check: what it answers, what it needs, and what comes back. Expand only for
selected checks when a decision needs it, such as quoting Jira or resolving
a blocker. In the scope recap, don't repeat the full menu. Identify what is
already available and the smallest input that would unblock a selected check.
A link alone does not establish access or a matching build.

## Accessibility — can users operate this changed interaction?

- **Needs:** One task and the relevant states, a preview the session can open,
  and evidence it matches the target revision. Ask for a test state or data
  only if needed to reach it. If runtime is blocked, offer an explicitly
  rescoped source audit with matching readable files for the same interaction.
- **Returns:** [Method-specific findings and coverage](accessibility-coverage.md)
  for that task. Name the states and methods exercised and what was missed.
  A source result identifies code-level concerns and runtime questions; it
  cannot establish actual focus, contrast, or announcements.
- **Cite:** The specific rule or guidance and the supporting evidence side
  by side. For example, link the keyboard observation of focus after closing
  the dialog and the applicable dialog guidance. For source findings, link the
  relevant file and lines. Preserve the producer's scope and qualifications.

## Requirements triage — what would we need to observe later?

- **Needs:** A retrievable Jira issue or reviewed written requirements, the
  exact approved criterion-to-source mapping, and the target revision. A live
  preview is unnecessary. Follow the [prepared handoff](requirements-triage.md)
  to show the source and confirm the wording in the existing decision.
- **Returns:** A validated classification and the next observation for each
  criterion. The UI remains untested.
- **Cite:** The exact wording and stable source ID beside each result. Link the
  snapshot or identify the user's confirmation as applicable, and link the
  validated classify receipt. A Jira quote describes the expectation; it
  cannot establish what happened.

## PatternFly interaction fit — does this interaction fit the applicable pattern?

- **Needs:** Confirmed PatternFly version, changed interaction/state and
  component variant, and either readable source at the target revision or an
  approved observation of that build. Open the relevant catalog entry and
  applicable version- and variant-specific guidance. When using the
  [local evidence handoff](run-guide.md#local-evidence-handoff), give
  `--observed` a revision only when the evidence identifies a running build.
  For source alone, record the verified source revision separately; a matching
  source revision does not make the preview a matching build.
- **Returns:** A scoped fit, mismatch, or unverified outcome for that interaction
  with the reason and evidence limits. Source-only review cannot establish
  runtime behavior.
- **Cite:** The versioned guidance for the actual variant and the component
  lines or observed state that support the comparison. A catalog entry explains
  available patterns; it cannot show which one the prototype uses.

## Carry evidence through the phases

- **Scope:** List the selected checks, what evidence each would use, and any
  blockers in the scope recap. Ask the user to confirm the plan with blocked
  checks conditional or left out. If missing input affects only one check,
  include its recovery options in this same decision. Confirm the plan before
  writing `run.md`.
- **Evaluate:** Ask for approval for the selected, ready checks if still
  pending. Summarize what actually ran, link `run.md`, and state any coverage
  limits or blockers. Preserve the outcomes of other checks.
- **Review:** Offer the combined report after results are available. The run
  is still in Evaluate while Review approval is pending. Say “No report yet”
  and ask whether to create the combined report. Answer evidence questions
  from the existing record without a report or rerun. After Review approval,
  carry forward the same evidence links and limits; record the user's next
  action and owner when provided.

Place citations next to the claims they support in the detailed result and
carry them into chat and `run.md` where those claims are summarized. Distinguish
the expectation, the evidence, and the producer output. Open cited links and
verify the source revision or build; if you cannot verify a citation, name the
gap and leave that claim unverified. Use links reviewers can reopen, relative
to the saved document when local. A producer name or version is attribution;
it does not replace the source or evidence.
