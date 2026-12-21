# Skill quality lens for critique

Use this lens when the artifact is an AI skill, agent, or plugin documentation (for example a `SKILL.md` under review). Pair with [norms.md](norms.md) and [design-critique-framework.md](design-critique-framework.md): be specific, tie feedback to goals, and offer suggestions—not mandates.

## What “good” looks like

1. **Discoverability** — Frontmatter `name` matches the directory. `description` starts with an action verb, states the capability, and includes clear “Use when …” triggers. Audience can tell when *not* to use it.
2. **Right plugin / audience** — Placement matches the domain (e.g. design workflow vs research vs PatternFly). Workshop vs consumer expectations are clear.
3. **Outcomes over implementation** — Instructions describe what to accomplish, not step-by-step tool trivia the model already knows.
4. **Clear inputs and outputs** — Required vs optional inputs; what to ask when something is missing; concrete output shape.
5. **Tool-agnostic** — Works across assistants; avoids locking guidance to one product name or proprietary API unless unavoidable (then say “if available”).
6. **Safe defaults** — No hardcoded secrets; no instructions to skip verification or exfiltrate data; side effects called out (`disable-model-invocation` when needed).
7. **Right size** — Prefer a focused `SKILL.md`; push long catalogs into `references/`. Critical rules are not buried mid-file.
8. **Discriminating value** — Does something the base model would not do well alone. Evals (when present) target that unique contribution.
9. **Related skills** — Points to adjacent skills instead of duplicating them; boundaries are explicit.
10. **Runnable path** — Sample invocation or example prompt exists so reviewers can try it.

## Common issues to flag

| Observation | Typical type |
|-------------|--------------|
| Weak or keyword-stuffed description | Major |
| Missing “ask when input absent” behavior | Major |
| Duplicates another skill without stating the boundary | Major |
| Tool-specific wording that breaks portability | Minor / Major |
| No output template or success criteria | Major |
| Huge undivided SKILL.md with critical rules in the middle | Minor / Major |
| No evals on a consumer-facing skill headed to `1.0.0` | Minor (or Major if claiming ready) |
| Secrets, force-flags, or unsafe script patterns | Blocker |

## Presenter checklist (skills)

- Problem the skill solves and who it is for
- Path to `SKILL.md` (and key references)
- Sample prompt that should trigger it
- Focus questions (e.g. “Is the description discoverable?”, “Are modes clear?”)
- Out of scope (e.g. “Don’t bikeshed naming unless it’s confusing”)
