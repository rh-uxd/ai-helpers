# Checklist checks

Run from the repository root:

```bash
python3 plugins/uxd-a11y/tests/catalog/test_checklist_privacy.py
make validate
```

The tests check the schema, catalog totals (146 checks and 275 workflow associations), nonempty check wording, stable item identity, duplicate behavior, and known contact/link/identifier patterns. Update the expected totals when intentionally adding or removing checks. The tests run against the packaged catalog without external source files.

They are regression guards, not proof that every sentence has publication approval. New entries still need a human content review.
