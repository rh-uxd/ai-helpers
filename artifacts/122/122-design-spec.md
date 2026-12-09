# Design Spec: Team dashboard with activity feed

## Screens

### SCR-1 — Team dashboard
Route: `/`
STRAT AC: #1, #2, #3, #4, #5, #6

```html
<h1>Core Platform Team Dashboard</h1>
<p>Stay informed on current focus, member availability, and recent team activity without interruption.</p>

<section aria-labelledby="weekly-summary-heading">
  <button id="weekly-summary-toggle" data-ouia-component-id="weekly-summary-toggle" aria-expanded="false" aria-controls="weekly-summary-panel">
    <span>Weekly Summary &amp; Aggregate Trends (Past 7 Days)</span>
    <span>Collapsible</span>
  </button>
  <div id="weekly-summary-panel" role="region" aria-labelledby="weekly-summary-toggle">
    <!-- Stat tiles collapsed by default -->
  </div>
</section>

<section aria-labelledby="status-cards-heading">
  <h2 id="status-cards-heading">Team Member Focus &amp; Real-time Availability</h2>
  <span>5 Active Members</span>
  <div class="cards-grid">
    <div class="status-card" data-ouia-component-id="status-card-sarah">
      <h3>Sarah Chen</h3>
      <p>Lead Software Engineer</p>
      <span class="status-badge status-available" data-ouia-component-id="availability-badge-sarah">Available</span>
      <div class="focus-area-box">
        <span>Current Focus Area</span>
        <a href="javascript:void(0)" class="focus-issue-link" data-ouia-component-id="issue-link-PROJ-456">PROJ-456: Refactor auth middleware</a>
      </div>
      <span>Active 12 minutes ago</span>
    </div>

    <div class="status-card" data-ouia-component-id="status-card-marcus">
      <h3>Marcus Vance</h3>
      <p>Senior Frontend Engineer</p>
      <span class="status-badge status-meeting" data-ouia-component-id="availability-badge-marcus">In a meeting</span>
      <div class="focus-area-box">
        <span>Current Focus Area</span>
        <a href="javascript:void(0)" class="focus-issue-link" data-ouia-component-id="issue-link-PROJ-482">PROJ-482: PatternFly 6 theme integration</a>
      </div>
      <span>Active 34 minutes ago</span>
    </div>

    <div class="status-card" data-ouia-component-id="status-card-priya">
      <h3>Priya Patel</h3>
      <p>DevOps &amp; SRE</p>
      <span class="status-badge status-focused" data-ouia-component-id="availability-badge-priya">Focused</span>
      <div class="focus-area-box">
        <span>Current Focus Area</span>
        <a href="javascript:void(0)" class="focus-issue-link" data-ouia-component-id="issue-link-PROJ-430">PROJ-430: Multi-region canary deployment</a>
      </div>
      <span>Active 5 minutes ago</span>
    </div>

    <div class="status-card" data-ouia-component-id="status-card-alex">
      <h3>Alex Rivera</h3>
      <p>Software Engineer</p>
      <span class="status-badge status-available" data-ouia-component-id="availability-badge-alex">Available</span>
      <div class="focus-area-box">
        <span>Current Focus Area</span>
        <a href="javascript:void(0)" class="focus-issue-link" data-ouia-component-id="issue-link-PROJ-491">PROJ-491: Async queue dead-letter handler</a>
      </div>
      <span>Active 1 hour ago</span>
    </div>

    <div class="status-card" data-ouia-component-id="status-card-jordan">
      <h3>Jordan Taylor</h3>
      <p>QA Engineer</p>
      <span class="status-badge status-ooo" data-ouia-component-id="availability-badge-jordan">Out of office</span>
      <div class="focus-area-box">
        <span>Current Focus Area</span>
        <a href="javascript:void(0)" class="focus-issue-link" data-ouia-component-id="issue-link-PROJ-477">PROJ-477: End-to-end load test suite</a>
      </div>
      <span>Active Yesterday</span>
    </div>
  </div>
</section>

<section aria-labelledby="activity-feed-heading">
  <h2 id="activity-feed-heading">Live Team Activity Feed</h2>
  <label for="filter-activity-type">Type:</label>
  <select id="filter-activity-type" data-ouia-component-id="filter-type-select">
    <option value="all">All Activity Types</option>
    <option value="commit">Commits</option>
    <option value="review">PR Reviews</option>
    <option value="deploy">Deployments</option>
    <option value="issue">Issue Updates</option>
  </select>

  <label for="filter-team-member">Member:</label>
  <select id="filter-team-member" data-ouia-component-id="filter-member-select">
    <option value="all">All Members</option>
    <option value="Sarah Chen">Sarah Chen</option>
    <option value="Marcus Vance">Marcus Vance</option>
    <option value="Priya Patel">Priya Patel</option>
    <option value="Alex Rivera">Alex Rivera</option>
    <option value="Jordan Taylor">Jordan Taylor</option>
  </select>

  <ul class="timeline-feed" role="feed" aria-label="Team activity timeline">
    <li class="feed-item" data-ouia-component-id="feed-item-commit-1">
      <span class="feed-item-user">Sarah Chen</span>
      <span class="feed-item-time">10 minutes ago</span>
      <p>pushed 2 commits to <a href="#" class="feed-artifact-link">feature/auth-jwt-refresh</a></p>
    </li>
    <li class="feed-item" data-ouia-component-id="feed-item-review-1">
      <span class="feed-item-user">Marcus Vance</span>
      <span class="feed-item-time">25 minutes ago</span>
      <p>approved pull request <a href="#" class="feed-artifact-link">PR #342: Refactor auth middleware</a></p>
    </li>
    <li class="feed-item" data-ouia-component-id="feed-item-deploy-1">
      <span class="feed-item-user">Priya Patel</span>
      <span class="feed-item-time">45 minutes ago</span>
      <p>deployed release to <a href="#" class="feed-artifact-link">staging-cluster-us-east (build #108)</a></p>
    </li>
  </ul>

  <button id="load-more-feed-btn" data-ouia-component-id="load-more-btn">Load Older Activity</button>
  <span>Displaying 20 of 64 events</span>
</section>
```

#### State: empty (`empty`)

```html
<div id="empty-state-view">
  <h2>Welcome to your new team dashboard</h2>
  <p>No team activity has been recorded yet. Connect your repositories and invite your team members to start streaming real-time status and activity updates.</p>
  <ol>
    <li>Invite team members to the Core Platform workspace</li>
    <li>Link GitHub/GitLab repositories for commit &amp; PR tracking</li>
    <li>Connect CI/CD deployment pipelines</li>
  </ol>
  <button class="pf-v6-c-button pf-m-primary">Invite Team Members</button>
  <button class="pf-v6-c-button pf-m-secondary">Connect Integrations</button>
</div>
```

#### State: loading (`loading`)

```html
<div class="cards-grid">
  <div class="status-card">
    <div class="skeleton-box" style="width: 42px; height: 42px; border-radius: 50%;"></div>
    <div class="skeleton-box" style="width: 120px; height: 16px;"></div>
    <div class="skeleton-box" style="width: 70px; height: 22px;"></div>
    <div class="skeleton-box" style="width: 100%; height: 50px;"></div>
  </div>
</div>
<ul class="timeline-feed">
  <li class="feed-item">
    <div class="skeleton-box" style="width: 36px; height: 36px;"></div>
    <div class="skeleton-box" style="width: 80%; height: 20px;"></div>
  </li>
</ul>
```

#### State: api-error (`api-error`)

```html
<div class="pf-v6-c-alert pf-m-danger pf-m-inline" role="alert">
  <strong>Failed to load activity stream</strong>
  <p>The team activity service returned a 503 Service Unavailable error. Status cards are displaying cached data.</p>
  <button id="retry-api-btn" data-ouia-component-id="retry-api-btn">Retry Connection</button>
</div>
```

#### State: expanded-summary (`expanded-summary`)

```html
<button id="weekly-summary-toggle" data-ouia-component-id="weekly-summary-toggle" aria-expanded="true">
  <span>Weekly Summary &amp; Aggregate Trends (Past 7 Days)</span>
</button>
<div id="weekly-summary-panel" class="summary-content is-open" role="region">
  <div class="stats-tiles-grid">
    <div class="stat-tile" data-ouia-component-id="stat-tile-prs">
      <div>PRs Merged</div>
      <div>24</div>
      <div class="stat-trend trend-up-good">&#9650; +12% vs last week (21)</div>
    </div>
    <div class="stat-tile" data-ouia-component-id="stat-tile-issues">
      <div>Issues Closed</div>
      <div>18</div>
      <div class="stat-trend trend-up-good">&#9650; +5% vs last week (17)</div>
    </div>
    <div class="stat-tile" data-ouia-component-id="stat-tile-deployments">
      <div>Deployments Completed</div>
      <div>7</div>
      <div class="stat-trend trend-down-alert">&#9660; -2 vs last week (9)</div>
    </div>
    <div class="stat-tile" data-ouia-component-id="stat-tile-turnaround">
      <div>Review Turnaround Time</div>
      <div>4.2h</div>
      <div class="stat-trend trend-down-good">&#9660; -18% faster turnaround (5.1h)</div>
    </div>
  </div>
</div>
```

#### State: filtered-reviews (`filtered-reviews`)

```html
<div id="active-filter-chips" class="active-filter-chips">
  <span>Active filters:</span>
  <span class="filter-chip">Type: PR Reviews</span>
</div>
<ul class="timeline-feed" role="feed">
  <li class="feed-item" data-ouia-component-id="feed-item-review-1">
    <span class="feed-item-user">Marcus Vance</span>
    <span class="feed-item-time">25 minutes ago</span>
    <p>approved pull request <a href="#" class="feed-artifact-link">PR #342: Refactor auth middleware</a></p>
    <p>"LGTM! The claim extraction looks solid and tests pass cleanly."</p>
  </li>
  <li class="feed-item" data-ouia-component-id="feed-item-review-2">
    <span class="feed-item-user">Sarah Chen</span>
    <span class="feed-item-time">2 hours ago</span>
    <p>requested changes on <a href="#" class="feed-artifact-link">PR #347: Update API gateway routes</a></p>
    <p>"Please ensure backwards compatibility for v1 authorization headers."</p>
  </li>
</ul>
```

## Journeys

### J-1 — Morning check-in
Persona: team-lead
STRAT AC: #1, #2, #3

1. **View team dashboard** — Screen SCR-1 (`/`)
2. **Expand weekly summary** — Screen SCR-1 (`/`); click "Weekly Summary & Aggregate Trends"; aggregate stat tiles and trends become visible

**Outcome:** Team lead reviews overnight activity, team member availability, and weekly velocity metrics.

### J-2 — Finding context without interruption
Persona: team-lead
STRAT AC: #2

1. **Inspect team status cards** — Screen SCR-1 (`/`)
2. **Open issue context drawer** — Screen SCR-1 (`/`); click focus area link for issue PROJ-456; contextual drawer opens displaying issue status, active branch, and recent commits

**Outcome:** Team lead understands the developer's work on PROJ-456 without interrupting them.

### J-3 — Weekly review prep and bottleneck identification
Persona: team-lead
STRAT AC: #1, #3

1. **Examine weekly metrics** — Screen SCR-1 (`/`); click weekly summary toggle to reveal turnaround metrics
2. **Filter feed to PR reviews** — Screen SCR-1 (`/`); select "PR Reviews" filter; activity list filters to display PR review events

**Outcome:** Team lead analyzes PR turnaround time and inspects slow review items in preparation for team sync.

## Out of scope

None stated in the source.

## Test environment

### Roles

| ID | Role | Permissions | Resource scope | Journeys |
|----|------|-------------|----------------|----------|
| TU-1 | team-lead | View team dashboard, inspect member availability, view issue context, expand aggregate metrics | Team workspace and activity feed | J-1, J-2, J-3 |

### Sample data

| ID | Screen | Purpose | Starting state |
|----|--------|---------|----------------|
| DATA-1 | SCR-1 | Populated dashboard | Dashboard loaded with 5 team member status cards, 20 recent activity feed items, and collapsed weekly summary |
| DATA-2 | SCR-1 | Empty state (new team) | New team onboarding guidance displayed with empty state card, guidance steps, and CTA to invite team members |
| DATA-3 | SCR-1 | Loading state | Skeleton placeholders rendered across team status cards and activity timeline while data loads |
| DATA-4 | SCR-1 | Activity API error | Inline danger alert displayed above activity feed with error details and retry button |
| DATA-5 | SCR-1 | Weekly summary expanded | Weekly summary expanded on load displaying aggregate stat tiles with trend indicators |
| DATA-6 | SCR-1 | Filtered feed (PR reviews) | Activity feed filtered to show PR reviews only with active filter chip and matching review events |
