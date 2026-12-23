---
name: uxd-feedback
version: 0.1.0
description: >-
  Collect and route feedback about UXD skills, workflows, plugins, or tools.
  Use when someone wants to share feedback directly or a workflow offers an
  optional feedback handoff.
disable-model-invocation: true
audience: "People sharing feedback about UXD workflows, skills, plugins, or tools"
inputs: "The feedback and any workflow, phase, check, tool, or version context already provided"
outputs: "A user-confirmed submission, a self-service form handoff, or a copyable feedback draft"
---

# UXD Feedback

Collect feedback and help the user choose where it goes. Workflows own when
to offer feedback; the user's answer authorizes no other workflow action.

## Resolve context

Reuse information already provided, including a short blocker description
or completion summary passed by a workflow. Let the user correct the suggested
workflow, phase, check, tool, or version. Do not restart or alter the workflow.

For internal destinations, use established Red Hat project context, not
repository ownership. Work scoped to a Red Hat product (for example,
OpenShift AI) qualifies even in a personal repo. For explicitly external
work or unknown Red Hat context, offer a generic draft instead of an internal
route.

Follow the workflow's feedback instructions. If it or the user already chose
an available destination, skip the menu.

## Gather only what's needed

Ask for missing information needed by the selected destination. For a Jira draft or issue, collect:

- A short title
- What the person was trying to do
- What happened, what worked, or what would help

Tool/version and a shareable example link are optional. Include only information the user approves; avoid credentials, private data, and unnecessary personal or customer details. A user choosing a self-service form can open it without completing this intake.

## Offer available destinations

For a Red Hat UXD Skills RFE, use the Jira intake route:
`redhat.atlassian.net`, project `UXDOPS`, issue type **Story**, parent epic
[UXDOPS-3441](https://redhat.atlassian.net/browse/UXDOPS-3441), label
`uxd-skills-intake`, and component `uxd-ai-helpers`. The intake is triaged
through the parent epic. Do not assume direct issue creation sends a
notification; confirm any notification separately and state when none is
being sent. Verify the route and Reporter before previewing any submission.

For other direct Jira routes, use team-approved settings provided in the
session or its trusted workspace configuration and verify them with the
authenticated connector.
For Jira, the settings identify the site, project, issue type, component,
parent epic, and workflow owner or working-group notification route.
Do not guess missing settings from
issue keys, project names, or prior conversations. If a route can't be verified,
offer a copyable draft and any independently verified manual option.
If the user requests live submission and a missing setting is the only blocker,
ask for the approved setting and verify it before previewing a write.
For an unconfigured Jira draft, include only the title and approved description.
Omit unverified Jira fields such as project, issue type, Reporter, component,
and parent. Respect a draft-only request without offering to submit it again.

Offer only available, relevant choices:

- **Open a Jira ticket for the UXD working group.** Identify the configured
  workflow owner or working group to be notified.
- **Slack (Red Hat only).** For general feedback without a ticket, post in
  **#uxd-assistant**. To create a UXDOPS ticket, type `/` in
  **#uxd-ai-experiments** and submit **UXD Skills feedback**.
  Provide a draft on request.
- **Feedback form.** Share the workflow's configured label and responder
  link, never an editor link. Only describe verified routing.
- **Skip.** End without a write.

Use the harness's native question interface when available. When asking which
workflow, skill, or tool this is about, offer likely choices from the session
and the harness's own custom-answer option. If it has none, offer **Other** and
ask for the text separately. If the question interface is unavailable in the
current mode or the client reports it cannot display the question, use
numbered chat choices and accept a typed answer. If the user dismisses or
cancels the question, or chooses Skip, end without a write. In a
non-interactive run, give the available manual options or a draft and stop.

## Verify and confirm before any write

Before offering live Jira creation, verify the authenticated tenant, create project, issue type, required fields, permissions, and any promised notification using current metadata and the approved routing configuration. Confirm that the issue can identify the submitter as **Reporter**; do not silently use the assistant or integration identity instead. Verify that the configured component, parent epic, and label can be set for the target project and issue type. An expected mapping or prior example is not proof of current configuration.

If the destination, a required field or permission, the Reporter mapping, or a promised notification path cannot be verified, do not write to it. Provide a draft and explain the specific gap. Do not substitute another project, identity, channel, or destination.

For each live write, show the exact content and destination first and wait for explicit user confirmation. The Jira preview must also show the verified tenant/project, issue type, Reporter, any configured component, parent epic, and label, and whether anyone will be notified. A user's choice of destination is not confirmation of the displayed payload.

## Complete and report

After a Jira create, read the issue back and verify the saved content and routing fields, including Reporter. Report the issue link and whether the configured owner or group was notified. Prefer a verified existing notification rule; if a separate notification is needed, name its destination in the preview and send it only after issue readback and user confirmation.

If a write times out or its outcome is unclear, search for the result before retrying. If it remains uncertain, report that and stop. If issue creation succeeded but a separately confirmed notification failed, keep the issue and retry only that notification. Never create a duplicate issue to recover a notification failure.

Users submit forms and Slack feedback themselves. Label drafts
**not submitted**. Only report verified delivery or notifications.
