# Project context for remediation

Accessibility references establish the expected outcome; the user's project establishes how to achieve it. Do not choose an implementation from a component name or framework familiarity alone. Inspect only context relevant to the reported issue, and reuse context already established in the session.

## Before choosing a code change

- Read applicable repository and directory instructions, then the target and relevant wrappers/imports. Preserve the project's conventions and the user's requested scope.
- Identify the actual framework, platform, rendering model, and component provider. Use manifests and lockfiles, installed package metadata, or supplied version evidence; a dependency range is not an exact installed version. In a monorepo, use the target package's context rather than assuming the root defines every application.
- Inspect adjacent implementations and tests for state, event, styling, localization, and naming conventions. Treat them as conventions to assess, not proof of accessibility; do not copy the reported defect merely for consistency.
- Identify the owner of the behavior: application code, a wrapper, a reusable component, or a third-party provider. Read the relevant public contract and available implementation/types before adding attributes, replacing handlers, or overriding provider behavior.
- Inspect the project's test scripts, setup, runner, and environment. Distinguish DOM emulation from real browser tests and AT observations. Use the existing stack and startup instructions; do not replace them or install another stack merely to match an example.

## Select provider and framework guidance

Use applicable project-provided skills and instructions when available. Discover relevant framework/provider skills, local documentation, and connected tools in the user's environment; do not assume tools available to this skill's author are installed for every consumer. Load only guidance relevant to the fix.

- **PatternFly React:** use the packaged PF responsibilities reference and verify the installed API. Do not impose a different release's props or duplicate provider-owned behavior.
- **RHDS:** explicitly look for available RHDS development guidance and documentation tools. Verify the installed component's public attributes/properties, events, slots, and accessibility responsibilities using local docs, types, metadata, or source. Do not assume a host ARIA attribute names an internal control, that an ID relationship crosses a shadow boundary, or that an element participates in forms solely because it looks like a field. Verify the relevant contract and rendered behavior. Avoid patching private shadow internals as a consumer fix.
- **PatternFly Elements and other Web Components:** distinguish their APIs and ownership from PatternFly React. Apply the same contract and rendering checks; do not translate React props into custom-element attributes by analogy.
- **Other frameworks or native UI:** follow the actual project's lifecycle, rendering, event, and semantic conventions. Prefer its supported mechanism over a framework-independent DOM patch that conflicts with rendering or state ownership.

If local evidence is insufficient for an API decision, consult official documentation matching the installed version through available, authorized capabilities. Verify uncertainty rather than relying on remembered APIs or current documentation for a different version. Do not send private code or findings to external services without authorization.

When provider guidance or version evidence is unavailable, say what is missing. Continue supported fixes for independent findings; for the uncertain change, give a conditional recommendation or ask the blocking question. Do not invent an API, install a provider tool, or claim a provider-specific fix has been verified. The plugin does not yet package dedicated RHDS or PatternFly Elements provider references; their full coverage remains separate planned work.

## Evidence-only and retest-only scope

For supplied-evidence reconciliation, use the supplied project facts and mark unknowns. Do not demand a checkout, fetch documentation, or run tests when the user requests only interpretation and the evidence is sufficient. For a retest-only request, context inspection helps select valid checks but does not authorize application edits. Preserve explicit-command-only invocation and the user's action boundaries throughout.
