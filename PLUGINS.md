# Available Plugins

Quick reference of all plugins and what they contain. This file is auto-generated — do not edit manually.

## Table of Contents

- [patternfly](#patternfly) — Everything you need for PatternFly development — React components, design guidance, migration, and MCP docs
- [uxd-a11y](#uxd-a11y) — Modular accessibility design review, source audit, runtime review, and test generation for native, custom, and PatternFly interfaces.
- [uxd-assist](#uxd-assist) — UXD skill routing — discover the right skills for research, design review, and prototyping workflows
- [uxd-design](#uxd-design) — UX design workflow — Figma context, design evaluation, and implementation handoff
- [uxd-prototype](#uxd-prototype) — Create UX prototypes from Jira tickets, Figma designs, or feature descriptions
- [uxd-research](#uxd-research) — UX research pipeline — heuristic evaluation, usability testing, research methodology
- [uxd-workshop](#uxd-workshop) — UXD skill incubator — new skills start here before graduating to consumer plugins
- [pf-a11y](#pf-a11y) — Accessibility auditing, reporting, and documentation
- [pf-assist](#pf-assist) — PatternFly skill routing — maps project signals to the right PF sub-skills for compliance, migration, and design audits
- [pf-code-review](#pf-code-review) — Code review and quality — adversarial review, security patterns
- [pf-design-audit](#pf-design-audit) — Design audit — validate existing code and designs against PatternFly standards
- [pf-design-guide](#pf-design-guide) — Design guide — component selection, interaction patterns, AI experience patterns, Figma design creation
- [pf-mcp](#pf-mcp) — PatternFly MCP server — provides component documentation, design token lookup, and accessibility guidance via the Model Context Protocol
- [pf-migration](#pf-migration) — PF version migration — breaking change detection, class scanning, upgrade planning
- [pf-react](#pf-react) — React component development — coding standards, testing, and structure
- [pf-workshop](#pf-workshop) — PatternFly team tools and skill incubation — issue triage, release management, codebase auditing, new skill development

---

### patternfly

Everything you need for PatternFly development — React components, design guidance, migration, and MCP docs

No skills or agents yet.


<br>

### uxd-a11y

Modular accessibility design review, source audit, runtime review, and test generation for native, custom, and PatternFly interfaces.

<table>
<tr><th>Skill</th><th>Description</th><th>Eval</th></tr>
<tr><td nowrap><code>uxd-a11y-design-review</code></td><td>Review screenshots and design specifications for accessibility risks, including contrast, target size, color-only meaning, and specified states.</td><td>stable</td></tr>
<tr><td nowrap><code>uxd-a11y-keyboard-audit</code></td><td>Audit keyboard access and focus in running interfaces.</td><td>stable</td></tr>
<tr><td nowrap><code>uxd-a11y-review</code></td><td>Review running interfaces with available automated scans, keyboard, rendered-semantic, and visual checks.</td><td>stable</td></tr>
<tr><td nowrap><code>uxd-a11y-source-audit</code></td><td>Audit UI source for accessible names, structure, ARIA states, forms, updates, and modal behavior.</td><td>stable</td></tr>
<tr><td nowrap><code>uxd-a11y-test-gen</code></td><td>Generate persistent accessibility tests using a project's existing framework and test tools.</td><td>stable</td></tr>
</table>


<br>

### uxd-assist

UXD skill routing — discover the right skills for research, design review, and prototyping workflows

<table>
<tr><th>Agent</th><th>Description</th><th>Eval</th></tr>
<tr><td nowrap><code>uxd-assist</code></td><td>UXD skill routing for the UXD Assistant to more efficiently navigate through all available skills, workflows, and subagents.</td><td>stable</td></tr>
</table>


<br>

### uxd-design

UX design workflow — Figma context, design evaluation, and implementation handoff

<table>
<tr><th>Skill</th><th>Description</th><th>Eval</th></tr>
<tr><td nowrap><code>uxd-canvas-create</code></td><td>Create or refine a canvas as local JSON Canvas, a Miro board, or both.</td><td>stable</td></tr>
<tr><td nowrap><code>uxd-canvas-export</code></td><td>Export a canvas as a local HTML viewer, canvas.json, or Mermaid.</td><td>stable</td></tr>
<tr><td nowrap><code>uxd-canvas-publish</code></td><td>Publish an exported canvas to a git repository, GitHub Pages, GitLab Pages, or Vercel.</td><td>stable</td></tr>
<tr><td nowrap><code>uxd-design-handoff</code></td><td>Produce an implementation-ready design handoff spec from a validated design.</td><td>stable</td></tr>
<tr><td nowrap><code>uxd-figma-read</code></td><td>Retrieve design context from a Figma file.</td><td>stable</td></tr>
</table>


<br>

### uxd-prototype

Create UX prototypes from Jira tickets, Figma designs, or feature descriptions

<table>
<tr><th>Skill</th><th>Description</th><th>Eval</th></tr>
<tr><td nowrap><code>uxd-prototype-create</code></td><td>Create or refine a UX prototype from a Jira ticket, Figma design, feature description, or rough idea.</td><td>stable</td></tr>
<tr><td nowrap><code>uxd-prototype-evaluate</code></td><td>Run selected Quick Checks or composed Full Evaluation from Jira or reviewed written requirements, with canonical evidence, explicit checkpoints and optional reports.</td><td>stable</td></tr>
<tr><td nowrap><code>uxd-prototype-export</code></td><td>Export a prototype page or journey step as static HTML, a React component tree, or a PatternFly implementation spec, and install the Prototype Bar (Sources, Prototype|Eval, State, Export).</td><td>stable</td></tr>
<tr><td nowrap><code>uxd-prototype-publish</code></td><td>Publish a prototype to a git merge request, GitHub Pages, GitLab Pages, or Vercel.</td><td>stable</td></tr>
<tr><td nowrap><code>uxd-prototype-walkthrough</code></td><td>Run selected task and persona browser walkthroughs with revision-bound evidence and canonical results.</td><td>stable</td></tr>
</table>

<table>
<tr><th>Agent</th><th>Description</th><th>Eval</th></tr>
<tr><td nowrap><code>uxd-evaluator</code></td><td>Prototype evaluation routing and evidence ownership across Quick Checks, Agentic Walkthroughs, and Full Evaluation.</td><td>stable</td></tr>
</table>


<br>

### uxd-research

UX research pipeline — heuristic evaluation, usability testing, research methodology

<table>
<tr><th>Skill</th><th>Description</th><th>Eval</th></tr>
<tr><td nowrap><code>uxd-discovery</code></td><td>Produce a structured UX discovery brief from a feature request, Jira issue, or problem statement.</td><td>stable</td></tr>
<tr><td nowrap><code>uxd-evaluate-code-heuristics</code></td><td>Evaluate code changes against UX heuristics — state coverage, content quality, destructive action safety, and accessibility.</td><td>stable</td></tr>
<tr><td nowrap><code>uxd-evaluate-design-heuristics</code></td><td>Score a design against accessibility, visual hierarchy, content, and state coverage heuristics.</td><td>stable</td></tr>
<tr><td nowrap><code>uxd-research-heuristic-eval</code></td><td>Conduct a heuristic evaluation of a prototype or interface using three independent expert evaluators.</td><td>stable</td></tr>
</table>


<br>

### uxd-workshop

UXD skill incubator — new skills start here before graduating to consumer plugins

<table>
<tr><th>Skill</th><th>Description</th><th>Eval</th></tr>
<tr><td nowrap><code>uxd-experience-narrative-create</code></td><td>Turn a problem brief and paired vision journey map into an editable Miro storyboard, then finalize it as an experience narrative and prototype-ready screen breakdown.</td><td>—</td></tr>
<tr><td nowrap><code>uxd-experience-review</code></td><td>Judge whether an experience narrative and prototype carry the framed problem, and draft the stakeholder demo.</td><td>—</td></tr>
<tr><td nowrap><code>uxd-feedback</code></td><td>Collect and route feedback about UXD skills, workflows, plugins, or tools.</td><td>stable</td></tr>
<tr><td nowrap><code>uxd-kit</code></td><td>Operating perspective for building a PatternFly-based UI kit — return-as-spec JSX, Rule 0 (nodes earn their place), three-tier kit (primitive → assembly → page/domain), config cascade (TS props + CSS presentational), logic passthrough, and base-support CSS.</td><td>stable</td></tr>
<tr><td nowrap><code>uxd-problem-brief-create</code></td><td>Frame a product problem as a brief: who is affected, the current condition, evidence versus assumptions, and what is in scope.</td><td>—</td></tr>
</table>


<br>

### pf-a11y

Accessibility auditing, reporting, and documentation

<table>
<tr><th>Skill</th><th>Description</th><th>Eval</th></tr>
<tr><td nowrap><code>pf-a11y-audit</code></td><td>Audit PatternFly components and pages against WCAG and ARIA best practices.</td><td>stable</td></tr>
<tr><td nowrap><code>pf-a11y-keyboard</code></td><td>Test keyboard accessibility of PatternFly UIs via live browser interaction.</td><td>stable</td></tr>
<tr><td nowrap><code>pf-a11y-review</code></td><td>Audit a running PatternFly experience across automated rules, keyboard and focus behavior, viewport and media conditions, and rendered semantics.</td><td>stable</td></tr>
<tr><td nowrap><code>pf-a11y-test-gen</code></td><td>Generate accessibility test files for any frontend framework covering ARIA attributes, keyboard interaction, and focus management.</td><td>stable</td></tr>
</table>


<br>

### pf-assist

PatternFly skill routing — maps project signals to the right PF sub-skills for compliance, migration, and design audits

<table>
<tr><th>Agent</th><th>Description</th><th>Eval</th></tr>
<tr><td nowrap><code>pf-assist</code></td><td>PatternFly skill routing — maps project signals to the right PF sub-skills.</td><td>stable</td></tr>
</table>


<br>

### pf-code-review

Code review and quality — adversarial review, security patterns

<table>
<tr><th>Skill</th><th>Description</th><th>Eval</th></tr>
<tr><td nowrap><code>pf-adversarial-review</code></td><td>Review PatternFly React components for unhandled edge cases and missing defensive code.</td><td>stable</td></tr>
<tr><td nowrap><code>pf-i18n-audit</code></td><td>Audit PatternFly React code for i18n readiness — hardcoded user-facing strings, concatenation anti-patterns, locale-dependent formatting, and RTL-unsafe CSS.</td><td>stable</td></tr>
<tr><td nowrap><code>pf-review</code></td><td>Run all PatternFly compliance checks on a project — imports, components, colors, legacy CSS, and security.</td><td>stable</td></tr>
<tr><td nowrap><code>pf-security-scan</code></td><td>Scan PatternFly React code for security anti-patterns — XSS via dangerouslySetInnerHTML, unsanitized user input in tooltips/labels, and insecure href patterns.</td><td>stable</td></tr>
<tr><td nowrap><code>pf-state-audit</code></td><td>Audit PatternFly React components for missing UI states — loading, error, empty, and unauthorized.</td><td>stable</td></tr>
</table>


<br>

### pf-design-audit

Design audit — validate existing code and designs against PatternFly standards

<table>
<tr><th>Skill</th><th>Description</th><th>Eval</th></tr>
<tr><td nowrap><code>pf-ai-audit</code></td><td>Audit AI-powered features against Red Hat's AI design language — transparency notices, iconography, chatbot patterns, color and gradient rules.</td><td>stable</td></tr>
<tr><td nowrap><code>pf-color-scan</code></td><td>Find raw color values (hex, rgb, hsl) in code and suggest PatternFly design token replacements.</td><td>stable</td></tr>
<tr><td nowrap><code>pf-css-token-check</code></td><td>Detect hardcoded color, spacing, typography, border radius and shadow values that have PF token equivalents and suggest the correct design token replacements.</td><td>stable</td></tr>
<tr><td nowrap><code>pf-figma-check</code></td><td>Check Figma designs against PatternFly v6 standards for colors, typography, spacing, and component usage.</td><td>stable</td></tr>
<tr><td nowrap><code>pf-figma-token-check</code></td><td>Audit designs against the PatternFly 6 token architecture and bridge Figma styles to PF semantic tokens.</td><td>stable</td></tr>
<tr><td nowrap><code>pf-glass-check</code></td><td>Implement and audit PatternFly Glass Mode screens using the Glass Mode handbook.</td><td>stable</td></tr>
<tr><td nowrap><code>pf-icon-finder</code></td><td>Identify PatternFly icons in design mockups and provide the correct React import statements.</td><td>stable</td></tr>
</table>

<table>
<tr><th>Agent</th><th>Description</th><th>Eval</th></tr>
<tr><td nowrap><code>pf-glass-standards</code></td><td>PatternFly Glass Mode standards — glass-on-glass prevention, default card styling with optional isPlain, Drawer variant rules, accessibility overrides, and background image rules.</td><td>—</td></tr>
</table>


<br>

### pf-design-guide

Design guide — component selection, interaction patterns, AI experience patterns, Figma design creation

<table>
<tr><th>Skill</th><th>Description</th><th>Eval</th></tr>
<tr><td nowrap><code>pf-catalog-interaction-patterns</code></td><td>Catalog interaction patterns (click, hover, keyboard, drag) and coordinated behaviors across PatternFly components, including collections, forms, and wizards.</td><td>stable</td></tr>
<tr><td nowrap><code>pf-figma-design-mode</code></td><td>Create and edit Figma design files using PatternFly-approved component libraries.</td><td>stable</td></tr>
<tr><td nowrap><code>pf-screenshot-mapping</code></td><td>Maps screenshots and UI mockups (any fidelity) to PatternFly 6 layout and building-block components.</td><td>stable</td></tr>
</table>

<table>
<tr><th>Agent</th><th>Description</th><th>Eval</th></tr>
<tr><td nowrap><code>pf-microcopy</code></td><td>PatternFly component microcopy standards — button labels, tooltips, alt text, and error messages.</td><td>—</td></tr>
</table>


<br>

### pf-mcp

PatternFly MCP server — provides component documentation, design token lookup, and accessibility guidance via the Model Context Protocol

This plugin provides an MCP server only — no skills or agents. Other plugins declare it as a dependency so the MCP server is installed automatically.


<br>

### pf-migration

PF version migration — breaking change detection, class scanning, upgrade planning

<table>
<tr><th>Skill</th><th>Description</th><th>Eval</th></tr>
<tr><td nowrap><code>pf-css-migration-scan</code></td><td>Scan code for legacy PatternFly CSS classes and recommend PF6-safe replacements.</td><td>stable</td></tr>
<tr><td nowrap><code>pf-react-migration-scan</code></td><td>Scan code for @patternfly/react-* API breaking changes and produce a markdown report.</td><td>stable</td></tr>
<tr><td nowrap><code>pf-release-candidate-update</code></td><td>Update @patternfly/* npm dependencies to the latest release candidate versions.</td><td>stable</td></tr>
</table>


<br>

### pf-react

React component development — coding standards, testing, and structure

<table>
<tr><th>Skill</th><th>Description</th><th>Eval</th></tr>
<tr><td nowrap><code>pf-chart-gen</code></td><td>Generate PatternFly chart components with theming, responsive sizing, and accessibility.</td><td>stable</td></tr>
<tr><td nowrap><code>pf-chatbot-bundle-audit</code></td><td>Audit PatternFly ChatBot imports for tree-shaking opportunities.</td><td>stable</td></tr>
<tr><td nowrap><code>pf-component-check</code></td><td>Audit PatternFly React component nesting, wrapper hierarchies, and layout structure.</td><td>stable</td></tr>
<tr><td nowrap><code>pf-component-reuse-check</code></td><td>Detects custom React components in newly created or modified (uncommitted) code that overlap with PatternFly React components, suggests the PatternFly equivalent, and can replace the custom component then build to verify.</td><td>stable</td></tr>
<tr><td nowrap><code>pf-context-gen</code></td><td>Generate AI-friendly context files for PatternFly components.</td><td>stable</td></tr>
<tr><td nowrap><code>pf-deploy</code></td><td>Deploy a PatternFly React project to GitHub Pages using pfcli deploy.</td><td>stable</td></tr>
<tr><td nowrap><code>pf-design-comments-setup</code></td><td>Integrate @patternfly/design-comments into React apps for on-page design feedback, pinned comment threads, GitHub Issues sync, and Jira linking.</td><td>stable</td></tr>
<tr><td nowrap><code>pf-form-gen</code></td><td>Generate PatternFly form components with validation, layout, and accessibility.</td><td>stable</td></tr>
<tr><td nowrap><code>pf-import-check</code></td><td>Audit PatternFly imports for correctness and bundle-size anti-patterns.</td><td>stable</td></tr>
<tr><td nowrap><code>pf-project-gen</code></td><td>Scaffolds PatternFly React projects with PF6-safe dependencies, imports, and starter layout.</td><td>stable</td></tr>
<tr><td nowrap><code>pf-reproduce-issue</code></td><td>Reproduce a PatternFly bug from a GitHub issue description.</td><td>stable</td></tr>
<tr><td nowrap><code>pf-rhds-layout-gen</code></td><td>Generate layout code for embedding RHDS header and footer web components inside a PatternFly Page.</td><td>stable</td></tr>
<tr><td nowrap><code>pf-rhds-theme-audit</code></td><td>Audit and fix theme synchronization between PatternFly React and Red Hat Design System web components, then generate a usage guide.</td><td>stable</td></tr>
<tr><td nowrap><code>pf-table-gen</code></td><td>Generate PatternFly table components with sorting, filtering, pagination, and expandable rows.</td><td>stable</td></tr>
<tr><td nowrap><code>pf-test-from-spec-gen</code></td><td>Generate requirement-traced React Testing Library tests from a component spec or acceptance criteria.</td><td>stable</td></tr>
<tr><td nowrap><code>pf-test-gen</code></td><td>Generate a unit test file for a React component using Testing Library.</td><td>stable</td></tr>
</table>

<table>
<tr><th>Agent</th><th>Description</th><th>Eval</th></tr>
<tr><td nowrap><code>pf-coding-standards</code></td><td>PatternFly React coding standards — import patterns, component composition, token usage, and style conventions.</td><td>—</td></tr>
<tr><td nowrap><code>pf-component-structure-audit</code></td><td>PatternFly React structural composition rules — required hierarchies, wrapper components, and props-vs-children patterns.</td><td>—</td></tr>
<tr><td nowrap><code>pf-unit-test-standards</code></td><td>PatternFly React unit testing standards — RTL patterns, mock boundaries, coverage expectations, and assertion style.</td><td>—</td></tr>
</table>


<br>

### pf-workshop

PatternFly team tools and skill incubation — issue triage, release management, codebase auditing, new skill development

<table>
<tr><th>Skill</th><th>Description</th><th>Eval</th></tr>
<tr><td nowrap><code>pf-analytics-repo-pruning</code></td><td>Flag archived or inactive repos in PatternFly Analytics repos.json for removal.</td><td>—</td></tr>
<tr><td nowrap><code>pf-bug-triage</code></td><td>Triage PatternFly bug reports — assess completeness, suggest fixes, identify affected components, and recommend assignees.</td><td>—</td></tr>
<tr><td nowrap><code>pf-content-review</code></td><td>Review content against PatternFly and Red Hat voice and tone standards.</td><td>—</td></tr>
<tr><td nowrap><code>pf-create-issue</code></td><td>Create well-structured GitHub issues for PatternFly repositories with templates, follow-up tracking, and duplicate detection.</td><td>—</td></tr>
<tr><td nowrap><code>pf-css-var-scan</code></td><td>Analyze --pf- CSS custom property usage and naming patterns in PatternFly SCSS.</td><td>—</td></tr>
<tr><td nowrap><code>pf-duplicate-epic</code></td><td>Clone a Jira epic from another project into the PF Jira space with back-links and feature attachment.</td><td>—</td></tr>
<tr><td nowrap><code>pf-figma-diff</code></td><td>Diff Figma designs to identify what changed and generate code update checklists.</td><td>—</td></tr>
<tr><td nowrap><code>pf-modifier-scan</code></td><td>Analyze PatternFly modifier class (pf-m-*) usage across SCSS files and generate usage reports.</td><td>—</td></tr>
<tr><td nowrap><code>pf-org-version-update</code></td><td>Update patternfly-org for a new PatternFly release — resolve versions, update package.json and versions.json, and provide build steps.</td><td>—</td></tr>
<tr><td nowrap><code>pf-prerelease-audit</code></td><td>Audit a consumer project against PatternFly prerelease packages, compare validation results, classify compatibility findings, and produce a report.</td><td>—</td></tr>
<tr><td nowrap><code>pf-prototype-mode</code></td><td>Enable prototype mode for React apps with grayscale styling and a banner overlay.</td><td>—</td></tr>
<tr><td nowrap><code>pf-quarterly-report-gen</code></td><td>Generate quarterly Jira status reports with RAG assessment, blocker tracking, and next-quarter recommendations.</td><td>—</td></tr>
<tr><td nowrap><code>pf-rhds-icon-finder</code></td><td>Find Red Hat Design System icons (@rhds/icons) by keyword or use case with visual previews.</td><td>—</td></tr>
<tr><td nowrap><code>pf-semantic-release-debug</code></td><td>Diagnose and fix semantic-release issues when a specific version is not being released.</td><td>—</td></tr>
<tr><td nowrap><code>pf-summarize-jira-issues</code></td><td>Summarize your current sprint workload from Jira — assigned issues, contributor roles, and priorities.</td><td>—</td></tr>
<tr><td nowrap><code>pf-summarize-pr-reviews</code></td><td>Summarize GitHub pull requests awaiting your review with status, age, and priority.</td><td>—</td></tr>
<tr><td nowrap><code>pf-token-build</code></td><td>Build CSS design tokens for PatternFly core and copy them to the PatternFly repo.</td><td>—</td></tr>
<tr><td nowrap><code>pf-utility-styles-audit</code></td><td>Audit SCSS, CSS, and inline styles in the current project and report which declarations can be replaced by that project's PatternFly utility classes (pf-v5-u-* or pf-v6-u-*, matching the installed @patternfly/patternfly).</td><td>stable</td></tr>
<tr><td nowrap><code>pf-write-example-description</code></td><td>Write and refine example descriptions for PatternFly.org component and demo pages.</td><td>—</td></tr>
</table>

<table>
<tr><th>Agent</th><th>Description</th><th>Eval</th></tr>
<tr><td nowrap><code>pf-voice-and-tone</code></td><td>PatternFly and Red Hat voice and tone standards — friendly, approachable, collaborative, inventive.</td><td>—</td></tr>
</table>

---

**Eval coverage**

- Consumer: 57/57 (100%)
- Workshop: 3/24 (12%)

---

## Skill discovery matrix

Generated from skill frontmatter and section headings. Token cost is a relative prompt-footprint size, not runtime usage or a model billing estimate. See contributor guidance for size ranges and methodology.

| Skill | Audience | Inputs | Outputs | Token cost |
|---|---|---|---|---|
| `uxd-a11y-design-review` | Designers and accessibility reviewers | Named screenshots or design specifications, optional tokens, brief, and review preferences | Evidence-based design findings, comparisons, and implementation verification gaps | S |
| `uxd-a11y-keyboard-audit` | UI developers, QA, and accessibility reviewers | Running URL, user task, and optional prior observations | Observed keyboard results, findings, and capability gaps | S |
| `uxd-a11y-review` | Product teams and accessibility reviewers | User task with source, running URL, or existing observations | Consolidated accessibility findings and method-specific coverage | S |
| `uxd-a11y-source-audit` | UI developers and accessibility reviewers | Source files, directory, or diff and the intended user task | Source findings and checks needing runtime verification | S |
| `uxd-a11y-test-gen` | UI developers and test authors | Component or module source, project test setup, and optional aria, keyboard, focus, or axe priority | Runnable test changes, actual execution results, and coverage gaps | S |
| `uxd-canvas-create` | UXD practitioners | Accept a brief, document, ticket, research, Mermaid source, an existing canvas, a Miro URL, o... | Structured result | L |
| `uxd-canvas-export` | UXD practitioners | Accept a canvas directory or a path to canvas.json. A canvas directory can also contain metad... | Structured result | M |
| `uxd-canvas-publish` | UXD practitioners | Input Source Required Export directory .artifacts/{ID}/export/ or --source Yes export-manifes... | Structured result | S |
| `uxd-design-handoff` | UXD practitioners | Input Required Source Design artifact (prototype files, Figma screenshots, text description) ... | The handoff spec is written to a local file (markdown by default, JSON when --format=json). I... | M |
| `uxd-figma-read` | UXD practitioners | Task context | Structured result | M |
| `uxd-prototype-create` | UXD practitioners | Input Required Source What to prototype (Jira URL/key, Figma link, description, or idea) Yes ... | Written under artifacts/{ID}/ in the consumer project (never ${CLAUDESKILLDIR}): Output Locat... | XL |
| `uxd-prototype-evaluate` | UXD practitioners | Reviewed evaluation packet with source snapshot, stable source IDs, exact prototype revision, and selected check scope | Each run owns pe-context.json, pe-evaluation-snapshot.json, pe-evidence.json, pe-actions.json... | XL |
| `uxd-prototype-export` | UXD practitioners | Input Required Source What to export (current page, journey batch, or install bar) Yes User; ... | Under .artifacts/{ID}/exports/ unless --out is set: Output Description index.html + export-ma... | L |
| `uxd-prototype-publish` | UXD practitioners | Use artifacts/{ID}/. Use the legacy .artifacts/{ID}/ only if the current directory is absent.... | Output Description Published prototype GitLab MR, GitHub Pages, GitLab Pages, or Vercel URL U... | L |
| `uxd-prototype-walkthrough` | UXD practitioners | Independent: prepare only missing source/build, environment, task and audience details. Sugge... | Independent execution produces an immutable run directory containing pe-context.json, pe-eval... | S |
| `uxd-discovery` | UXD practitioners | Input Type Required Default Problem source Jira issue key/URL, feature description, or proble... | Output Format Description Discovery brief Structured markdown Problem statement, user groups,... | M |
| `uxd-evaluate-code-heuristics` | UXD practitioners | The caller provides code to review: a diff, a set of changed files, or a directory. The skill... | Structured result | M |
| `uxd-evaluate-design-heuristics` | UXD practitioners | The skill expects one or more of the following, provided by the user or by an upstream skill:... | Given the required inputs, this skill produces: Verdict — Pass or Fail. Any dimension scoring... | L |
| `uxd-research-heuristic-eval` | UXD practitioners | Input Type Required Default Interface to evaluate Screenshots, image files, text descriptions... | Output Format Location Evaluation report .md and .html [project-dir]/heuristic-eval-[date].[ext] | XL |
| `uxd-experience-narrative-create` | UX designers | A problem brief, a completed as-is/to-be journey map, an optional edited Miro storyboard, and optional target codebase | A Miro-editable To-Be storyboard, final experience narrative, and structured prototype handoff | M |
| `uxd-experience-review` | UX designers | A problem brief, an experience narrative, a prototype, a paired vision map when available, and optional product principles | A review scorecard, improvement list, and presentation plan | M |
| `uxd-feedback` | People sharing feedback about UXD workflows, skills, plugins, or tools | The feedback and any workflow, phase, check, tool, or version context already provided | A user-confirmed submission, a self-service form handoff, or a copyable feedback draft | M |
| `uxd-kit` | Front-end engineers and UX engineers building or consuming a shared component kit | A page, component, or refactor to author or review, plus the project's kit location and export prefix | Kit-conformant JSX/CSS, a tier and placement decision, or a review against the checklist | L |
| `uxd-problem-brief-create` | UX designers and product managers | A problem, feature request, or discovery brief, plus optional evidence | A problem brief in markdown | M |
| `pf-a11y-audit` | PatternFly designers and developers | Task context | Per finding: [ERRORWARNINFO] file/path.tsx:42 — description (WCAG X.X.X) Found: what was dete... | L |
| `pf-a11y-keyboard` | PatternFly designers and developers | Source Required Description URL Yes URL to a running application (localhost or deployed) Focu... | Structured result | L |
| `pf-a11y-review` | PatternFly developers and product teams using PatternFly | A running page, component demo, or user flow and its accessibility review scope | A consolidated accessibility report with findings, evidence, coverage, and limitations | L |
| `pf-a11y-test-gen` | PatternFly designers and developers | Source Required Description Component/module file Yes Path to the component or UI module to g... | Structured result | L |
| `pf-adversarial-review` | PatternFly designers and developers | The user provides a file path, directory, or component to review. Default to the current work... | Structured result | M |
| `pf-i18n-audit` | PatternFly designers and developers | The user provides a directory, file path, or set of components to audit. Default to the curre... | Structured result | M |
| `pf-review` | PatternFly designers and developers | Task context | Structured result | S |
| `pf-security-scan` | PatternFly designers and developers | Task context | Structured result | M |
| `pf-state-audit` | PatternFly designers and developers | The user provides a directory, file path, or set of components to audit. Default to the curre... | Structured result | M |
| `pf-ai-audit` | PatternFly designers and developers | Task context | Structured result | L |
| `pf-color-scan` | PatternFly designers and developers | Task context | For every violation found, provide: File Name: [Name] File Path: [Path] Line Number: [Number]... | S |
| `pf-css-token-check` | PatternFly designers and developers | Task context | For every violation found, provide: Header: | L |
| `pf-figma-check` | PatternFly designers and developers | Task context | Structured result | S |
| `pf-figma-token-check` | PatternFly designers and developers | Theme: Infer default vs Red Hat from brand accent when present: #ee0000 → Red Hat; #0066cc → ... | Structured result | L |
| `pf-glass-check` | PatternFly designers and developers | Task context | Structured result | L |
| `pf-icon-finder` | PatternFly designers and developers | Task context | Structured result | M |
| `pf-catalog-interaction-patterns` | PatternFly designers and developers | Task context | When returning matches: | XL |
| `pf-figma-design-mode` | PatternFly designers and developers | Task context | Structured result | S |
| `pf-screenshot-mapping` | PatternFly designers and developers | Task context | Structured result | M |
| `pf-css-migration-scan` | PatternFly designers and developers | Task context | For each finding include: file path current class/token recommended PF6 replacement confidenc... | S |
| `pf-react-migration-scan` | PatternFly designers and developers | Task context | Structured result | M |
| `pf-release-candidate-update` | PatternFly designers and developers | Task context | Structured result | M |
| `pf-chart-gen` | PatternFly designers and developers | The user provides one of: A description of the chart type and data (e.g., "bar chart showing ... | Output the complete chart component ready to save. Include the import block, data transformat... | S |
| `pf-chatbot-bundle-audit` | PatternFly designers and developers | Task context | Structured result | M |
| `pf-component-check` | PatternFly designers and developers | Task context | Structured result | L |
| `pf-component-reuse-check` | PatternFly designers and developers | Task context | Structured result | M |
| `pf-context-gen` | PatternFly designers and developers | The user provides one of: A component name or list of components (e.g., "Table", "Form + Form... | Output a single markdown context file with this structure: markdown PatternFly Context: [Comp... | M |
| `pf-deploy` | PatternFly designers and developers | Task context | Structured result | S |
| `pf-design-comments-setup` | PatternFly designers and developers | Task context | Structured result | S |
| `pf-form-gen` | PatternFly designers and developers | The user provides one of: A description of the form's purpose and fields (e.g., "create a use... | Output the complete form component ready to save. Include the import block, component functio... | S |
| `pf-import-check` | PatternFly designers and developers | The user provides a file path, directory, or component to check. Default to scanning the proj... | For each finding, provide: Severity: high medium low File path and line number Current import... | S |
| `pf-project-gen` | PatternFly designers and developers | Task context | Structured result | S |
| `pf-reproduce-issue` | PatternFly designers and developers | The user provides one of: A GitHub issue URL (e.g., https://github.com/patternfly/patternfly-... | Produce a reproduction report: | S |
| `pf-rhds-layout-gen` | PatternFly designers and developers | The user provides one of: A request for an RHDS <rh-navigation-primary> header or <rh-footer>... | Output a single, runnable component file. Include all necessary imports (PF React components ... | M |
| `pf-rhds-theme-audit` | PatternFly designers and developers | Task context | 1. Audit summary — report what was found (theme toggle method, redundant mappings, missing pr... | M |
| `pf-table-gen` | PatternFly designers and developers | The user provides one of: A description of the data and desired table features (e.g., "sortab... | Output the complete table component ready to save. Include the import block, type definitions... | S |
| `pf-test-from-spec-gen` | PatternFly designers and developers | The user provides one of: A requirements document, PRD section, or acceptance criteria (paste... | Output a complete test file with: 1. Traceability comment mapping tests to requirements 2. Or... | M |
| `pf-test-gen` | PatternFly designers and developers | The user will provide a component file path or component code. Read the component source befo... | Output the complete test file ready to save. Name it ComponentName.test.tsx matching the sour... | S |
| `pf-analytics-repo-pruning` | Contributors and maintainers | File: repos.json (project root or path the user supplies). Expect a top-level repos array; ea... | Structured result | S |
| `pf-bug-triage` | Contributors and maintainers | The user provides an issue (title, body, labels, and optionally linked files or component nam... | Produce a triage comment or summary using this template: markdown | S |
| `pf-content-review` | Contributors and maintainers | Task context | Structured result | S |
| `pf-create-issue` | Contributors and maintainers | Task context | Structured result | M |
| `pf-css-var-scan` | Contributors and maintainers | Task context | A Markdown report with: Summary statistics (total vars, redefined count/%, undefined, unused,... | S |
| `pf-duplicate-epic` | Contributors and maintainers | The command takes exactly two positional arguments: Position Name Description $1 issue Any Ji... | After a successful run, display these URLs to the user: Feature: https://redhat.atlassian.net... | S |
| `pf-figma-diff` | Contributors and maintainers | Task context | FIGMACHANGELOG.md - Internal design team changelog with all updates RELEASENOTES.md - Consume... | L |
| `pf-modifier-scan` | Contributors and maintainers | The user will specify a scope: all components (default), a specific component, a specific mod... | Write a Markdown file with: | S |
| `pf-org-version-update` | Contributors and maintainers | Task context | Structured result | M |
| `pf-prerelease-audit` | Contributors and maintainers | Task context | Structured result | L |
| `pf-prototype-mode` | Contributors and maintainers | Task context | Structured result | S |
| `pf-quarterly-report-gen` | Contributors and maintainers | Task context | Structured result | M |
| `pf-rhds-icon-finder` | Contributors and maintainers | Task context | Structured result | M |
| `pf-semantic-release-debug` | Contributors and maintainers | Task context | Structured result | S |
| `pf-summarize-jira-issues` | Contributors and maintainers | Task context | Structured result | M |
| `pf-summarize-pr-reviews` | Contributors and maintainers | Task context | Structured result | M |
| `pf-token-build` | Contributors and maintainers | Task context | Structured result | S |
| `pf-utility-styles-audit` | Contributors and maintainers | Task context | Structured result | L |
| `pf-write-example-description` | Contributors and maintainers | Task context | Structured result | M |
