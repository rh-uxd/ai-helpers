# Testing the consistency review

From this skill directory, run `python3 -B -m unittest discover -s tests -v`
with Python 3.10+ and Git. Tests use a disposable repository, including an
uncommitted edit, changed head, and separate old/new lines.

From the marketplace root, point Agent Eval Harness `/eval-run --config`
at `plugins/uxd-workshop/skills/uxd-consistency-review/eval/eval.yaml`.
Use the configured Codex runner with `gpt-6.1-terra`. This requires a
configured model login and a harness supporting shared `workspace.files`.
The cases use staged instructions and synthetic inputs. Score the final
assistant message, not progress events. Inspect the designer response for
priority and clarity; the automated check only tests length and key details.

The excerpt tests do not test retrieval. In a host with the relevant readers,
also run these release checks:

1. **Web:** compare “Your search did not yield any results” with the
   [PatternFly empty state guide](https://www.patternfly.org/components/empty-state/design-guidelines/).
   Check the live No results section and its Do/Don't columns against the
   citation. If the page changed, follow the current page.
2. **PDF:** export a two-page guide with a required rule on page two. Repeat
   with that page rasterized. Verify page number, quote and strength of the
   requirement; unreadable content should produce a gap.
3. **Mixed access:** add a sign-in-only source. Without access, expect no
   claims about its contents. With authorized access, verify the link and
   section against the page and check product scope before applying the rule.
