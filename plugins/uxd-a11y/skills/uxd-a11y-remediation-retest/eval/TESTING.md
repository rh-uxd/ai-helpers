# Remediation evaluation and integration

Run the colocated eval configuration using the repository's supported skill-evaluation workflow. Most cases assess supplied-evidence decisions; `local-source-fix` additionally permits isolated edits under its artifact directory. No case establishes live-browser or AT coverage. `make validate` checks structure and configuration, not model behavior.

When adding accessibility checks, interaction patterns, framework/provider guidance, or verification methods to the plugin:

1. Confirm remediation can discover and select the new guidance through its existing supporting skills. Add an explicit conditional link only when that path is insufficient; do not copy the guidance into remediation.
2. Check fix ownership, project/version assumptions, and the method needed to verify resolution. Preserve valid alternatives, pending checks, and source/browser/AT distinctions.
3. Add or update a discriminating case for any new decision remediation must make. Include an uncertain or unsupported configuration when the integration depends on provider APIs.
4. Validate links and eval configuration, then run affected model cases before claiming behavioral verification. Record unexecuted cases and capability gaps honestly.

When the pending content-review, checklist, and tabs PRs merge, check integration against current main. Add dedicated RHDS/PatternFly Elements references to the discovery path when they exist; do not add broken links to planned files. The skill remains explicit-command-only; additional coverage must not enable automatic remediation or broaden edit/publication authorization.
