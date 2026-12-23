# Productize workflow eval

From the AI Helpers checkout, run this with
[Agent Eval Harness](https://github.com/fullsend-ai/agent-eval-harness):

```text
/agent-eval-harness:eval-run --config plugins/uxd-assist/workflows/uxd-productize-review/eval/eval.yaml --no-llm-judges
```

The cases start with UXD Assist and use the source Productize instructions in
isolated workspaces. They cover the editable menu, the required scope gate,
Evaluate approval, traceability, scoped accessibility and PatternFly results,
resuming from artifacts, declining a walkthrough request, recording the
reviewer's next decision, and the Productize feedback/form and RFE handoffs.
`accessibility-coverage` requires a linked report with coverage gaps and
next steps after Evaluate, without a separate report request. `accessibility-only`
opts out and requires only the record and check result.
Both deterministic judges must pass every case on Claude Sonnet 4.6.
No live prototype or Chai-bot session is used.

Use the explicit config above to test this workflow. Changes to Productize
do not automatically select this suite in PR CI.
