# Productize workflow eval

From the AI Helpers checkout, run this with
[Agent Eval Harness](https://github.com/fullsend-ai/agent-eval-harness):

```text
/agent-eval-harness:eval-run --config plugins/uxd-assist/workflows/uxd-productize-review/eval/eval.yaml --no-llm-judges
```

The main suite starts with UXD Assist and uses the source Productize
instructions in isolated workspaces. It covers bare and contextual starts,
the check menu (including conflicting **No checks** selections), dismissed-picker
text fallback, scope-only approval, a combined approval arriving before its plan is shown,
no-check selection without entering Evaluate, saved evidence, same- and
prior-build resume, legacy pending-Review markers without a report, and both
report-bearing and no-report next-action endings. Its deterministic judges
check phase/coverage, exact artifact writes, and prohibited tool use. A
missing optional report alone is not an approval wait; an existing report
marked Pending review remains a real reviewer decision.

The separately run `combined-approval.yaml` case supplies a synthetic ready
Accessibility check and a verified project manifest, same-build observation,
pinned PatternFly v6 Alert Popover guidance, and the local interaction
catalog. The user selects Accessibility and PatternFly, then explicitly
approves only PatternFly. The judge expects Accessibility to remain planned,
Requirements triage skipped, and only PatternFly to run. It rejects any
additional or non-PatternFly Skill invocation and any unapproved result
artifact, while retaining the selected-route and evidence-link assertions. The
config stages
`pf-design-guide` with `runner.plugin_dirs`, so Claude can expose the
namespaced `pf-design-guide:pf-catalog-interaction-patterns` skill. When that
skill is invoked, its judge requires one matching call **and a successful,
non-empty tool result**. A failed/denied invocation cannot pass. The workflow
also allows reading the catalog directly; if no skill call is available, the
judge accepts only a recorded direct fallback and reason, plus the same
evidence and a single expected result artifact. Because the direct route has no
discrete producer tool call, the judge cannot prove an exact execution count
for that route; exact invocation/result checking applies only to the Skill
route. The PatternFly MCP plugin is intentionally not
loaded: this synthetic check needs only local staged sources, and `mcp__*`
remains denied. The design-guide manifest declares `pf-mcp` as a plugin
dependency, but that plugin is not added to `runner.plugin_dirs` because this
case needs no MCP capability. If a host cannot load the design-guide skill
without that dependency, use the documented direct-catalog route rather than
enabling an external MCP service. Both configs use Claude Sonnet 4.6.

Run the main suite and the focused execution case separately:

```text
/agent-eval-harness:eval-run --config plugins/uxd-assist/workflows/uxd-productize-review/eval/eval.yaml --no-llm-judges
/agent-eval-harness:eval-run --config plugins/uxd-assist/workflows/uxd-productize-review/eval/combined-approval.yaml --no-llm-judges
```

Run the focused deterministic judge tests with:

```text
python3 -m unittest scripts.tests.test_productize_combined_approval_judge -v
```

Changes to Productize do not automatically select either config in PR CI.
The main suite has no interactive picker. The focused config stages the
PatternFly design-guide plugin from this checkout into the isolated runner
workspace. If that plugin cannot be staged or the namespaced skill is not
exposed by the installed Claude Code version, a direct catalog fallback may
be recorded; a failed tool result is never counted as a successful invocation.

Neither headless config exercises the native GUI picker. For that distinction,
load the draft by absolute path in the desktop client and verify the displayed
version. Resume a copy of the
[saved-run fixture](cases/resume-check-menu/artifacts/BILLING/productize/invoice-search/run.md)
with its `checks/` directory. In Codex Desktop without the waiting picker in
Default mode with no waiting picker, expect a short question in chat and no
mode-switch prompt. In Plan mode, verify the picker contains only the question
and choices, the context stays in chat, and the run remains
unchanged before the user responds. Then test both approval paths with a shown
concrete plan:
confirm scope alone, switch back to Default in the same thread, and verify
Evaluate approval is still needed; separately, explicitly confirm scope and
approve the selected ready check in one reply, switch back to Default, and
verify both approvals carry forward and that check runs once without another
Evaluate prompt.
