# UXD AI Helpers

[![License](https://img.shields.io/github/license/rh-uxd/ai-helpers)](./LICENSE)
[![PRs Welcome](https://img.shields.io/badge/PRs-welcome-brightgreen.svg)](./CONTRIBUTING.md)
[![Plugins](https://img.shields.io/badge/plugins-15-blueviolet)](./PLUGINS.md)
[![Skills](https://img.shields.io/badge/skills-80-blue)](./PLUGINS.md)
[![Agents](https://img.shields.io/badge/agents-9-teal)](./PLUGINS.md)
[![skillsaw grade](https://img.shields.io/endpoint?url=https%3A%2F%2Fraw.githubusercontent.com%2Frh-uxd%2Fai-helpers%2Fmain%2F.skillsaw-badge.json)](https://github.com/rh-uxd/ai-helpers/blob/main/.skillsaw-baseline.json)

AI skills for PatternFly and UXD teams — component development, design, accessibility, and migration. Skills are available in **Claude Code**, **Cursor**, and **Codex** (desktop app and CLI). Claude Code installs the `patternfly` dependency bundle; Codex groups its skills in a single `patternfly` plugin.

Official setup docs: [Claude Code plugins](https://code.claude.com/docs/en/plugins), [Cursor plugins](https://cursor.com/docs/plugins), [OpenAI plugins and local marketplaces](https://developers.openai.com/plugins/build/plugins), and [Codex CLI](https://developers.openai.com/codex/cli/).

> **Marketplace catalogs:** Codex uses `.agents/plugins/marketplace.json`, Claude Code uses `.claude-plugin/marketplace.json`, and Cursor uses `.cursor-plugin/marketplace.json`. Codex also supports the Claude-compatible catalog and does not require Claude Code to be installed.

<p align="center">
  <img src="assets/install-plugins-terminal.gif" alt="Browsing and installing plugins interactively in Claude Code" width="600">
</p>

## Quick Start

### Claude Code

Add the marketplace and install the `patternfly` meta-plugin — it auto-installs all PatternFly sub-plugins in one step:

```bash
# Add the marketplace (one time)
claude plugins marketplace add rh-uxd/ai-helpers

# Install everything PatternFly (React, design guide, audit, migration, and MCP)
claude plugins install patternfly@uxd-ai-helpers
```

That's it — all PatternFly skills are now available as slash commands:

```
/pf-react:pf-test-gen          # Generate unit tests for a React component
/pf-design-guide:pf-ai-guide   # Get AI experience design guidance
/pf-design-audit:pf-color-scan # Scan for hardcoded colors that should be tokens
```

<details>
<summary>See the install flow</summary>

<br>

![Installing the marketplace and patternfly plugin via CLI](assets/install-marketplace-cli.gif)

</details>

**Individual plugins:** Install only what you need (e.g., `claude plugins install pf-react@uxd-ai-helpers`). Don't install both `patternfly` and individual sub-plugins — `patternfly` already includes them.

Enable auto-update to receive new skills as they're merged:

`/plugin` → Marketplaces → enable auto-update

### Cursor

Cursor uses its own `.cursor-plugin/marketplace.json` format and does not currently read this repository's `.claude-plugin/marketplace.json`. It also does not support the `dependencies` feature that powers the `patternfly` meta-plugin, so install plugins individually. Add the marketplace in **Settings → Marketplace**, then install the ones you need — see the [Plugins](#plugins) table below for the full list.

<details>
<summary>See it in action</summary>

<br>

![Browsing the marketplace and adding a plugin in Cursor](assets/browse-marketplace-desktop.gif)

</details>

After installing, skills work the same way — slash commands in any project:

```
/pf-react:pf-test-gen          # Generate unit tests for a React component
/pf-design-audit:pf-color-scan # Scan for hardcoded colors that should be tokens
```

> **Note:** Install `pf-mcp` separately for MCP server access. See the [FAQ](FAQ.md#how-do-i-test-a-skill-without-the-patternfly-mcp-server) for setup.

### Codex app (UI)

Open this repository in the Codex desktop app, or add `rh-uxd/ai-helpers` from **Plugins** → **Add** → **Add plugin marketplace**. Use `main` as the Git ref and leave **Sparse paths** blank so the plugin directories are included. Open the **Plugins Directory**, choose `uxd-ai-helpers`, and install the plugins you need.

Install `patternfly` for the grouped PatternFly skills. Codex does not install Claude's plugin dependencies; the PatternFly MCP server is a separate user install. If a plugin fails to load because its path does not exist, check that the configured marketplace includes `plugins/`; a sparse checkout containing only the catalog cannot load the plugin folders. See the [OpenAI plugin documentation](https://developers.openai.com/plugins/build/plugins) for local marketplace details.

### Codex CLI

#### Using Claude Code too

Keep the existing Claude Code setup, then add the marketplace to Codex:

```bash
claude plugins marketplace add rh-uxd/ai-helpers
codex plugin marketplace add rh-uxd/ai-helpers
```

Install a plugin in either tool:

```bash
claude plugins install uxd-research@uxd-ai-helpers
codex plugin add uxd-research@uxd-ai-helpers
```

#### Codex only

Claude Code is not required. Install Codex CLI for macOS or Linux, start it, and sign in:

```bash
curl -fsSL https://chatgpt.com/codex/install.sh | sh
codex
```

Then add the marketplace and install a plugin:

```bash
# Add the marketplace (one time; omit --sparse for a full checkout)
codex plugin marketplace add rh-uxd/ai-helpers

codex plugin list --marketplace uxd-ai-helpers --available
codex plugin add uxd-research@uxd-ai-helpers
```

Codex does not need Claude Code installed or configured. Install `patternfly` for the grouped PatternFly skills; the PatternFly MCP server is a separate user install. To refresh a configured Git marketplace, run `codex plugin marketplace upgrade uxd-ai-helpers`; check the result and open a new session to verify the skills you need. If you use sparse paths, include `.agents/plugins` and `plugins` (and `.claude-plugin` for Claude compatibility). A refresh of a catalog that excludes plugin folders does not fix the missing paths. See the [Codex CLI docs](https://developers.openai.com/codex/cli/) for other platforms. OpenCode is not covered here yet.

### Use a skill in Codex

Start a new Codex chat after installing the plugin. Type `$` and part of a skill name, such as `$pf-a11y-`, then select a result from the picker. Add your task after the selection, for example, “Review this page for accessibility.” In the CLI, `/skills` also opens the skill picker.

![Codex skill picker showing PatternFly accessibility skills after typing $pf-a11y-](assets/codex-patternfly-skill-picker.png)

*Example after setting up the marketplace in Codex desktop. The picker and available skills may vary with your Codex version, installed plugins, and personal configuration.*

The screenshot shows an example permission setting; **Full access is not required** to select a skill. Choose permissions appropriate for your task.

If a skill is missing, check that its plugin is installed and enabled, and that you are using the intended marketplace source. Start a new chat; if the skill still does not appear after an update, restart Codex. A marketplace listing alone does not confirm that an installed plugin has received an update.

## Plugins

<!-- BEGIN PLUGIN TABLE -->
<table>
<tr><th>Plugin</th><th>Description</th></tr>
<tr><td nowrap><b>patternfly</b></td><td>Everything you need for PatternFly development — React components, design guidance, migration, and MCP docs</td></tr>
<tr><td nowrap><b>uxd-a11y</b></td><td>Modular accessibility design review, source audit, runtime review, and test generation for native, custom, and PatternFly interfaces.</td></tr>
<tr><td nowrap><b>uxd-assist</b></td><td>UXD skill routing — discover the right skills for research, design review, and prototyping workflows</td></tr>
<tr><td nowrap><b>uxd-design</b></td><td>UX design workflow — Figma context, design evaluation, and implementation handoff</td></tr>
<tr><td nowrap><b>uxd-prototype</b></td><td>Create UX prototypes from Jira tickets, Figma designs, or feature descriptions</td></tr>
<tr><td nowrap><b>uxd-research</b></td><td>UX research pipeline — heuristic evaluation, usability testing, research methodology</td></tr>
<tr><td nowrap><b>uxd-workshop</b></td><td>UXD skill incubator — new skills start here before graduating to consumer plugins</td></tr>
<tr><td nowrap><b>pf-a11y</b></td><td>Accessibility auditing, reporting, and documentation</td></tr>
<tr><td nowrap><b>pf-assist</b></td><td>PatternFly skill routing — maps project signals to the right PF sub-skills for compliance, migration, and design audits</td></tr>
<tr><td nowrap><b>pf-code-review</b></td><td>Code review and quality — adversarial review, security patterns</td></tr>
<tr><td nowrap><b>pf-design-audit</b></td><td>Design audit — validate existing code and designs against PatternFly standards</td></tr>
<tr><td nowrap><b>pf-design-guide</b></td><td>Design guide — component selection, interaction patterns, AI experience patterns, Figma design creation</td></tr>
<tr><td nowrap><b>pf-migration</b></td><td>PF version migration — breaking change detection, class scanning, upgrade planning</td></tr>
<tr><td nowrap><b>pf-react</b></td><td>React component development — coding standards, testing, and structure</td></tr>
<tr><td nowrap><b>pf-workshop</b></td><td>PatternFly team tools and skill incubation — issue triage, release management, codebase auditing, new skill development</td></tr>
</table>
<!-- END PLUGIN TABLE -->

See [PLUGINS.md](PLUGINS.md) for the full list of skills, agents, and usage details.

## Recommended Workflows

Start with the skill that matches the artifact or decision in front of you:

| If you need to... | Start with | What it delivers |
|---|---|---|
| Frame a feature before design or development | `uxd-discovery` | A focused brief with the problem, users, decisions, constraints, and success measures. |
| Explore a design, screenshot, or mockup | `uxd-evaluate-design-heuristics` | A structured critique of accessibility, hierarchy, content, and state coverage. |
| Build an interactive concept | `uxd-prototype-create` | A runnable prototype with user journeys, scenarios, and reusable artifacts. |
| Validate a prototype against a ticket | `uxd-prototype-evaluate` | Acceptance-criteria results and persona-based usability evidence. |
| Prepare a design for implementation | `uxd-design-handoff` | Components, interaction states, decisions, and testable acceptance criteria. |
| Review PatternFly code before merging | `pf-review` | A consolidated check for PatternFly structure, imports, tokens, migration, and security issues. |
| Check accessibility in a PatternFly interface | `pf-a11y-audit` | WCAG and ARIA findings with evidence and remediation guidance. |

Use the [skill discovery matrix](PLUGINS.md#skill-discovery-matrix) to compare audience, inputs, outputs, and relative prompt footprint. These skills support judgment, not judgment replacement: use them to prepare or extend human review when the work involves product decisions, sensitive research, or high-impact user experiences.

## How It Works

1. You add this repo as a **marketplace** in Claude Code, Cursor, or Codex
2. You install plugins — on Claude Code, `patternfly` auto-installs all PF sub-plugins; on Cursor and Codex, install PF plugins individually
3. Skills become available as `/<plugin>:<skill>` slash commands in any project

## Repository Structure

```
├── .claude-plugin/         # Claude Code marketplace config
├── .cursor-plugin/         # Cursor marketplace config
├── plugins/
│   ├── uxd-prototype/      # Create UX prototypes from Jira, Figma, or feature descriptions
│   │   └── skills/
│   │       └── uxd-prototype-create/  # Create or refine a prototype from a ticket, design, or idea
│   ├── uxd-workshop/       # UXD incubator — new and experimental UXD skills
│   └── patternfly/         # PatternFly meta-plugin + sub-plugins
│       ├── agents/            # pf-assist routing agent
│       ├── pf-react/          # React development — testing, structure, coding standards
│       ├── pf-design-guide/   # Design guidance — component selection, AI patterns
│       ├── pf-design-audit/   # Design auditing — token checks, color scanning
│       ├── pf-migration/      # PF version migration tools
│       ├── pf-workshop/       # PF team tools and skill incubation
│       └── pf-mcp/            # MCP server integration
├── scripts/                # Automation (doc generation, scaffolding, validation)
├── CONTRIBUTING.md         # How to contribute
└── CONTRIBUTING-SKILLS.md  # Step-by-step skill creation guide
```

## PatternFly MCP Server

The [PatternFly MCP server](https://github.com/patternfly/patternfly-mcp) gives AI tools access to component documentation, prop schemas, and design guidelines. On Claude Code, `pf-mcp` is included automatically when you install `patternfly`. On Cursor and Codex CLI, install `pf-mcp` separately.

## Contributing

See [CONTRIBUTING.md](CONTRIBUTING.md) for the contribution workflow and [CONTRIBUTING-SKILLS.md](CONTRIBUTING-SKILLS.md) for a step-by-step guide to creating skills.

## CI/CD

Every pull request runs through automated quality gates:

| Gate | What it checks |
|------|---------------|
| **Validate** | Manifest consistency and skill frontmatter integrity |
| **Secret scan** | Internal URLs and potential credentials in tracked files |
| **Link check** | Broken internal markdown links |
| **Boundary check** | PF skills don't reference UXD internals and vice versa |
| **CodeRabbit** | Automated review — structure, security patterns, best practices |

## License

[MIT](./LICENSE)
