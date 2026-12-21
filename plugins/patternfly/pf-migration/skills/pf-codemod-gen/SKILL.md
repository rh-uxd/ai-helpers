---
name: pf-codemod-gen
version: 0.1.0
audience: "PatternFly maintainers and contributors writing migration tooling"
inputs: "A breaking or mass change to a @patternfly/react-* component (before/after usage, originating PR)"
outputs: "A codemod spec/GitHub issue and/or a pf-codemods ESLint rule with tests, fixtures, and README"
description: >-
  Draft a codemod spec or issue and write a pf-codemods ESLint rule for a PatternFly
  React breaking change. Use when a component API changes (renamed or removed props,
  moved imports, markup or composition changes) and consumers need an automated migration.
disable-model-invocation: true
---

# PatternFly Codemod Generator

Turn a PatternFly React breaking change into (1) a clear **codemod spec/issue** and
(2) a working **[pf-codemods](https://github.com/patternfly/pf-codemods) ESLint rule**
with tests, fixtures, and a README entry.

pf-codemods is an **ESLint plugin**, not a jscodeshift project. Each codemod is one rule
that targets JSX and only touches components actually imported from a PatternFly package,
so it respects existing formatting and never edits non-PatternFly code.

## When a codemod is warranted

Write one for **mass or breaking changes** a consumer would otherwise fix by hand:

- Renamed or removed props (`isActive` → `isClicked`, prop deleted)
- Renamed, removed, or deprecated components (`Chip` → `Label`)
- Moved import/export paths (`@patternfly/react-charts` → `.../victory`)
- Markup / composition changes (children → an `icon` prop; a new required wrapper)
- Renamed enum values or TypeScript types
- Callback signature changes (added or reordered parameters)

**Skip** visual-only CSS changes, and additive non-breaking API that needs no consumer action.

## Two modes

Pick based on what the user needs — or do both in sequence (spec first, then implement):

- **Spec / issue** — the change isn't implemented yet, or the user just wants it filed in
  pf-codemods for someone to pick up. Produces a structured issue.
- **Write the codemod** — implement the rule now in a local pf-codemods checkout.

Confirm which mode before proceeding.

## Step 0 — Establish context

Gather (ask, or infer from a PR/diff/branch the user points at):

- **Component(s)** affected and the **exact change** — capture real *before* and *after* JSX.
- **Originating PR** in `patternfly-react` (or `patternfly`) — rules link to it for traceability.
- **Target rule directory** — rules live under `packages/eslint-plugin-pf-codemods/src/rules/<version>/` (e.g. `v5`, `v6`). Felt is a
  new design system, not a react-core version bump, so Felt codemods get their **own dedicated dir,
  `packages/eslint-plugin-pf-codemods/src/rules/felt-v1/`**.
  Run tests against it with `yarn test:felt-v1` (mirror the existing `test:v6` scripts).
- **Import source** — which package the affected component is published from. Felt components ship
  from **`@rh-felt/react-core`** (not `@patternfly/react-core`), so Felt rules call
  `getFromPackage(context, "@rh-felt/react-core")`. Note: pf-codemods only applies its fuzzy
  subpath matching to `@patternfly/*` names; for `@rh-felt/*` it matches the import source
  **exactly**, so deep/subpath imports won't be caught unless `@rh-felt` is added to the matcher.
- **Severity** — `error` (default, breaks the build/behavior) vs `warning` (advisory).
- **Beta?** — is this a change a consumer must opt into running manually?
- For writing: the **local pf-codemods path** (clone `patternfly/pf-codemods` if absent).

Use the **PatternFly MCP** (`searchPatternFlyDocs` / `usePatternFlyDocs` → `upgradeguide`)
to confirm the documented change and canonical naming before guessing.

## Mode A — Draft the codemod spec / issue

1. Fill in [references/codemod-spec-template.md](references/codemod-spec-template.md): component,
   change type, before/after, originating PR, proposed rule name, severity, auto-fixable?,
   and **edge cases** (enum vs string props, aliased imports, member expressions, non-icon children).
2. File it against **pf-codemods**. If the `pf-create-issue` skill is available, hand off to it
   with target repo `pf-codemods`; otherwise create with `gh issue create -R patternfly/pf-codemods`
   or save the markdown for the user to paste. Respect `gh` auth — fall back to a file if absent.
3. A good spec is the input to Mode B, so keep the before/after examples copy-pasteable.

## Mode B — Write the codemod in pf-codemods

### 1. Scaffold with the generator (don't hand-create files)

From the pf-codemods repo root run `yarn generate` and answer the prompts:

| Prompt | Format | Example |
|--------|--------|---------|
| Component name | PascalCase | `Button` |
| Prop name | camelCase | `isActive` |
| Rule name | kebab-case | `button-rename-isActive` |
| Reference repo | pick from list | patternfly-react |
| Reference PR | number | `9934` |
| Message | Sentence case | `isActive prop for Button has been renamed to isClicked` |

Pick the generator that matches the change:

- **generic** — default; scaffolds using **prop removal** as the template (good starting canvas
  for renames, replacements, markup changes).
- **add event parameter** — a callback gains a leading `event` argument.
- **swap parameter** — move a callback parameter to the front.

This creates the rule, test, README entry, `Input.tsx`/`Output.tsx` fixtures, and updates the
shared `README` and `test.tsx`. Rule directory is camelCase (`buttonRenameIsActive`); the rule,
test, and README files are kebab-case (`button-rename-isActive.ts`).

### 2. Implement the rule

Prefer a **shared helper** over bespoke AST walking — see
[references/rule-authoring.md](references/rule-authoring.md) for the helper cheat-sheet,
common patterns (rename/remove prop, replace component, move import), and autofix tips.

The essentials every rule follows:

- `module.exports = { meta: { fixable: "code" }, create(context) { ... } }`.
- Resolve PatternFly imports with `getFromPackage(context, "@patternfly/react-core")` and match
  against the **local** binding name — never assume the import isn't aliased, and never touch
  components that aren't imported from PatternFly.
- Simple prop rename? Use `renameProps({ Button: { isActive: "isClicked" } })` as the whole `create`.
- `context.report({ node, message, fix(fixer) { ... } })` — the `message` must match what you told
  the generator and what the README/tests assert.
- If your fix emits a **new binding** (a component or enum, e.g. `FeltButtonDisplay.block`), add its
  import — don't assume it's there. This is fiddly in ESLint; see the "fix that introduces a new
  import" pattern in the reference.

### 3. Tests and fixtures

- In the `.test.ts`, cover **valid** cases (non-PatternFly element with the same name; already-correct
  code) and **invalid** cases (PatternFly usage → expected `output` + `message`).
- Update `Input.tsx` (realistic before) and `Output.tsx` (expected after) for the single-file run.
- Include edge cases from the spec: aliased imports, enum vs string values, member expressions.

### 4. Severity and beta flags

In `packages/eslint-plugin-pf-codemods/src/ruleCustomization.js`:

- add the rule name to `warningRules` if it should warn rather than error;
- add it to `betaRuleNames` if consumers must opt in to run it manually.

### 5. Verify before handing back

```bash
yarn test:v6                 # unit tests (swap v6 for the target version dir)
yarn test:v6:single          # see the warning/error messages a consumer would get
yarn test:v6:single --fix    # inspect fixed test.tsx — do NOT commit the fixed test.tsx
```

Use [AST Explorer](https://astexplorer.net/) (language JavaScript, parser acorn) or
`console.dir(node, { depth: 5 })` to inspect nodes while developing.

## Felt: expect a batch

Felt is a new PatternFly design iteration published from **`@rh-felt/react-core`** (the `felt-v1`
branch); the first component is **Button** (see the scaffolded `FeltButton` work). Felt will
generate **many** related codemods — component renames, prop changes, the `icon`-prop markup
pattern, variant/CTA changes. Keep each discrete change as its **own rule**
with a consistent, descriptive name, rather than one mega-rule, so consumers get precise messages
and can adopt changes incrementally. Draft the full set as specs first (Mode A), then implement.

## Quality checklist

- [ ] Rule only modifies components imported from a PatternFly package (handles aliases)
- [ ] `message` is Sentence case and identical across rule, README, and tests
- [ ] README entry links the originating PR and shows real before/after
- [ ] Tests cover valid (ignored) and invalid (fixed) cases plus named edge cases
- [ ] `meta.fixable: "code"` only if a safe autofix exists; otherwise report without a fix
- [ ] Severity/beta set in `ruleCustomization.js` if not a default `error`
- [ ] `yarn test:<version>` passes and `:single` output reads clearly to a consumer

## Related tools

| Tool | When to use |
|------|-------------|
| `pf-create-issue` | File the codemod spec as a GitHub issue in pf-codemods |
| `pf-react-migration-scan` | Find the breaking changes in a consumer codebase that need codemods |
| PatternFly MCP (`pf-mcp`) | Authoritative upgrade guide, component schemas, canonical names |
