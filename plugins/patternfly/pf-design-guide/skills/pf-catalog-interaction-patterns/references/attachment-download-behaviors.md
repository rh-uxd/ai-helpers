# Attachment completion and download coordination

Use this reference for an attached-file list composed with MultipleFileUpload, ExpandableSection, Button, and Spinner. These are source-backed application behaviors, not automatic guarantees of those components or a generic upload/recovery specification.

## State and behavior (U1–U4)

Keep upload status, disclosure state, and each completed attachment's download-in-progress state distinct. Required data includes successful-upload counts versus total files and the filename supplied by the server for a completed attachment's download.

| ID | Condition / transition | Coordinated behavior | Verify |
|----|------------------------|----------------------|--------|
| U1 | New files are dropped into a possibly collapsed attached-file list | Automatically expand the attached-file section. It may start collapsed. | Start collapsed, drop a new file, and confirm the list becomes visible without a second disclosure action. |
| U2 | All files have successfully uploaded | Show the attached-file count (singular/plural as appropriate), rather than uploaded/total progress. | One successful file is an attached file; several successful files are an attached-file count, not an N/N progress state. |
| U2 | Upload is active or errors occur | Show successfully uploaded/total counts, not the all-success attachment status. | Check active and error states separately, then their transition to all-success. Exact wording is not a new microcopy requirement. |
| U3 | A file has successfully uploaded | Provide a download icon Button on its list item; fetch the file and trigger a browser download preserving the **server-provided filename**. | Download a completed attachment whose server filename differs from its local upload name; verify the saved filename is the server name. Do not replace it with an invented name. |
| U4 | That completed file's download is in progress | Replace its download action with a Spinner/progress and a Cancel link; hide that item's remove action until the download finishes or is cancelled. | During download there is progress plus Cancel, no download button and no remove action for that item. Check both completion and cancellation end the temporary remove-action suppression. |

**Cancel in U4 cancels a download, not an upload.** Do not rename it upload cancellation or imply that cancelling a browser download deletes the attachment or rolls back server work. This coordination is per attachment: downloading one file does not establish a rule to hide removal for every other file. Ending suppression does not itself remove the file or override separately justified permissions.

## Component mapping and baseline overlap

- **MultipleFileUpload:** file-upload surface; ordinary selection, upload progress, success/error, and clear controls remain baseline component guidance.
- **ExpandableSection:** attached-file disclosure. U1 adds automatic expansion on drop, not a redesign of the disclosure.
- **Button:** the successfully uploaded attachment's download action and the link-style Cancel action during that download.
- **Spinner:** progress in place of that attachment's download action while the download is active.

The extracted delta is automatic expansion, completed-attachment status versus upload counts, filename preservation, and download/remove/progress/Cancel coordination. It does not require replacing MultipleFileUploadStatus with a particular wrapper or prescribe component props. Consult version-matched documentation when implementing.

## Exact provenance

U1–U4 are the behavior IDs in [FELT-6324](https://redhat.atlassian.net/browse/FELT-6324). The original MegaSkill was identified through [UXDOPS-2789](https://redhat.atlassian.net/browse/UXDOPS-2789). The source is `.claude/skills/frontend-patternfly-ux/SKILL.md`, “File Upload UX,” in `automation-nexus/nexus-combined`, pinned to commit `3dad0a62316e5ed9ece109ac8a1a88fbb9dc2b9c` and retrieved again December 11, 2026.

The ticket's **M** line locators identify a different, unspecified snapshot; they are **not** line numbers in this pinned revision. Preserve the two locator sets separately.

| ID | Ticket locator | Verified immutable source locator | Extracted scope |
|----|----------------|-----------------------------------|-----------------|
| U1 | File Upload UX, M L1817 | [L1775](https://github.com/automation-nexus/nexus-combined/blob/3dad0a62316e5ed9ece109ac8a1a88fbb9dc2b9c/.claude/skills/frontend-patternfly-ux/SKILL.md#L1775) | Auto-expansion on drop; initial collapse allowed. Wrapper replacement and the source-specific prop are not extracted. |
| U2 | M L1818 | [L1776](https://github.com/automation-nexus/nexus-combined/blob/3dad0a62316e5ed9ece109ac8a1a88fbb9dc2b9c/.claude/skills/frontend-patternfly-ux/SKILL.md#L1776) | Attached-file count for all-success; uploaded/total for active upload or errors. State intent, not a new wording-design task. |
| U3 | M L1820 | [L1778, first sentence](https://github.com/automation-nexus/nexus-combined/blob/3dad0a62316e5ed9ece109ac8a1a88fbb9dc2b9c/.claude/skills/frontend-patternfly-ux/SKILL.md#L1778) | Successful-upload download action and preservation of the server-provided filename. |
| U4 | M L1820 | [L1778, second sentence](https://github.com/automation-nexus/nexus-combined/blob/3dad0a62316e5ed9ece109ac8a1a88fbb9dc2b9c/.claude/skills/frontend-patternfly-ux/SKILL.md#L1778) | Per-file download progress/Cancel replaces download; remove hidden until completion or cancellation. |

**Gaps and boundaries:** These passages do not specify file validation, duplicate-file policy, upload cancellation, retries, per-file partial-failure reconciliation, processing stages, navigation blocking, download transport/cancellation APIs, or download-error recovery. Do not invent those as U1–U4 requirements. A separately reviewed product policy can address a gap but must be identified as separate, not attributed to this source. No behavioral conflict was found between these four ticket requirements and the pinned passage; the ticket snapshot/line-number mismatch remains unresolved. Exclude the surrounding vertical-layout and opacity-token instructions and the wrapper-replacement instruction.

## Official component guidance (baseline)

- [Multiple file upload design](https://www.patternfly.org/components/file-upload/multiple-file-upload/design-guidelines/) covers selection, status, progress, clear controls, and expandable status information.
- [Expandable section design](https://www.patternfly.org/components/expandable-section/design-guidelines/) covers the disclosure itself.

Use PatternFly MCP for current version-matched props/examples when available. Neither baseline disclosure nor upload status alone establishes this application-level download coordination.
