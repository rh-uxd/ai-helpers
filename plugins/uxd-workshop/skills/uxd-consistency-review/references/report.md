# Review format

## Designer view

Put the next action first. Use plain language, short headings and links to
the source. Show up to three priorities first, then remaining issues grouped
by screen. Count individual rule/target decisions before grouping. Omit empty
sections. If evidence is incomplete, say so in the first line.

Example with fictional guidance:

> **Edit project · 1 change · 1 aligned · 1 needs review**
>
> **Change first — Make Save the clear primary action.**
> Cancel competes with Save because both are primary. Use a secondary Cancel.
> **Where:** Edit dialog → footer, `Edit.tsx:18`, `variant="primary"`.
> **Why:** Acorn v2.pdf, PDF p. 7, Dialogs: “Use a secondary button for Cancel.”
>
> **Aligned** — Save is primary (`Edit.tsx:17`, Dialogs p. 7).
>
> **Needs review** — A screenshot can't show focus return. Close the dialog
> with the keyboard and check focus returns to Edit (Dialogs p. 8).
>
> **Scope** — Edit dialog only; source and desktop screenshot. Mobile not reviewed.

If nothing contradicts a rule, say what evidence supports alignment. If
nothing could be checked, say **Not evaluated** and request the missing input.

## Agent view

When JSON is requested, return just one JSON object, without Markdown or extra keys.
Use these fields, keeping evidence and guidance separate:

```json
{
  "scope": "Edit dialog, supplied Edit.tsx",
  "guidance": "Acorn v2.pdf, PDF p. 7, Dialogs",
  "results": [{
    "status": "mismatch",
    "rule": "Acorn v2.pdf p. 7 § Dialogs: “Use a secondary button for Cancel.”",
    "evidence": "Edit.tsx:18 Cancel has variant=\"primary\"",
    "impact": "Cancel competes with Save.",
    "suggestion": "Use the secondary variant for Cancel."
  }],
  "gaps": ["Mobile layout not reviewed."]
}
```

`scope` and `guidance` are strings. Identify target revision or state and
each source used. Use all five result fields. Status is `mismatch`, `aligned`,
`needs_review` or `not_applicable`. Other result values are strings or null
if unavailable. For every mismatch require a short exact rule quote with
locator, observed evidence with locator, impact and actionable suggestion.
Explain impact on the user rather than restating the rule. For alignment
cite positive evidence. For uncertainty name the next check.
For exclusions explain the condition. `gaps` is an array of strings. If
blocked, use `results: []` and nonempty `gaps` describing what to supply.
Zero results never means compliant. Do not add automatic fixes or pass flags.
