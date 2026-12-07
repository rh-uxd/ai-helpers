---
prototype_id: 113
title: Add notification preferences to user settings
source_rfe: 113
mode: skip
status: draft
iteration: 0
created_at: 2026-12-07T20:49:50Z
---
# RFE Snapshot: Add notification preferences to user settings

## Source
- Source Issue: #113
- URL: https://github.com/rh-uxd/ai-helpers/issues/113
- Reporter: jpuzz0
- Labels: ready-to-prototype

## Description
As a platform user, I need to control how and when I receive notifications so I'm not overwhelmed by alerts I don't care about. Right now there's no way to customize notification delivery and everything comes through at the same priority.

We need a page in user settings where I can:
- Toggle email and in-app notifications independently for each category (security alerts, system updates, usage reports, team activity)
- Set quiet hours so I'm not pinged outside working hours
- Choose a default urgency level for notifications I haven't explicitly configured
- Save my preferences and see confirmation that they were applied

## Acceptance Criteria
- [x] Page with header, description, and notification category cards
- [x] Each category has independent email and in-app toggle switches
- [x] Quiet hours section with start and end time
- [x] Default urgency dropdown (Low, Medium, High, Critical)
- [x] Save and Cancel actions
- [x] Success confirmation when preferences are saved
- [x] Appropriate empty and error states
