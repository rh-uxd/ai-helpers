# Design Spec: Team dashboard with activity feed

## Screens

### SCR-1 — Team dashboard
Route: `/`
STRAT AC: #1, #2, #3, #4, #5, #6

```html
<h1>Team Dashboard</h1>
<p>Stay informed on real-time activity, team member availability, and delivery trends without status interruptions.</p>

<!-- Weekly Summary Section -->
<button data-ouia-component-id="weekly-summary-toggle" aria-expanded="false">
  Weekly Team Delivery Summary (Dec 2 – Dec 9)
  <span>4 aggregate metrics</span>
</button>

<div id="weekly-stats-grid" data-ouia-component-id="weekly-stats-grid" hidden>
  <div>PRs Merged: 24 (↑ +18% vs last week)</div>
  <div>Issues Closed: 19 (↑ +12% vs last week)</div>
  <div>Deployments Completed: 8 (↑ +33% vs last week)</div>
  <div>Review Turnaround Time: 4.2 hrs (↑ +45% slower vs last week - Bottleneck)</div>
</div>

<!-- Team Member Status Cards -->
<h2>Team Member Status</h2>
<div data-ouia-component-id="status-cards-grid">
  <div data-member-id="sarah-chen">
    <h3>Sarah Chen</h3>
    <span>Staff Engineer</span>
    <span class="pf-v6-c-label pf-m-orange">Focused</span>
    <a href="#" data-ouia-component-id="issue-link-proj-456">PROJ-456: API Gateway rate limiter migration</a>
  </div>
  <div data-member-id="alex-rivera">
    <h3>Alex Rivera</h3>
    <span>Senior Frontend Dev</span>
    <span class="pf-v6-c-label pf-m-green">Available</span>
    <a href="#" data-ouia-component-id="issue-link-proj-512">PROJ-512: Team dashboard components</a>
  </div>
  <div data-member-id="marcus-taylor">
    <h3>Marcus Taylor</h3>
    <span>DevOps Engineer</span>
    <span class="pf-v6-c-label pf-m-blue">In a meeting</span>
    <a href="#" data-ouia-component-id="issue-link-proj-489">PROJ-489: Canary deployment v2.14</a>
  </div>
  <div data-member-id="priya-sharma">
    <h3>Priya Sharma</h3>
    <span>Full Stack Engineer</span>
    <span class="pf-v6-c-label pf-m-green">Available</span>
    <a href="#" data-ouia-component-id="issue-link-proj-501">PROJ-501: Webhook retry mechanism</a>
  </div>
  <div data-member-id="david-kim">
    <h3>David Kim</h3>
    <span>Backend Developer</span>
    <span class="pf-v6-c-label pf-m-grey">Out of office</span>
    <a href="#" data-ouia-component-id="issue-link-proj-433">PROJ-433: DB connection pooling</a>
  </div>
</div>

<!-- Activity Feed Section -->
<h2>Activity Feed</h2>
<div class="pf-v6-c-toolbar">
  <select data-ouia-component-id="filter-team-member">
    <option value="all">All Members (5)</option>
    <option value="Sarah Chen">Sarah Chen</option>
    <option value="Alex Rivera">Alex Rivera</option>
    <option value="Marcus Taylor">Marcus Taylor</option>
    <option value="Priya Sharma">Priya Sharma</option>
    <option value="David Kim">David Kim</option>
  </select>
  <button data-ouia-component-id="filter-activity-type-all">All</button>
  <button data-ouia-component-id="filter-activity-type-commits">Commits</button>
  <button data-ouia-component-id="filter-activity-type-reviews">PR Reviews</button>
  <button data-ouia-component-id="filter-activity-type-deployments">Deployments</button>
  <button data-ouia-component-id="filter-activity-type-issues">Issues</button>
</div>

<div id="activity-feed-list" data-ouia-component-id="activity-feed-list" role="feed">
  <!-- 20 initial activity feed items with infinite scroll -->
</div>
<button data-ouia-component-id="load-more-activity-button">Load more activity</button>

<!-- Context Modal Dialog -->
<div role="dialog" data-ouia-component-id="issue-detail-modal" aria-modal="true" style="display:none">
  <h2>API Gateway rate limiter migration</h2>
  <div>Assignee: Sarah Chen (Staff Engineer)</div>
  <div>Status: In Progress &bull; Focused</div>
  <div>Sprint 42 &bull; High Priority</div>
  <p>Migrating the Envoy distributed rate limiting service to Redis cluster. PR #892 opened for review with benchmark results showing &lt;1.2ms p99 latency overhead. No status meeting or ping needed.</p>
  <button data-ouia-component-id="close-modal-button">Done</button>
</div>
```

#### State: empty (`empty`)
STRAT AC: #4

```html
<div data-ouia-component-id="activity-empty-state" class="pf-v6-c-empty-state">
  <h3 class="pf-v6-c-empty-state__title-text">No team activity recorded yet</h3>
  <div class="pf-v6-c-empty-state__body">
    Welcome to your new team dashboard! Connect your GitHub or GitLab repositories, CI/CD runners, and issue tracking projects to start seeing live updates as your team works.
  </div>
  <button class="pf-v6-c-button pf-m-primary">Connect Git Repository</button>
  <button class="pf-v6-c-button pf-m-secondary">Invite Team Members</button>
</div>
```

#### State: loading (`loading`)
STRAT AC: #5

```html
<div data-ouia-component-id="activity-loading-skeleton" class="pf-v6-c-skeleton">
  <div>Loading items...</div>
</div>
```

#### State: load-error (`load-error`)
STRAT AC: #6

```html
<div data-ouia-component-id="activity-error-alert" class="pf-v6-c-alert pf-m-danger pf-m-inline">
  <h4 class="pf-v6-c-alert__title">Activity feed API failed to respond</h4>
  <div class="pf-v6-c-alert__description">
    The activity event stream encountered a timeout error while retrieving the last 20 events.
  </div>
  <button data-ouia-component-id="retry-activity-button">Retry connection</button>
</div>
```

#### State: filtered-commits (`filtered-commits`)
STRAT AC: #1

```html
<div class="pf-v6-c-toolbar">
  <span class="pf-v6-c-label pf-m-blue">Type: Commits</span>
</div>
<div data-ouia-component-id="activity-feed-list" role="feed">
  <!-- Commits only: a8f102c, 9b32e11, 7104ac8, 5d120fb, e44a19b, feat/gateway-v2, 3a8f219 -->
</div>
```

## Journeys

### J-1 — Morning check-in
Persona: team-lead
STRAT AC: #1, #2, #3

1. **Scan team dashboard** — Screen SCR-1 (`/`); team lead reviews team member status cards for availability and scans recent 20 activity items for overnight changes.
2. **Filter activity feed by commits** — Screen SCR-1 (`/`); click "Commits" filter button (`[data-ouia-component-id="filter-activity-type-commits"]`) to narrow the feed to code push actions.

**Outcome:** Team lead has scanned team availability, overnight activity, and filtered commits.

### J-2 — Finding context on active issue
Persona: team-lead
STRAT AC: #2

1. **View member status card focus area** — Screen SCR-1 (`/`); team lead notes Sarah Chen's status card showing Focused availability and active work on PROJ-456.
2. **Open active issue details dialog** — Screen SCR-1 (`/`); click issue link `[data-ouia-component-id="issue-link-proj-456"]`; dialog `[data-ouia-component-id="issue-detail-modal"]` opens displaying ticket details, progress, and linked PR without interrupting the engineer.

**Outcome:** Team lead views active issue PROJ-456 details without interrupting the team member.

### J-3 — Weekly review prep
Persona: team-lead
STRAT AC: #3

1. **View collapsed weekly summary** — Screen SCR-1 (`/`); team lead checks top of dashboard where weekly summary is collapsed by default.
2. **Expand weekly summary metrics** — Screen SCR-1 (`/`); click toggle `[data-ouia-component-id="weekly-summary-toggle"]`; stats grid `[data-ouia-component-id="weekly-stats-grid"]` expands displaying PRs merged (24), issues closed (19), deployments (8), and review turnaround bottleneck (4.2 hrs).

**Outcome:** Team lead expands weekly summary, reviews aggregate stats, and identifies review turnaround as a bottleneck.

## Out of scope

None stated in the source.

## Test environment

### Roles

| ID | Role | Permissions | Resource scope | Journeys |
|----|------|-------------|----------------|----------|
| TU-1 | team-lead | View team dashboard, inspect member cards and issue links, filter activity feed, expand weekly summary | Team workspace, member status cards, activity logs, weekly metrics | J-1, J-2, J-3 |

### Sample data

| ID | Screen | Purpose | Starting state |
|----|--------|---------|----------------|
| DATA-1 | SCR-1 | Populated dashboard | Populated team member cards, 20 activity items, collapsed weekly summary |
| DATA-2 | SCR-1 | Empty state | New team with no activity; onboarding guidance displayed |
| DATA-3 | SCR-1 | Loading skeleton | Skeleton cards and activity feed displayed during fetch |
| DATA-4 | SCR-1 | Activity API failure | Critical inline alert with retry button |
| DATA-5 | SCR-1 | Filtered activity | Feed filtered to commits only with active filter chip |
