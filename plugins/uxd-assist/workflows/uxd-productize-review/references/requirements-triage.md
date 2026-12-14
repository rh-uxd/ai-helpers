# Prepared requirements triage

**Question:** How could each agreed criterion be tested? Classification organizes
that work for later; it does not test the prototype.

1. **Show the source and confirm the wording.** For selected triage, read the
   authorized Jira issue or supplied written source before asking for approval.
   A Jira link or key is only a locator. Preserve the retrieved issue payload
   unchanged as `source.snapshot_path`; use the issue key and revision/updated
   time as the packet source ID and revision. In chat, identify the issue and
   revision, quote the returned field(s) used, and show each proposed criterion
   verbatim with its stable `source_id` (for example `DEMO-7#AC-1`, tied to the
   field and item in the snapshot). If no acceptance-criteria section was
   returned, say so and quote the relevant text that was returned. Distinguish
   **“Jira unavailable”** (no issue read) from **“Jira read, but no usable
   acceptance criterion.”** Do not infer a criterion from a title or a key.

   Include the exact wording and source mapping, changed action, and prototype
   URL/revision in the scope or Evaluate decision already being requested.
   Reuse an exact mapping the user already confirmed. If the source is sparse
   or unavailable, offer to approve specific written criteria, paste better
   source, or skip triage. Show conversation wording as a proposed addition
   until the user confirms it. Selection, a general go-ahead without a shown
   mapping, or a ticket link does not confirm criterion wording. Scope
   confirmation alone does not authorize Evaluate.

   Keep `source.kind: jira` when using the Jira snapshot, even if it is sparse
   and the only approved wording came from conversation. Give each approved
   non-Jira addition its own stable `source_id` (e.g. `user-confirmed#AC-1`),
   link or identify the approval in `run.md`, and label it **user-confirmed
   addition**. Never insert it into the Jira snapshot or give it a Jira field
   ID. Keep the criterion-to-source mapping in Productize; the Quick runner's
   packet-wide `jira` row label does not identify the origin of individual
   criteria. If Jira is unavailable, ask for the Jira payload or use separately
   approved standalone written requirements when Jira is not the packet source.
   Never invent a Jira snapshot. Use a ticket-style `extract.key` even for
   standalone written requirements (e.g. `RETURNS-DEMO`).
2. **Pass the selection, not a new intake request.** Use the evaluator's reviewed
   plan with one question and one allowed/selected step. After Evaluate approval,
   use `run-split-evaluation.js` with `--route quick --checks classify --no-fix`,
   the reviewed `--input` and `--plan`, and a fresh `--output` under the agreed
   external workspace's `artifacts/<KEY>/prototype-evaluations/<run-name>/`.
   Omit `--report`. No source or visual inspection, provider, browser or walkthrough
   is needed. With no approved criterion, do not invoke classification. Record
   triage as blocked with the missing prerequisite, or skipped if the user
   skips it. Keep other eligible checks available and preserve their outcomes.
   Missing revision or evaluator access blocks triage; a missing live preview
   does not.
3. **Check before citing.** From the resolved evaluator skill, run
   `node scripts/artifacts/validate-canonical-artifacts.js <run-directory> --json`.
   Match the runner's run ID and artifact digest, reviewed packet/source hashes,
   prototype revision, and selected checks to this request. Use
   `checks/context.json` to join the stable source and criterion IDs to
   `checks/classify.json` and the canonical AC result. Check that each scoped
   criterion has a row and its verdict remains `NOT_RUN`. A valid hash
   identifies the saved bytes; it does not establish that the mapping is
   correct or that the UI works.
4. **Read back what ran.** In chat and `run.md`, repeat each classified
   criterion verbatim with its stable source ID and actual origin (Jira field
   quote or user-confirmed addition). Link the validated `checks/classify.json`
   beside the criterion and name the next concrete observation that would test
   it. Say **“Triage complete — UI not tested”** only after validation; keep all
   UI verdicts `NOT_RUN`. In `run.md`, also link the source snapshot and
   `pe-state.json` using reviewer-openable relative links, record the native run
   ID and digest, and use the `classify` phase's `started_at` and `ended_at` for
   timing. Reopen the links and confirm reviewer access before completion. On
   resume, validate the same run. A missing, stale, inaccessible or invalid
   receipt blocks completion; say what is missing and ask before rerunning.
   Do not substitute chat or rewrite saved evidence. Review approval creates
   only the Productize report; link to the same evidence.

**Synthetic citation as it would appear in `run.md`** (example siblings:
`artifacts/DEMO/productize/change-1/` and `artifacts/DEMO/prototype-evaluations/quick-1/`):

```markdown
- Triage complete — UI not tested.
  AC-1 — “Saving a filter adds it to the saved list.”
  [Jira description › Acceptance criteria, DEMO-7#AC-1](../../prototype-evaluations/quick-1/inputs/source.snapshot) ·
  [Validated classify receipt](../../prototype-evaluations/quick-1/checks/classify.json).
  NOT_RUN. Next observation: save a filter and look for it in the saved list.
```

For other selected checks, cite the evidence that supports the claim: a keyboard
observation on a revision-matched preview for accessibility, or the approved
observation/source **and** versioned catalog entry for PatternFly fit. A link to
a requirement, by itself, supports what was requested, not what happened.
