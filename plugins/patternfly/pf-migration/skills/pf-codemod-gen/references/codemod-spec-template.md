# Codemod spec

Use this to describe one discrete breaking change so it can be filed as a pf-codemods
issue and later implemented as a rule. One spec per discrete change — split multi-part
changes into multiple specs.

---

## Title

`<component>-<action>-<detail>` in Sentence case, e.g. "Button - rename isActive to isClicked"

## Component(s)

Which `@patternfly/react-*` component(s) and package are affected.

## Change type

One of: rename prop · remove prop · rename component · remove/deprecate component ·
move import path · markup/composition change · rename enum/type · callback signature change.

## What changed

Plain-language description of the breaking change and why a consumer must act.

## Before / after

```jsx
// Before
<Button isActive />
```

```jsx
// After
<Button isClicked />
```

## Originating PR

Link to the `patternfly-react` (or `patternfly`) PR that introduced the change — the rule
README will reference it (e.g. `https://github.com/patternfly/patternfly-react/pull/9934`).

## Proposed rule

- **Rule name (kebab-case):** `button-rename-isActive`
- **Target version dir:** `v6`
- **Consumer message (Sentence case):** `isActive prop for Button has been renamed to isClicked`
- **Auto-fixable?** yes / no (if no, the rule reports only — no `fix`)
- **Severity:** error (default) / warning
- **Beta (manual opt-in)?** no / yes

## Edge cases to handle

List everything the rule must get right or deliberately skip:

- Aliased imports (`import { Button as PFButton }`)
- Enum values vs string literals (`variant="plain"` vs `ButtonVariant.plain`)
- Values behind a `MemberExpression` or variable (may not be statically resolvable → skip or warn)
- Children that aren't what the rule expects (e.g. non-icon children when moving to an `icon` prop)
- Component not imported from PatternFly (must be ignored)

## Out of scope

Anything intentionally not handled, so reviewers and consumers know the limits.
