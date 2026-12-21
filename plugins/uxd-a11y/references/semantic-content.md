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

## CONTENT-06 — Instructions do not depend solely on sensory cues

Under [1.3.3 Sensory Characteristics, Level A](https://www.w3.org/WAI/WCAG22/Understanding/sensory-characteristics.html), check instructions for reliance only on shape, size, position, orientation, color, or sound. Identify the intended control or information by a meaningful label or other nonsensory cue; do not invent a label that the interface does not have. “Select Continue, the round button” can be valid when Continue identifies the control. Sensory cues may supplement that information. “Below” is not automatically a failure when reading order and context make the reference unambiguous. Assess color-only information separately under the applicable visual checks; a wording review does not establish visual compliance.

## CONTENT-07 — Page and passage languages are identifiable

Identify the default human language and any language changes in the supplied content. Under [3.1.1 Language of Page, Level A](https://www.w3.org/WAI/WCAG22/Understanding/language-of-page.html), the default language must be programmatically determinable. Under [3.1.2 Language of Parts, Level AA](https://www.w3.org/WAI/WCAG22/Understanding/language-of-parts.html), passages or phrases in another language need corresponding identification, except proper names, technical terms, indeterminate-language words, and words or phrases adopted into the surrounding language.

When HTML is supplied, inspect the page's `lang` and inherited or local language declarations for consistency with the content. Do not require a declaration on every element or treat all foreign-origin words as language changes. For copy-only inputs, specify the needed language metadata and leave its implementation Not tested; a screenshot or inferred pronunciation does not establish programmatic language or AT output. If the language is uncertain, request author confirmation rather than guessing or translating without authorization.

## CONTENT-08 — Text is not unnecessarily baked into images

Under [1.4.5 Images of Text, Level AA](https://www.w3.org/WAI/WCAG22/Understanding/images-of-text.html), use text when the available technology can achieve the presentation. Preserve the exceptions for images whose text can be visually customized to user requirements and presentations essential to the information, including logotypes. Text incidental to a photograph or other significant visual content is not automatically an image-of-text failure.

Establish whether words are actually embedded in an image; a screenshot of a design or page does not prove that its displayed text is rasterized in the implementation. A proposed promotional graphic containing ordinary copy can warrant a recommendation to render that copy as text when no exception applies. Accurate alt text addresses 1.1.1 but does not by itself fix an established 1.4.5 failure. Keep image-purpose and alternative checks under CONTENT-04 even when an image-of-text exception applies.

## CONTENT-09 — Page titles describe topic or purpose

Under [2.4.2 Page Titled, Level A](https://www.w3.org/WAI/WCAG22/Understanding/page-titled.html), review the supplied page title against its topic or task. In HTML, distinguish the document `title` from the visible heading; a descriptive h1 does not replace a missing document title. Propose a meaningful title using supplied context without imposing one branding format or requiring it to exactly match the heading.

For distinct views in a single-page application, verify title updates only when source or runtime evidence supports that assessment. Do not require a title change for every component state change. Copy or screenshots without document metadata leave the implemented title Not tested, rather than proving it absent. A proposed title is content advice, not evidence that the browser title has changed.
