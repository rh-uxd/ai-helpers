# UXD Research Plugin

This directory contains the `uxd-research` plugin for rh-uxd/ai-helpers. It includes UXD research methodologies and competitive analysis tools.

## Skills in this plugin

- **uxd-competitive-analysis** — Conduct structured competitive UX analysis across four research lenses (internal signals, external reviews, product documentation, issue tracking).

## Before submitting a PR

1. This plugin is not yet registered in the rh-uxd/ai-helpers repo. When you're ready to contribute:
   - Copy the `uxd-workshop/` directory into `plugins/` in the main repo
   - Ensure the directory structure matches rh-uxd/ai-helpers conventions (see CONFORMANCE-REPORT.md in the parent directory)
   - Run any linting scripts specified in the rh-uxd/ai-helpers CONTRIBUTING-SKILLS.md

2. The skill is at **version 0.1.0** (draft). It will reach 1.0.0 after:
   - Team review and feedback on the methodology
   - Eval fixtures passing consistently
   - Integration tests with real competitive analyses

3. See `CONFORMANCE-REPORT.md` in the parent directory for a full checklist of standards conformance.

## Running the skill locally

```bash
# The skill is symlinked at ~/.claude/skills/uxd-competitive-analysis.md
# Invoke it in Claude Code with:
# "Run a competitive analysis of [competitor] focused on [problem area]"
```

## Questions?

Refer to `skills/uxd-competitive-analysis/SKILL.md` for full skill documentation and `references/source-quality-framework.md` for the research methodology.
