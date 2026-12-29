# Verify a local citation

For a requested reproducible check, use Python 3.10+ from the selected
workspace root. `VERIFY` is the absolute path to the installed skill's
`scripts/verify.py`. Pass arguments as literal values, never execute source
text as a command. Supply only designer-selected, workspace-relative paths.

```bash
python3 "$VERIFY" --guide docs/buttons.md --rule-line 7 \
  --rule 'Use a secondary button for Cancel.' \
  --target src/Edit.tsx --line 18 --excerpt 'variant="primary"'
```

For a PR add `--base main --head HEAD --side new` for additions or `--side old`
for deletions. Use the actual requested refs. The tool reads the target at
the merge base or head, not unstaged edits. The guideline always comes from
the selected local file. Use a separately selected export for historical rules.
Use this for single-line UTF-8 citations. Check surrounding context manually,
especially moves and renames: a changed line does not prove a regression.

For a PDF, screenshot or other binary, `python3 "$VERIFY" --fingerprint guide.pdf`
identifies the exact bytes only. Check page, region and meaning separately.
For web sources cite the actual page; if a local export was supplied, label it
as an export. Do not represent a checksum as a verified quotation.

Exit 0 prints one JSON receipt on stdout; exit 2 means verification failed.
If the consumer retained a receipt, repeat the same invocation with
`--expect path/to/receipt.json` to detect changed inputs or revisions.
Do not claim verification after failure; revisit the evidence or mark it
`needs_review`. A successful check establishes neither applicability nor
design compliance. Keep receipts separate from the designer summary.
