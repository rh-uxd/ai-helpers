---
prototype_id: 126
title: Quick actions toolbar for resource management
source_rfe: 126
jira_key: 126
mode: skip
status: draft
iteration: 0
created_at: 2026-12-09T19:45:00Z
---

# RFE Snapshot: Quick actions toolbar for resource management

## Source
- Source URL: https://github.com/rh-uxd/ai-helpers/issues/126
- Title: [TEST] Quick actions toolbar for resource management
- Author: jpuzz0
- State: open

## Description
As a platform administrator, I need a quick actions toolbar that lets me perform common resource management tasks without navigating through multiple pages.

### What we need
A floating toolbar that appears on resource list pages with contextual actions:
- **Bulk select**: Checkbox selection on list items with a count badge showing "N selected"
- **Quick actions menu**: Dropdown with context-sensitive actions based on selection (restart, stop, delete, label, move to project). Actions are disabled/enabled based on resource state.
- **Confirmation modal**: Destructive actions (delete, stop) show a confirmation dialog with the affected resource names and a type-to-confirm input for bulk deletes of 5+ items.
- **Status toast**: After action completes, a toast notification shows success/failure with an undo option for reversible actions (label, move). Toast auto-dismisses after 8 seconds.

### User flows
1. **Bulk restart**: Admin selects 3 stopped pods from the list, clicks "Restart" in the quick actions menu, confirms in the modal, sees success toast with "3 pods restarting"
2. **Bulk delete with confirmation**: Admin selects 7 resources, clicks "Delete", types the project name to confirm, resources are removed, toast shows "7 resources deleted" with no undo (destructive)
3. **Quick label**: Admin selects 1 resource, clicks "Add label" from actions menu, picks a label from the dropdown, toast shows "Label added" with undo option

### Acceptance criteria
- Toolbar appears when at least 1 item is selected, hides when none selected
- Action availability updates dynamically based on selected resource states
- Confirmation modal required for all destructive actions
- Type-to-confirm required for bulk delete of 5+ items
- Toast notifications with undo for reversible actions
- Empty state: no resources in the list shows guidance to create first resource
- Loading state: skeleton toolbar while resource states load
- Error state: inline alert if bulk action API fails with per-resource error details
