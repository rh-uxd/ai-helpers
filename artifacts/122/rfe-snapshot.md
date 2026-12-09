---
prototype_id: 122
title: Team dashboard with activity feed
source_rfe: 122
mode: skip
status: draft
iteration: 0
created_at: 2026-12-09T15:00:00Z
---

# RFE Snapshot: Team dashboard with activity feed

**Source:** https://github.com/rh-uxd/ai-helpers/issues/122
**Issue Number:** 122

## User Persona & Role
As a team lead, I need a dashboard that shows me what my team has been working on so I can stay informed without interrupting people with status requests.

## What we need
A team dashboard page with three main sections:
- **Activity feed**: A timeline of recent team actions (commits, PR reviews, deployments, issue updates) with avatar, action description, and timestamp. Each entry links to the relevant artifact. Filter by team member or activity type.
- **Status cards**: One card per team member showing their name, role, current focus area (most recent active issue), and availability status (available, in a meeting, focused, out of office). Cards use color-coded badges for availability.
- **Weekly summary**: A collapsible section showing aggregate stats for the week - PRs merged, issues closed, deployments completed, review turnaround time. Presented as stat tiles with trend indicators (up/down arrows vs last week).

## User flows
1. **Morning check-in**: Team lead opens the dashboard, scans the activity feed for overnight changes, checks who is available, reviews the weekly summary trend.
2. **Finding context**: Team lead sees a team member's status card showing they're focused on PROJ-456, clicks through to the issue for context without pinging them.
3. **Weekly review prep**: Team lead expands the weekly summary, reviews aggregate stats, identifies bottlenecks (slow review turnaround).

## Acceptance criteria
- AC-1: Activity feed shows most recent 20 items with infinite scroll
- AC-2: Each status card shows real-time availability badge
- AC-3: Weekly summary is collapsed by default, expandable
- AC-4: Empty state: new team with no activity shows onboarding guidance
- AC-5: Loading state: skeleton cards and feed items while data loads
- AC-6: Error state: inline alert if the activity API fails, with retry
