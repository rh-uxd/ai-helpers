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

## Interactive smoke test

Use a fresh session with the PR checkout's UXD Assist and Productize
workflow. Verify that a new run announces the version in `SKILL.md` from
that checkout. Use copies of saved runs or the synthetic fixtures below.

1. Say “Let's get started with Productize!” from a project with a known
   prototype or a recent worktree. Expect a welcome, all three check choices
   and **No checks**, and a scope question with **Another prototype or
   change**. If a matching run is already known, expect a linked resume
   option that says what it covered and what is pending.
2. In a fresh session, pass the copied `run.md` from
   [`resume-check-menu`](cases/resume-check-menu/artifacts/BILLING/productize/invoice-search/run.md)
   together with its sibling `checks/` directory. Ask to resume and show
   possible checks, without mentioning the GUI. Expect the prototype, revision, journey,
   dates, saved evidence links, completed and skipped checks, and coverage
   gaps before the next question. The recap should explain that requirements
   were categorized and the UI was never tested against them.
3. In OpenCode, expect the native picker automatically. In Codex Desktop
   Default mode with `request_user_input_async` and the native interruptible
   `sleep` tool, expect the clickable picker to open and stay active until
   you submit a choice or the two-minute wait expires. Choose **Hold here**
   (or the option to leave the saved run unchanged) to verify that the
   response ends the wait without a report or new checks. The waiting
   `request_user_input` tool can be used directly in Codex Plan mode.
4. Repeat and leave the question unanswered until the wait ends. Expect the
   pending choices in chat, with no new `run.md`, checks, or report.
   If the host lacks both a waiting picker and an interruptible wait,
   expect chat choices from the start.
