# Quality heuristics for critique

Adapted from Nielsen’s 10 Usability Heuristics for Red Hat / UXD design review. Use as a shared lens — not a scored rubric. For scored evaluations, use `uxd-evaluate-design-heuristics`.

Reviewers should also check that the presenter understands the user problem (research or existing insights) and has explored multiple approaches before recommending a direction. A problem statement should appear in the artifact or be referenced (for example in Jira).

## 1. Visibility of system status

Keep users informed about what is going on through timely feedback. For enterprise apps: clear status for background tasks, appropriate notifications, and readable visualizations without extraneous decoration.

## 2. Match between system and the real world

Speak the user’s language. Prefer familiar words and concepts over system jargon. Align on-screen language with Red Hat conventions and clear instruction.

## 3. User control and freedom

Provide clear affordances for required actions and options that serve both novice and experienced users.

## 4. Consistency and standards

Users should not wonder whether different words, situations, or actions mean the same thing across Red Hat products. Check PatternFly guidelines and UXD conventions. Minimize custom components where possible.

## 5. Error prevention

Prevent problems before they occur. Use disabled states and confirmations appropriately for destructive actions.

## 6. Recognition rather than recall

Minimize memory load. Keep objects, actions, and options visible. Provide a consistent, clear navigation model.

## 7. Flexibility and efficiency of use

Support expert acceleration (shortcuts, bulk actions, customization) without blocking newcomers. Make power features discoverable.

## 8. Aesthetic design and brand

UI should be aesthetically coherent, use appropriate color, and represent the Red Hat brand well. Layouts should support interaction and honor Gestalt principles.

## 9. Help users recognize, diagnose, and recover from errors

Error messages in plain language: what went wrong and how to fix it.

## 10. Help and documentation

Help should be easy to find, task-focused, and list concrete steps.

## 11. Accessibility

Usable by people with a variety of visual and motor needs. Consider color/contrast, readability, keyboard tab order, and screen reader sequencing. See PatternFly accessibility guidance when applicable.
