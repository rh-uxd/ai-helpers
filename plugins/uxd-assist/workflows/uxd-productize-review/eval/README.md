# Productize workflow eval

From the AI Helpers checkout, run this with
[Agent Eval Harness](https://github.com/fullsend-ai/agent-eval-harness):

```text
/agent-eval-harness:eval-run --config plugins/uxd-assist/workflows/uxd-productize-review/eval/eval.yaml --no-llm-judges
```

The cases start with UXD Assist and use the source Productize instructions in isolated
workspaces. They cover the editable menu and traceability record, scoped
accessibility and PatternFly results, resuming from artifacts, declining a
walkthrough request, and recording the reviewer's next decision after Review.
Question-flow cases cover a fresh start, a matching saved run, an unanswered
scope picker, and a plain-language recap with the current check menu.
Both deterministic judges must pass every case on Claude Sonnet 4.6.
No live prototype or Chai-bot session is used.

Use the explicit config above to test this workflow. Changes to Productize
do not automatically select this suite in PR CI.

The suite is text-only. To test the native picker, load the draft by absolute
path in the desktop client and verify the displayed version. Resume a copy
of the [saved-run fixture](cases/resume-check-menu/artifacts/BILLING/productize/invoice-search/run.md)
with its `checks/` directory. Confirm the choices open automatically, **Hold
here** leaves the run unchanged, and an unanswered wait falls back to chat.
