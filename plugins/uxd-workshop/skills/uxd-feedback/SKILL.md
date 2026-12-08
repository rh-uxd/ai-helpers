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

For feedback about a confirmed workflow, use its configured form if it has one.
For Productize, read **Share feedback** in the installed `uxd-assist` Productize
workflow ([source checkout](../../../uxd-assist/workflows/uxd-productize-review/SKILL.md#share-feedback))
unless the workflow already supplied the label and responder link. Omit the form
option for workflows with no accessible configuration.

For Productize run feedback in a confirmed Red Hat project, use the Productize
form as the single default entry point; do not show the general Jira/Slack/form
destination menu. Carry through the run ID, `run.md` link, prototype PR/MR,
revision, and outcome or blocker when available, so the response can be tied
to the run and change. The responder link is user-facing; never substitute an
owner/editor URL. If the user specifically requests a new check or RFE, use
the verified Jira feedback-ticket route instead and include that same run
context. If routing cannot be verified, provide a clearly labeled Jira draft.
Do not expose the internal Productize form or Jira route when the project is
not confirmed as Red Hat. Offer to help capture a generic feedback draft in
chat instead.

## Gather only what's needed

Ask for missing information needed by the selected destination. For a Jira draft or issue, collect:

- A short title
- What the person was trying to do
- What happened, what worked, or what would help

Tool/version and a shareable example link are optional. Include only information the user approves; avoid credentials, private data, and unnecessary personal or customer details. A user choosing a self-service form can open it without completing this intake.

## Offer available destinations

Use team-approved routing settings provided in the session or its trusted
workspace configuration, then verify them with the authenticated connector.
For Jira, the settings identify the site, project, issue type, component,
parent epic, and workflow owner or working-group notification route. For Slack,
they identify the workspace and channel. Do not guess missing settings from
issue keys, project names, or prior conversations. If a route can't be verified,
offer a copyable draft and any independently verified manual option.
If the user requests live submission and a missing setting is the only blocker,
ask for the approved setting and verify it before previewing a write.
For an unconfigured Jira draft, include only the title and approved description.
Omit unverified Jira fields such as project, issue type, Reporter, component,
and parent. Respect a draft-only request without offering to submit it again.

Offer only choices that are applicable and available, with a clear description of what each does:

- **Open a Jira ticket for the UXD working group.** Identify the configured
  workflow owner or working group to be notified.
- **Post in the configured Slack channel.** Confirm the Red Hat context
  before offering a Red Hat channel. A workflow may suggest a channel for
  manual posting, but use approved settings and verified metadata for live
  posts. If posting is unavailable, provide a copyable message and a channel
  link if verified. A channel post does not create a Jira issue.
- **Open the workflow's feedback form.** Use the configured label and responder
  link. The user submits it directly. Do not claim Jira or notification delivery
  unless the form's routing has been verified.
- **Skip.** End without a write.

Use the host's native question interface when available. When asking which
workflow, skill, or tool this is about, offer likely choices from the session
and the host's own custom-answer option. If it has none, offer **Other** and
ask for the text separately. If the question interface is unavailable in the
current mode or the client reports it cannot display the question, use
numbered chat choices and accept a typed answer. If the user dismisses or
cancels the question, or chooses Skip, end without a write. In a
non-interactive run, give the available manual options or a draft and stop.

## Verify and confirm before any write

Before offering live Jira creation, verify the authenticated tenant, create project, issue type, required fields, permissions, and notification behavior using current metadata and the approved routing configuration. Confirm that the issue can identify the submitter as **Reporter**; do not silently use the assistant or integration identity instead. Apply configured component and parent/epic values only after verifying that they exist and are valid for the target project and issue type. An expected mapping or prior example is not proof of current configuration.

Before offering a live Slack post, verify the active workspace, approved destination, and that the available connection can post there. Never use a channel ID copied from an unverified source.

If any destination, field, permission, Reporter mapping, or notification path cannot be verified, do not write to it. Provide a draft and explain the specific gap. Do not substitute another project, identity, channel, or destination.

For each live write, show the exact content and destination first and wait for explicit user confirmation. For Jira, the preview must also show the verified tenant/project, issue type, Reporter, configured component and parent/epic (when applicable), and who will be notified. For Slack, show the workspace and channel. A user's choice of destination is not confirmation of the displayed payload.

## Complete and report

After a Jira create, read the issue back and verify the saved content and routing fields, including Reporter. Report the issue link and whether the configured owner or group was notified. Prefer a verified existing notification rule; if a separate notification is needed, name its destination in the preview and send it only after issue readback and user confirmation.

If a write times out or its outcome is unclear, search for the result before retrying. If it remains uncertain, report that and stop. If issue creation succeeded but a separately confirmed notification failed, keep the issue and retry only that notification. Never create a duplicate issue to recover a notification failure.

For a Slack post, report whether it succeeded and link it when available. For a form choice, return the configured responder link and state that the user must submit it. For a draft-only route, clearly label it as not submitted. Do not claim delivery or notification without evidence.
