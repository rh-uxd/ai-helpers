# Checklist checks

Run from the repository root:

```bash
python3 plugins/uxd-a11y/tests/catalog/test_checklist_privacy.py
make validate
```

The tests check the schema, stable item identity, duplicate behavior, and known contact/link/identifier patterns. They are regression guards, not proof that every sentence has publication approval. New entries still need a human content review.
