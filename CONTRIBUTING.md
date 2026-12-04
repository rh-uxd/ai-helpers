# Contributing to UXD AI Helpers

We welcome contributions of new skills, agents, plugins, and documentation.

Plugins have marketplace manifests:
- **Claude Code**: `.claude-plugin/marketplace.json`
- **Codex**: `.agents/plugins/marketplace.json` (also supports the Claude-compatible catalog)
- **Cursor**: `.cursor-plugin/marketplace.json`

Codex does not require Claude Code to be installed — it reads the marketplace independently.

Individual plugins should remain portable and tool-agnostic.

For platform behavior, see the [Claude Code plugin docs](https://code.claude.com/docs/en/plugins), [Cursor plugin docs](https://cursor.com/docs/plugins), and [OpenAI plugin docs](https://developers.openai.com/plugins/build/plugins).

## Choose Your Path

| I want to... | Go here |
|---|---|
| **Contribute a PatternFly skill** (component dev, design tokens, migration, a11y) | [PatternFly contributions](#patternfly-contributions) |
| **Contribute a UXD skill** (internal team tooling) | [UXD contributions](#uxd-contributions) |
| **Report a bug or request a feature** | [Open an issue](../../issues/new/choose) |

### PatternFly contributions

PatternFly skills live under `plugins/patternfly/` and use the `pf-` prefix. You don't need to understand UXD tooling to contribute.

**Quick start:**

1. Fork and clone this repo
2. Create your skill: `make scaffold PLUGIN=pf-react SKILL=pf-my-skill`
3. Edit the generated `SKILL.md` — see [CONTRIBUTING-SKILLS.md](CONTRIBUTING-SKILLS.md) for the full guide
4. Test locally: invoke `/pf-react:pf-my-skill` on a real scenario
5. Run `make validate` to check manifests, skills, agents, and eval configuration
6. Open a pull request

PRs are reviewed by the plugin's code owner (see [CODEOWNERS](.github/CODEOWNERS)). See [GOVERNANCE.md](GOVERNANCE.md) for the review process.

Not sure what to build? Look for issues labeled [`good first issue`](../../labels/good%20first%20issue) + [`area/patternfly`](../../labels/area%2Fpatternfly).

### UXD contributions

New UXD skills start in `plugins/uxd-workshop/` and use the `uxd-` prefix. Once validated, they graduate to a consumer plugin (`uxd-research`, `uxd-design`, or `uxd-prototype`).

UXD PRs are reviewed by UXD maintainers.

**Quick start:**

1. Fork and clone this repo
2. Check the skill's README for any setup requirements (API tokens, tool access)
3. Create your skill: `make scaffold PLUGIN=uxd-workshop SKILL=uxd-my-skill`
4. Test locally and open a PR

## How this marketplace is organized

Plugins organize skills, workflows, and agents by domain. See the [full plugin table](CONTRIBUTING-SKILLS.md#step-5-pick-the-right-plugin) for what each plugin does and example skills.

### Skills

A skill gives the assistant reusable instructions for a specific task, such as turning a design into an implementation handoff. Its `skills/<skill>/SKILL.md` describes when to use it, what steps to follow, and what result to produce.

### Agents

An agent gives the assistant a specialized role. Its `agents/<agent>.md` defines how it uses domain knowledge to make judgments or route requests. For example, the UXD assist agent uses the user's task and context to find the relevant UXD skills.

### Workflows

A workflow is a templated sequence of skills that can guide an agent through a multi-part task. It suggests which skills to use, how to pass artifacts between stages, and how to review the overall result.

## Adding a skill

Create a `SKILL.md` file in a directory under the appropriate plugin:

```
plugins/<plugin-name>/skills/<your-skill>/SKILL.md
```

Not sure where it belongs? Put it in the workshop that matches your domain:
- **UXD skills** → `uxd-workshop` (use `uxd-` prefix)
- **PatternFly skills** → `pf-workshop` (use `pf-` prefix)

See [CONTRIBUTING-SKILLS.md](CONTRIBUTING-SKILLS.md) for a full walkthrough of skill structure and naming.

Open a pull request against `main`.

## Creating a new plugin

When you have a cluster of related skills that serve a clear audience or workflow, it's time for a new plugin.

### When to create one

- You have 2+ skills that share a clear theme
- You can name the plugin in one or two words that describe what it helps people do
- The skills don't fit naturally into an existing plugin

If you can't name it clearly, it probably doesn't need to be its own plugin yet — keep the skills in the appropriate workshop.

### How to create one

1. Create the directory structure:

```
plugins/<plugin-name>/
├── .claude-plugin/
│   └── plugin.json
├── .cursor-plugin/
│   └── plugin.json
├── skills/
└── agents/
```

2. Create matching `plugin.json` manifests in both `.claude-plugin/` and `.cursor-plugin/`. Marketplace catalogs are maintained separately for each platform.

```json
{
  "name": "<plugin-name>",
  "description": "<what this plugin helps people do>",
  "author": {
    "name": "UXD Team"
  },
  "repository": "https://github.com/rh-uxd/ai-helpers"
}
```

3. Add the plugin to the applicable marketplace configs:
    - `.claude-plugin/marketplace.json`
    - `.agents/plugins/marketplace.json`
    - `.cursor-plugin/marketplace.json`

   Codex does not apply Claude's `dependencies`. The Codex `patternfly` entry groups the existing consumer skill directories through its Codex-specific manifest instead of listing each skill subplugin; update its skill roots when the PatternFly bundle changes. `pf-assist` remains a separate agent entry. Cursor lists the subplugins individually.
4. Move the relevant skills from the workshop into the new plugin
5. Open a pull request

### How to organize plugins

There are three common approaches — you can mix them:

| Approach | Example plugins | Good for |
|----------|----------------|----------|
| **Persona** — who uses it | `developer`, `designer`, `researcher` | Clear when skills map to one role |
| **Workflow** — what process it supports | `sprint-ops`, `design-review` | Cross-role processes |
| **Capability** — what it does | `accessibility`, `prototyping` | Skills used by multiple roles |

The test: can someone look at the plugin name and know whether their skill belongs there? If not, the boundary is wrong.

### Plugin naming standard

Plugin names must tell a user exactly what the plugin helps them do. A user browsing the marketplace should understand what they're installing without clicking through. See [CONTRIBUTING-SKILLS.md](CONTRIBUTING-SKILLS.md#plugin-naming-standard) for naming examples and guidelines.

### Skill lifecycle

```mermaid
flowchart TD
    A[Idea] --> B[Create skill locally]
    B --> C[Test on real scenarios]
    C --> D[Submit PR to workshop]
    D --> E[Workshop plugin]
    E --> F{Graduation criteria met?}
    F -->|Yes| G[Open graduation PR]
    F -->|No| E
    G --> H[Maintainer review + merge]
    H --> I[Consumer plugin]
    I -.->|Demotion| E
```

Skills start as local prototypes and graduate through a workshop to a consumer plugin. Each stage below covers a step in this lifecycle.

### Graduation from the workshop

Skills start in a workshop plugin (`uxd-workshop` or `pf-workshop`). When a skill is validated and ready for a broader audience, it graduates to a consumer plugin.

#### Graduation criteria

A skill graduates when all of the following are true:

- [ ] In the workshop for ≥2 weeks with real usage
- [ ] Passes eval on representative inputs
- [ ] Passes the [quality checklist](#quality-checklist)
- [ ] Graduation PR approved by a maintainer

#### Graduation flow

```mermaid
graph LR
    A[Workshop skill] --> B[Usage + feedback]
    B --> C{Eval passes?}
    C -->|Yes| D[Open graduation PR]
    C -->|No| B
    D --> E[Maintainer review]
    E --> F[Merge + CI updates PLUGINS.md]
```

#### What a graduation PR looks like

1. Create the consumer plugin directory and manifests (if it's the first skill in that plugin)
2. Move the skill directory from `plugins/<workshop>/skills/<skill>/` to `plugins/<consumer-plugin>/skills/<skill>/`
3. Add the new plugin to the marketplace configs
4. Update hand-written skill-to-plugin examples if they name the moved skill (for example the naming table in `CONTRIBUTING-SKILLS.md`). Leave generated docs alone — see below.
5. Describe the plugin by its actual contents. Do not list skills that are still in the workshop.
6. Keep the prefix examples in this file generic (one PatternFly line, one UXD workshop line). Do not add a new prefix bullet for the consumer plugin.
7. Open a pull request.

   Do **not**:
   - Run `scripts/generate-plugins-md.sh` or `make docs`.
   - Hand-edit `PLUGINS.md`, the README plugin table or badge counts, the CONTRIBUTING-SKILLS plugin table, or per-plugin READMEs.

   CI regenerates those files on merge to `main`.

#### Demotion

Skills can move back to a workshop if quality degrades, scope changes, or the consumer plugin is restructured. Same PR process in reverse.

## Adding Documentation

1. Add markdown files under `docs/` following the existing directory structure
2. Update `docs/README.md` (table of contents) to link to your new content

## Submitting Changes

### PR lifecycle

```mermaid
graph LR
    A[Create branch] --> B[Write skill]
    B --> C[Test locally]
    C --> D[Open PR]
    D --> E[Skillsaw + CodeRabbit]
    E --> F[Human review]
    F --> G[Merge to main]
    G --> H[CI updates PLUGINS.md]
```

1. Fork the repository
2. Create a feature branch from `main`
3. Add your skill, agent, or plugin changes
4. Test locally — invoke the skill on a real scenario and verify the output
5. Open a pull request against `main`
6. Skillsaw lints content quality (advisory); CodeRabbit reviews structure and security
7. A maintainer reviews for intent and quality
8. On merge, CI regenerates:
   - `PLUGINS.md`
   - The README plugin table and badge counts
   - The CONTRIBUTING-SKILLS plugin table
   - Per-plugin READMEs

   Do not include those generated changes in the PR.

### Quality checklist

Before opening your PR, verify:

- [ ] Skill name uses the correct prefix (`uxd-` for UXD skills, `pf-` for PF skills)
- [ ] Frontmatter has `name` and `description` (`name` matches the directory name)
- [ ] Description follows the [formula](CONTRIBUTING-SKILLS.md#writing-descriptions): `[Action verb] [what it does]. [Use when + triggers.]`
- [ ] Tool-agnostic — no client-specific references
- [ ] Under 500 lines (shorter is better)
- [ ] Tested locally on a real scenario
- [ ] If new plugin: `.claude-plugin/` and `.cursor-plugin/` manifests are identical
- [ ] Consumer-facing skills have an eval colocated at `skills/<skill-name>/eval/`
- [ ] Did not edit auto-generated docs (`PLUGINS.md`, README plugin table/badges, CONTRIBUTING-SKILLS plugin table, per-plugin READMEs)
- [ ] `make lint` passes locally (optional — CI runs it automatically)

## Your first contribution

New to AI skills? Start with the [Choose Your Path](#choose-your-path) section above — it routes you to the right guide for your domain.

**Designer or researcher?** The [Quickstart guide](QUICKSTART.md) covers everything you need — no developer tooling required.

Not sure what to build? Look for issues labeled [`good first issue`](../../labels/good%20first%20issue), or see the [skill ideas table](CONTRIBUTING-SKILLS.md#skill-ideas-to-get-you-started) for inspiration.

## FAQ

See [FAQ.md](FAQ.md) for answers to common questions — especially if you're a PatternFly contributor new to this repo.

## Guidelines

- Use kebab-case for directory and file names
- Include clear descriptions in all frontmatter
- Test your skills locally before submitting
- Keep documentation concise and AI-friendly
- Don't hardcode a `model:` in agent frontmatter — it forces all users onto one model, overriding their preference
- Keep skills concise — shorter skills consume fewer tokens per invocation. Avoid unnecessary file reads, redundant instructions, and verbose output formatting.
- Consumer-facing skills are expected to have an eval — see [CONTRIBUTING-SKILLS.md](CONTRIBUTING-SKILLS.md#evals) for details

## Code review

PRs are reviewed by CodeRabbit (automated) and a human maintainer. See [GOVERNANCE.md](GOVERNANCE.md) for the full review process.
