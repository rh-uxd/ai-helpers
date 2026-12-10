---
prototype_id: "130"
source_rfe: "130"
mode: "skip"
status: "draft"
iteration: "0"
created_at: "2026-12-10T16:20:00Z"
---

# RFE Snapshot: User Profile Settings Page

**Source:** https://github.com/rh-uxd/ai-helpers/issues/130
**Issue #:** 130
**Title:** [DEMO] User profile settings page

## Description

As a platform user, I need a profile settings page where I can manage my account information, preferences, and connected services in one place.

## Sections

- **Personal information**: Editable form with display name, email, job title, and avatar upload. Email shows a verified/unverified badge. Save button at the bottom of the card with inline success alert on save.
- **Preferences**: Toggle switches for dark mode, compact table view, and auto-refresh dashboards. A dropdown for default landing page (Dashboard, Projects, Pipelines). Changes save automatically with a subtle toast confirmation.
- **Connected services**: List of OAuth integrations (GitHub, GitLab, Google) showing connection status (connected/disconnected) with connect/disconnect buttons. Connected services show the linked account username and a "last synced" timestamp.

## User flows

1. **Update profile**: User navigates to Settings > Profile, edits their display name, clicks Save, sees inline success alert
2. **Toggle preference**: User switches on dark mode, page theme updates immediately, toast confirms "Preference saved"
3. **Connect service**: User clicks Connect next to GitHub, OAuth flow completes (simulated), card updates to show connected status with username and sync time
4. **Disconnect service**: User clicks Disconnect on a connected service, confirmation modal appears, user confirms, service shows as disconnected

## Acceptance criteria

- Personal info form validates email format before allowing save
- Avatar upload shows a preview before confirming
- Preferences save automatically on toggle/dropdown change
- Connected services show real-time status
- Empty state: new user with no connected services sees guidance to connect first service
- Loading state: skeleton cards while profile data loads
- Error state: inline alert if profile save fails with retry option
