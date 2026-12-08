---
created_at: 2026-12-08T18:35:00Z
iteration: 0
mode: skip
prototype_id: 116
source_rfe: 116
status: draft
title: Notification preferences settings page
---

# [TEST] Notification preferences settings page

**Issue URL:** https://github.com/rh-uxd/ai-helpers/issues/116
**Source:** GitHub Issue #116

## Feature Description

As a platform user, I need to control how and when I receive notifications so I'm not overwhelmed by alerts I don't care about. Right now there's no way to customize notification delivery and everything comes through at the same priority.

## What we need

A settings page where users can manage their notification preferences:

- **Category toggles**: Enable/disable notifications independently for each category (security alerts, system updates, usage reports, team activity) with separate email and in-app toggles per category
- **Quiet hours**: Set a daily time window where non-critical notifications are held until the window ends
- **Default urgency**: Choose a default urgency level (low, medium, high) that controls which notifications produce a visual badge vs. a toast vs. silent delivery
- **Delivery summary**: Option to receive a daily digest email instead of individual notifications

## User flows

1. **First-time setup**: User navigates to Settings > Notifications, sees all categories enabled by default, adjusts toggles for categories they don't care about, sets quiet hours for evenings
2. **Adjusting preferences**: User gets too many team activity notifications, goes to settings, disables email for that category but keeps in-app, saves
3. **Quiet hours**: User sets quiet hours 6pm-8am, receives a held-notifications summary at 8am next day

## Acceptance criteria

- Each notification category shows as a card with its own email/in-app toggle pair
- Quiet hours uses a time range picker with timezone display
- Changes are saved with a single Save button at the bottom with success confirmation
- Empty state: if no notification categories exist yet, show a helpful message explaining the feature
- Loading state: skeleton cards while preferences load
- Error state: inline alert if save fails with retry option
