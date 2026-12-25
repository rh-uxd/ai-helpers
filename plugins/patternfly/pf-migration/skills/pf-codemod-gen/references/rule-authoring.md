# pf-codemods rule authoring

How a rule is built, the shared helpers, and copy-pasteable patterns. Rules live in
`packages/eslint-plugin-pf-codemods/src/rules/<version>/<ruleDir>/`.

## Files in a rule directory

Scaffolded by `yarn generate` — e.g. for `button-rename-isActive`:

| File | Purpose |
|------|---------|
| `button-rename-isActive.ts` | The rule (`module.exports = { meta, create }`) |
| `button-rename-isActive.test.ts` | Unit tests via `ruletester` (valid + invalid cases) |
| `button-rename-isActive.md` | README entry: PR link + `%inputExample%` / `%outputExample%` |
| `buttonRenameIsActiveInput.tsx` | Realistic "before" for the single-file run |
| `buttonRenameIsActiveOutput.tsx` | Expected "after" |

The generator also updates the shared `README` and `test.tsx`. The rule/test/README files are
kebab-case; the directory and fixture files are camelCase.

## Rule skeleton

```ts
import { Rule } from "eslint";
import { JSXElement } from "estree-jsx";
import { getFromPackage, getAttribute } from "../../helpers";

// https://github.com/patternfly/patternfly-react/pull/XXXXX
module.exports = {
  meta: { fixable: "code" }, // omit `fix` entirely if there is no safe autofix
  create: function (context: Rule.RuleContext) {
    const { imports } = getFromPackage(context, "@patternfly/react-core");
    const componentImport = imports.find((s) => s.imported.name === "Button");

    return !componentImport ? {} : {
      JSXElement(node: JSXElement) {
        if (
          node.openingElement.name.type === "JSXIdentifier" &&
          componentImport.local.name === node.openingElement.name.name // handles aliases
        ) {
          // ...inspect attributes/children, then:
          context.report({
            node,
            message: "Sentence-case message identical to README and tests",
            fix(fixer) { return [/* fixer ops */]; },
          });
        }
      },
    };
  },
};
```

Key idea: bail out early (`return {}`) when the component isn't imported, and always compare
against `componentImport.local.name` so aliased imports still match and non-PatternFly elements
of the same name are ignored.

## Shared helpers (from `../../helpers`)

| Helper | Use |
|--------|-----|
| `getFromPackage(context, pkg)` | Get `{ imports, exports }` for a PatternFly package; find the local binding |
| `renameProps({ Component: { old: "new" } })` | Whole `create` fn for simple prop renames |
| `getAttribute(openingElement, name)` | Find a JSX attribute node |
| `getAttributeValue(context, attr.value)` | Resolve an attribute's `{ value, type }` (string, enum, etc.) |
| `getExpression(attr.value)` | Unwrap a `JSXExpressionContainer` |
| `getChildJSXElementByName(node, name)` | Find a named child element |
| `getChildrenAsAttributeValueText(context, children)` | Serialize children for moving into a prop |
| `childrenIsEmpty(children)` | Whether a node has meaningful children |
| `isReactIcon(context, node)` | Whether a child is a `@patternfly/react-icons` icon |
| `isEnumValue(context, value, enumLocalName, member)` | Match `ButtonVariant.plain`-style values |
| `makeJSXElementSelfClosing(node, context, fixer, ...)` | Collapse `<X></X>` → `<X />` after emptying |
| `renameComponent({ Old: "New" }, pkg)` | Whole `create` fn to rename a component (import + JSX + close tag); tags handled nodes |
| `getAllImportDeclarations(context, pkg)` | Get the `ImportDeclaration` nodes for a package |
| `ensureImports(context, importDeclNode, pkg, ["Name"])` | Add missing named imports to an existing import (see caveats below) |
| `hasCodeModDataTag(node)` | Whether a node is already tagged `data-codemods` (skip re-processing) |

Browse `packages/eslint-plugin-pf-codemods/src/rules/helpers` for the full set before writing new logic.

## Pattern: rename a prop (simplest)

```ts
import { renameProps } from "../../helpers";
// https://github.com/patternfly/patternfly-react/pull/9934
module.exports = {
  meta: { fixable: "code" },
  create: renameProps({ Button: { isActive: "isClicked" } }),
};
```

Test:

```ts
const ruleTester = require("../../ruletester");
import * as rule from "./button-rename-isActive";

ruleTester.run("button-rename-isActive", rule, {
  valid: [
    { code: `<Button isActive />` }, // not imported from PatternFly → ignored
    { code: `import { Button } from '@patternfly/react-core'; <Button someOtherProp />` },
  ],
  invalid: [
    {
      code: `import { Button } from '@patternfly/react-core'; <Button isActive />`,
      output: `import { Button } from '@patternfly/react-core'; <Button isClicked />`,
      errors: [{ message: `isActive prop for Button has been renamed to isClicked` }],
    },
  ],
});
```

## Pattern: remove a prop

The **generic** generator scaffolds prop removal as its template — start there and adjust the
message and fixer. Typically: find the attribute with `getAttribute`, then `fixer.remove(attr)`.

## Pattern: markup/composition change (children → prop)

See `buttonMoveIconsIconProp` in the repo for a worked example: it reads children (or the
`children` prop), distinguishes `variant="plain"` via `getAttributeValue` + `isEnumValue`,
moves the icon into an `icon` attribute with `fixer.insertTextAfter(node.openingElement.name, ...)`,
and uses `makeJSXElementSelfClosing` to clean up. Report without fixing when children aren't a
plain icon, and say so in the message.

## Pattern: moved import path

Operate on the import specifier / source string from `getFromPackage`, and `fixer.replaceText`
the module source. See `chartsImportMoved` for reference.

## Pattern: rename a component

Use `renameComponent`, which rewrites the import specifier, the JSX opening/closing tags, and
tags handled nodes with `data-codemods` so they aren't reprocessed:

```ts
import { renameComponent } from "../../helpers";
module.exports = {
  meta: { fixable: "code" },
  create: renameComponent({ Button: "FeltButton" }), // pkg defaults to @patternfly/react-core
};
```

## Pattern: a fix that introduces a new import (e.g. an enum)

This is the awkward part of an ESLint-based codemod — don't assume the binding you emit is
already imported. `ensureImports` works on an **`ImportDeclaration` node**, not inside your JSX
fixer, and it **emits its own separate report/fix** (message `add missing imports ...`), so the
consumer sees two messages. It also no-ops unless the package source matches.

Because JSX visitors run after the import declaration and fixers are lazy, gate the import on a
flag set when you actually decide to replace, and add the import in `Program:exit`:

```ts
let needsEnum = false;
return {
  JSXElement(node) {
    // ...decide replacement...
    if (willReplace) needsEnum = true;
    context.report({ node, message, fix: (fixer) => [/* swap prop */] });
  },
  "Program:exit"() {
    if (!needsEnum) return;
    const [decl] = getAllImportDeclarations(context, "@rh-felt/react-core");
    if (decl) ensureImports(context, decl, "@rh-felt/react-core", ["FeltButtonDisplay"]);
  },
};
```

Set the flag in the report-decision path, **not** inside `fix()` (fixers run lazily, after
`Program:exit` has already read the flag). No current `v6` rule adds an import this way, so verify
the helper's behavior against `helpers/helpers.js` before relying on it.

> **Package scope note:** `getFromPackage` only applies pf-codemods' fuzzy subpath matching to
> `@patternfly/*` names; for other scopes like `@rh-felt/*` it matches the import source string
> **exactly**. So `@rh-felt/react-core` resolves, but `@rh-felt/react-core/dist/...` subpath imports
> won't unless `@rh-felt` is added to `filterByPackageName`. `ensureImports`/`pfPackageMatches`
> build their regex from whatever package name you pass, so they are scope-agnostic.

## Severity and beta

In `packages/eslint-plugin-pf-codemods/src/ruleCustomization.js`:

- `warningRules` — rule names that should surface as warnings instead of errors.
- `betaRuleNames` — rules a consumer must explicitly opt in to run.

## Verify

```bash
yarn test:v6            # unit tests for the v6 rule set
yarn test:v6:single     # run the CLI against test.tsx; read the consumer-facing messages
yarn test:v6:single --fix   # inspect fixes; do NOT commit the mutated test.tsx
```

Debug AST with [AST Explorer](https://astexplorer.net/) (JavaScript + acorn) or
`console.dir(node, { depth: 5 })`.
