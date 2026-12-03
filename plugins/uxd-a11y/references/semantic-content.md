# Semantic content

Use alongside [names and semantics](names-and-semantics.md); that reference owns naming mechanisms, structure, decoration, and repeated-control rules. This reference adds editorial decisions, not another implementation audit.

## CONTENT-01 — Names describe the intended action

Apply NAME-02 to the actual control and supplied context. Check whether wording identifies the intended action or input; distinguish a missing name, a misleading name, and an optional wording improvement. A supplemental description does not replace a name. For visible text labels, check label-in-name against the computed name when supplied or inspectable; proposed copy alone cannot establish the computed result. Prefer revisions that preserve visible wording and task meaning rather than adding a conflicting hidden label.

[WCAG 2.4.6](https://www.w3.org/WAI/WCAG22/Understanding/headings-and-labels.html) addresses descriptive labels; [2.5.3](https://www.w3.org/WAI/WCAG22/Understanding/label-in-name.html) addresses inclusion of visible text in the accessible name. Use [4.1.2](https://www.w3.org/WAI/WCAG22/Understanding/name-role-value.html) for established programmatic naming failures, not merely awkward prose.

## CONTENT-02 — Headings convey topic and relationships

Review whether headings describe their sections and whether the intended hierarchy reflects the content. Reuse SEM-01 for implementation structure. Distinguish an unclear heading under [2.4.6](https://www.w3.org/WAI/WCAG22/Understanding/headings-and-labels.html) from a demonstrated lost structural relationship under [1.3.1](https://www.w3.org/WAI/WCAG22/Understanding/info-and-relationships.html). A level skip or multiple top-level headings alone is not sufficient evidence of a failure. A short heading can be descriptive; 2.4.6 does not require every section to have one. Typography or Markdown intent does not prove the semantics of the eventual published interface.

## CONTENT-03 — Links have understandable purposes

Under [2.4.4](https://www.w3.org/WAI/WCAG22/Understanding/link-purpose-in-context.html), assess link text together with programmatically determined context, such as its enclosing sentence, paragraph, or list item. Visual proximity alone does not establish that context. Do not reject every “Read more” link or require links to make sense in isolation: [2.4.9](https://www.w3.org/WAI/WCAG22/Understanding/link-purpose-link-only.html) is AAA. A more descriptive standalone label can still be an editorial recommendation. Retain the criterion's exception for purpose ambiguous to users generally.

Use the supplied destination/purpose; do not infer it from a filename or inspect an unavailable destination by assertion. Repeated labels are acceptable when their purposes and context support them. Recommend distinct wording when different destinations remain ambiguous, explaining the actual context defect.

## CONTENT-04 — Alternatives communicate purpose and information

Apply SEM-02 and [WCAG 1.1.1](https://www.w3.org/WAI/WCAG22/Understanding/non-text-content.html) with the [WAI image decision tree](https://www.w3.org/WAI/tutorials/images/decision-tree/). Establish the image's role before proposing an alternative:

- Informative: convey the relevant meaning in this context, without inventing visual details.
- Functional: communicate the action or destination; inspect the enclosing control's complete name before judging the image alone.
- Decorative or redundant with adjacent equivalent text: an empty alternative can be appropriate; missing alt and intentionally empty alt are not interchangeable.
- Complex: provide a concise identification plus an available equivalent explanation or data where needed. Do not flatten an entire chart into one enormous alt string or fabricate values. Confirm that the longer alternative conveys relevant information and relationships and is available to users.

An unseen image with an unknown purpose remains unassessed; ask for the image or an authoritative description. A supplied description can support draft wording, but attribute it. Avoid universal character limits, mandatory “image of” prefixes, or claims that every image needs a nonempty alternative. For CAPTCHA, sensory experiences, and other special cases, consult 1.1.1's applicable exceptions before classifying.

## CONTENT-05 — Editorial advice stays distinct

Use clear, task-appropriate language and retain domain terms needed by the audience. Suggestions about tone, brevity, jargon, or readability are recommendations unless evidence establishes an applicable requirement. [Reading level, 3.1.5](https://www.w3.org/WAI/WCAG22/Understanding/reading-level.html) is AAA, not part of the default A/AA profile. Do not claim an automatic reading score proves accessibility. Form instructions/errors use [forms and updates](forms-and-updates.md); a content review cannot establish that dynamic messages are actually announced.
