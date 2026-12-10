---
prototype_id: "130"
source_rfe: "130"
mode: "skip"
status: "draft"
iteration: 0
created_at: 2026-12-10T18:15:00Z
---

# RFE Snapshot: User Profile Settings Page

Source: https://github.com/rh-uxd/ai-helpers/issues/130

## Summary
As a platform user, I need a profile settings page where I can manage my account information, preferences, and connected services in one place.

## Sections
- **Personal information**: Editable form with display name, email, job title, and avatar upload. Email shows verified/unverified badge. Save button with inline success alert.
- **Preferences**: Toggle switches for dark mode, compact table view, auto-refresh dashboards. Dropdown for default landing page (Dashboard, Projects, Pipelines). Auto-saves with toast confirmation.
- **Connected services**: OAuth integrations (GitHub, GitLab, Google) with real-time status, linked account username, and last synced timestamp. Connect and disconnect buttons with confirmation modal.
