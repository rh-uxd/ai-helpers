# Fullsend configuration

This repository configures Fullsend's built-in agents (`triage`, `code`,
`review`) and a custom `prototype` agent for UX prototype generation.

## What is configured

### Built-in agents (configured defaults)

- `harness/triage.yaml` limits Jira dispatch to `repo:rh-uxd/ai-helpers` label
  plus `ready-to-triage` or `/fs-triage`.
- `harness/code.yaml` limits Jira code dispatch to the same repository label
  plus `ready-to-code` or `/fs-code`.
- `harness/review.yaml` uses the review harness tagged for the pinned release.
- `skills/ai-helpers-review/` adds repo-specific contribution and architecture
  context to the review agent.

### Custom prototype agent

- `agents/prototype.md` - agent prompt that generates PatternFly prototypes
  from feature descriptions. Fetches the `uxd-prototype-create` skill at
  runtime from a pinned tag.
- `harness/prototype.yaml` - custom harness (no `base:` chain). Gemini Flash
  on Vertex AI, coder role, `/fs-prototype` slash command trigger.
- `scripts/pre-prototype.sh` - preflight gate that validates issue context
  (3-signal check) and handles close-and-replace for re-runs.
- `scripts/post-prototype.sh` - generated from upstream `post-code.src.sh`.
- `scripts/validate-prototype-output.sh` - validation loop script.
- `schemas/prototype-result.schema.json` - structured output validation.
- `skills/prototype-context/SKILL.md` - sandbox adapter for autonomous mode.
- `eval/prototype/cases/` - 3 eval cases.
- `docs/prototype.md` - user-facing documentation.

### Shared

- `config.yaml` enables hosted roles and selects agents on the Pi runtime.
- `lock.yaml` pins harness dependencies.
- `env/` - Vertex AI and SSL credential references for the sandbox.

The local review skill uses `AGENTS.md`, `CONTRIBUTING.md`,
`CONTRIBUTING-SKILLS.md`, and other repository source-of-truth documents when
they apply to the changed files. It should report only actionable findings
supported by changed-file evidence and should not duplicate deterministic CI,
lint, security, ownership, or review-bot checks.

## Credentials and permissions

The workflow supplies `FULLSEND_GCP_PROJECT_ID` and
`FULLSEND_GCP_WIF_PROVIDER` from protected GitHub secrets. Do not add secret
values or GitHub Actions expressions to `config.yaml`.

Jira credentials and the UIE-managed GCP identity are supplied through
protected GitHub Actions secrets and variables. Do not add their values to
repository files. This configuration does not grant Fullsend cross-repository
issue-creation targets.

## Maintainer notes

- `.github/workflows/fullsend.yaml` and `prioritize.yml` are managed by
  Fullsend; do not edit them directly.
- Keep `FULLSEND_JIRA_POLL_ENABLED` unset or false until the manual triage and
  code validation runs prove candidate selection, dispatch, and harness
  execution.
- Jira `retro` and `prioritize` are not part of this onboarding path.
- Keep the local review skill aligned with changes to contribution and
  governance documents.
- The Fullsend runtime, upstream harnesses, and lockfile are pinned as a
  compatible set at v0.59.0. Upgrade them together using Fullsend's setup
  command.
- Regenerate the lockfile with
  `fullsend lock --all --update --fullsend-dir .fullsend` as part of that
  deliberate upgrade.
- Fullsend findings are advisory. Whether the review is a required merge check
  is controlled by repository branch protection.
