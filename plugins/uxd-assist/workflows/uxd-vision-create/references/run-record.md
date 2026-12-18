# Explore run record

Use this as `run.md` once the user agrees to the plan. List every stage in
workflow order, including ones the plan skips. Update the record as each
stage finishes. Leave out optional details that do not apply.

```markdown
# Explore — <user and problem in a few words>

## Stages

- **Problem brief — <status>.** <what happened or why not; link to the brief>
  - <UTC timing> · <skill and version> · <who reviewed it, their discipline, and their decision>
- **Journey map — <status>.** <what happened or why not; link to the board or canvas and the research coverage handoff>
  - <UTC timing> · <skill and version> · <who reviewed it, their discipline, and their decision>
- **Storyboard and narrative — <status>.** <what happened or why not; link to the storyboard and final narrative>
  - <UTC timing> · <skill and version> · <who reviewed it, their discipline, and their decision>
- **Prototype — <status>.** <what happened or why not; link to the prototype and its revision>
  - <UTC timing> · <skill and version> · <decision mode, who made the design choices, and their discipline>
- **Review — <status>.** <what the review found, which changes the designer selected, and what was refined>
  - <UTC timing> · <skill and version> · <who reviewed it, their discipline, and their decision>

## Next step

<One next decision, or the decision made, time, next action, owner, and the reviewer's discipline.>

## Scope

- **Problem:** <user, current condition, and desired outcome>
- **Intended use:** <alignment, testing with users, or another stated use>
- **Requester:** <name, when they differ from the operator>
- **Started from:** <existing artifacts reused, or a new effort>
- **Run:** <run ID> · Explore <version> · <ai-helpers revision or `Unknown`> · <plan agreed time>

## Evidence and gaps

- **Research used:** <links to findings cited as [E#], or `None supplied`>
- **Open research gaps:** <the `Research gap:` questions still unanswered>
- **Assumptions carried forward:** <[A#] claims the prototype relies on>

## Details (if needed)

- <Previous run, access gaps, unplanned help, plan changes, or corrections, if any>
```

- **Status:** `Planned` is waiting to run; `Reused — <artifact>` means an
  existing reviewed artifact was used instead of rerunning the stage;
  `Skipped` is a user choice; `Blocked` needs something to proceed. Use
  `Not run` for other unexecuted work. Say why. `Completed` means the stage
  produced its artifact and the team reviewed it, not that the artifact is
  approved.
- **Time:** Use the date and time in UTC. Record when each stage started and
  finished, or when an attempt stopped. A vision effort often spans several
  sessions; record each stage's own timing rather than one span for the run.
  Use `Unknown` for missing times; don't infer them from filenames.
- **Skill:** Use the name and version that actually ran, from the skill's
  frontmatter. Use `Unknown` when a skill has no version or the installed
  version can't be confirmed. For a stage that did not run, say
  `Intended <skill> — not run`.
- **Revisions:** Link each artifact with its revision when it has one. A Miro
  board can't be frozen, so record its URL and when it was read. Note when a
  later stage used a different revision than the one reviewed.
- **Reviews:** Record who reviewed each artifact, their discipline, and what they decided. A
  review records a decision; it is not UXD approval of the vision.
- **Help:** Record any unplanned help from the workflow's build team under
  Details. Planned partner collaboration is part of the workflow and needs no
  note.
- Keep local links relative to `run.md`. Do not store credentials, private
  data, or private reasoning.
