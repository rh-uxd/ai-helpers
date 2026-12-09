# Using the checklist

The [checklist](checklist.json) contains the available checks. This guide controls selection, attribution, and handoffs; it is not another checklist. Do not generate requirements from other plugin references and add them to this inventory on demand.

## Using the list

No claim of current company policy or publication approval. Workflow categories group related checks.

- Select checks by task, workflow, and entry status. Use unmarked entries for ordinary work; use archived, WIP, or reference-only entries only when explicitly requested. An item can belong to several workflows with different statuses.
- Exact-text duplicates share a stable CHK item ID. Similar or conflicting wording stays distinct. Keep IDs stable and allocate new IDs for new entries. SRC IDs identify workflow associations.
- Resolve each occurrence's `source` through the catalog's `sources` map and cite that source's title, workflow, and section. The overall catalog title is not a substitute for the source title. Keep CHK/SRC IDs internal unless explicitly requested, including JSON output. Use unique checklist-local numbers for handoffs.
- Use public resource links when useful. Do not infer private links, contact details, or internal procedures.
- Include applicable Accessibility baseline entries alongside company workflow entries unless the user explicitly limits sources. A request for the checklist by its Red Hat title is not a company-source-only filter. An explicit company-only request excludes A11Y Project adaptations; report gaps relative to the selected sources.
- Adapted entries carry `classification`, `wcag`, and `caveat` fields. Keep their caveats with the selected items, including JSON output. `WCAG-related` identifies supporting checks, not a guaranteed violation for every failed recommendation. `practice` has no direct criterion mapping. Preserve criteria and levels when reporting them; do not invent mappings for company entries.
- Mark A11Y Project citations as adapted, for example: “The A11Y Project's accessibility checklist — adapted; Accessibility baseline / Forms and recovery.” Company citations use “Red Hat's UXD Web QA Checklist” with their workflow and section. A shared section citation is sufficient only when it accurately covers every listed item; split citations within mixed-source sections. Apply the same distinction to JSON source fields. Keep upstream `source_keys` internal unless requested. Use the catalog's attribution sentence and retain the [adaptation notice and license](checklist-attribution.md) for exports.

## Selecting workflows

Select relevant generic categories such as Pre-build, Page QA, Forms, Localization, Templated pages, Personalization, or Trials according to the user's task. Do not assume a particular publishing system, tracking service, internal approval process, or tool. Suggested roles are discovery metadata, not hard exclusions. Supplied project ownership takes precedence.

For a generic developer starter, prioritize applicable catalog checks for keyboard/focus, names and labels, text contrast, image alternatives, structure, and resizing/reflow. Text contrast and basic image-alt checks must not be displaced by asset-size or approval practices. Include those broader practices when the requested production/workflow scope warrants them; they are not mandatory starter items. Mark feature-dependent checks conditional rather than assuming forms, charts, or media exist. An alt-presence check does not establish the quality of an informative image's alternative; retain that evidence limit rather than inventing a new catalog requirement.

Accessibility baseline contains Forms and recovery, Navigation and structure, Images and content, Visual resilience and input, and Media and timing. It applies across workflows; it is not tied to a company platform. Inspect relevant sections even when the user names a company workflow. Where a specific check and a broader check cover the same target (such as form feedback and color-independent information), select the more specific check and explain the overlap rather than repeating the task. Keep distinct outcomes separate, such as keyboard playback versus accessible player semantics, zoom versus reflow, and alt presence versus image purpose.

Broad keyboard or screen-reader rows do not establish detailed coverage of every interaction. Report requested topics absent from the catalog as coverage gaps; do not invent additional checklist items. Private planning notes are not generator sources.

## Four roles and cross-role handoffs

| Role | Responsibility | Typical handoff |
|---|---|---|
| Designer | Layout, visual treatment, assets, responsive states, and interaction intent | Provide decisions and approved designs to developer, content writer, and QE |
| Developer | Implement selected semantic, behavioral, styling, and integration requirements | Obtain design/copy decisions; provide implementation and build evidence to QE |
| Content writer | Copy, headings, labels, alternatives, terminology, and localization | Provide approved content and intended meaning to designer/developer and expected content to QE |
| QE | Verify selected requirements in the applicable build, states, and test environment | Return observed failures and evidence to the responsible role; retain unresolved findings |

Give each selected item one owner. Link collaborators to the same checklist-local number rather than copying a requirement under every role. State from-role, to-role, artifact/decision needed, and completion evidence for each handoff. Keep dependencies on unrequested roles visible. Do not invent named owners or approvals.

## Wording, conflicts, and authority

Keep checklist wording intact. Put task-specific targets, evidence, and caveats in separate fields. Checklist inclusion does not make every item a WCAG requirement or authorize its action.

- Company heading and link conventions need contextual interpretation. Use [names and semantics](names-and-semantics.md); do not turn a one-H1 convention or preference for standalone link wording into a universal WCAG failure.
- Image-size limits differ across workflows and entry statuses. Preserve their values and applicability; do not average or silently harmonize them.
- Brand, editorial, asset-size, and approval recommendations remain checklist practices unless an applicable standard is established separately.
- For conflicting instructions, identify the applicable workflow or request an owner decision. For missing instructions, report the gap.

Use [reporting](reporting.md) to distinguish recommendations, standards findings, gaps, and attributed observations. A checklist item does not authorize contacting people, submitting forms, or publishing. A checklist is not an overall conformance assessment.
