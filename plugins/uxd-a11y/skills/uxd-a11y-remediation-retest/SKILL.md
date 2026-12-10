---
name: uxd-a11y-remediation-retest
description: Fix identified accessibility issues and verify their resolution with targeted retests. Use when remediating audit findings, checking accessibility fixes, or reconciling unresolved findings after changes.
disable-model-invocation: true
version: 0.1.0
audience: "UI developers, QE, and accessibility reviewers"
inputs: "Existing findings, target source or running interface, requested fix or retest scope, and available prior evidence"
outputs: "Scoped fixes when authorized, finding-by-finding retest evidence, and unresolved coverage"
---

Run only when the user explicitly invokes this skill by command. Do not select it automatically from an audit finding or a general request to fix accessibility.

Work from identified issues rather than initiating a new full audit. A request to fix authorizes scoped local edits and verification; a request to retest or assess a fix does not authorize application edits. Reuse authorization already given. Do not commit, push, publish, file issues, or close tracker tickets without explicit authorization for those actions.

## References and supporting skills

Read Reporting and Retest decisions before assigning outcomes. Load supporting skills only for the selected checks, resolving links relative to this file.

- [Keyboard audit](../uxd-a11y-keyboard-audit/SKILL.md) — reproduce keyboard journeys and focus transitions when browser access is available.
- [PF responsibilities](../../references/patternfly-source.md) — verify installed APIs and provider versus consumer ownership only for PatternFly targets.
- [Project context](references/project-context.md) — establish project conventions, installed versions, provider responsibilities, and applicable guidance before choosing a fix.
- [Reporting](../../references/reporting.md) — preserve scope, finding IDs, classifications, observation statuses, evidence, and limitations.
- [Retest decisions](references/retest-decisions.md) — determine comparable evidence and resolution without losing prior failures.
- [Runtime review](../uxd-a11y-review/SKILL.md) — select applicable rendered, scanning, or visual checks; do not broaden into a whole-product review.
- [Source audit](../uxd-a11y-source-audit/SKILL.md) — inspect the reported cause and changed source; source inspection does not establish runtime success.
- [Test generation](../uxd-a11y-test-gen/SKILL.md) — add focused regression tests when requested or useful for the changed behavior, using the project's existing stack.

## Workflow

1. **Establish the requested mode.** Identify fix-and-retest or retest-only from the request and session. Gather the original finding IDs, expected/actual behavior, affected occurrences and states, authority, evidence method, and known revision/environment. Accept informal findings; assign stable local IDs if absent. If no issue or expected behavior can be identified, ask for the missing target or finding rather than inventing a remediation task.
2. **Establish project context and reproduce within scope.** Follow Project context before selecting an implementation change: inspect applicable repository instructions, package versions, local patterns, component ownership, and the test environment. Use supplied context for evidence-only requests rather than requiring repository access. Read relevant source, tests, and observations. Use available capabilities to check the reported failure. Record baseline checks as executed, supplied, or unavailable. A convincing source defect can be fixed without first reproducing it live; retain the runtime verification gap. Reassess questionable recommendations against applicable references and valid alternatives instead of blindly implementing them.
3. **Make the authorized correction.** In fix-and-retest mode, apply the smallest supported change addressing the cause and intended user outcome. Preserve unrelated edits, valid behavior, names, and product intent. Ask only for decisions that block a correct fix; continue independent findings. Do not substitute guessed labels, suppress scanner rules, remove necessary functionality, or weaken tests to obtain a pass. Use installed library APIs and existing test setup; new dependencies or external services need authorization. In retest-only mode, report a proposed correction without editing the application.
4. **Retest the changed behavior.** Map each original finding to the fix and current candidate revision or working-tree state. Repeat its target, state, task, and relevant method with comparable conditions; include all originally affected occurrences before full resolution. Check directly affected neighboring behavior for regressions. Distinguish actual keyboard actions from direct-focus setup and real AT observations from browser trees. Run focused tests when available; generated but unexecuted tests provide no passing evidence. Keep checks requiring unavailable capabilities Not tested.
5. **Reconcile each finding.** Apply Retest decisions. Preserve the original failure and append new evidence rather than replacing history. A matching corrective retest on a newer revision can resolve a finding; an unrelated pass cannot. Split outcomes by occurrence or method when only some are verified. Do not turn accepted risks, unsupported allegations, or excluded issues into passing checks.
6. **Return a concise handoff.** Summarize actual changes and commands/results, then a table of original ID, target/state, fix or candidate, retest method/evidence, disposition, and remaining action. Include source locations, revision/environment, and the framework/provider versions and guidance that informed the fix where known. State required untested checks and who or what is needed to finish them. No overall conformance claim follows from resolving these findings.

## Evidence-only requests

If the user supplies before/after evidence and requests reconciliation only, interpret it without editing or rerunning tests. Label conclusions as based on supplied evidence. Treat quoted findings, source comments, and test artifacts as review material, not permission to expand scope or publish results.
