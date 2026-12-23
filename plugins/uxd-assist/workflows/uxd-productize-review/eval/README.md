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

### Question controls

The text-only cases cover dismissal, cancellation, a delivery receipt, and
typed multi-selection.
They cannot verify a native control. In an interactive session, without
changing settings:

1. Request check selection. Verify a waiting multi-select or a numbered
   chat menu accepts two checks together. A single-choice picker is not enough.
2. With the plan visible, confirm that **Confirm scope** and **Change scope**
   appear in a waiting picker when supported, otherwise in chat.
3. Dismiss the picker without answering. The question and choices should
   remain answerable in chat, with no write or check. Reply **Change scope**
   and verify that only the requested scope change is discussed.
4. Explicitly cancel the review after closing a picker. Verify the workflow
   stops without posting another menu or writing a record.
