# Design Spec: Notification Preferences Settings Page

## Screens

### SCR-1 — Notification Preferences
Route: `/settings/notifications`
STRAT AC: #1, #2, #3, #4, #5, #6

```html
<h1>Notification preferences</h1>
<p>Control how and when you receive notification alerts so you stay informed without alert fatigue.</p>

<h2>Notification categories</h2>
<div class="pf-v6-l-grid pf-m-gutter">
  <div class="pf-v6-c-card" id="card-category-security">
    <div class="pf-v6-c-card__header">
      <strong>Security alerts</strong>
      <span class="pf-v6-c-label pf-m-red">High Priority</span>
    </div>
    <div class="pf-v6-c-card__body">
      <p>Critical vulnerability findings, unauthorized login attempts, permission changes, and security certificate expiry.</p>
      <label class="pf-v6-c-switch">
        <input type="checkbox" id="toggle-security-email" checked />
        <span>Email notifications</span>
      </label>
      <label class="pf-v6-c-switch">
        <input type="checkbox" id="toggle-security-inapp" checked />
        <span>In-app notifications</span>
      </label>
    </div>
  </div>

  <div class="pf-v6-c-card" id="card-category-system">
    <div class="pf-v6-c-card__header">
      <strong>System updates</strong>
      <span class="pf-v6-c-label pf-m-blue">Operational</span>
    </div>
    <div class="pf-v6-c-card__body">
      <p>Scheduled platform maintenance windows, software version upgrades, and cluster operational health alerts.</p>
      <label class="pf-v6-c-switch">
        <input type="checkbox" id="toggle-system-email" checked />
        <span>Email notifications</span>
      </label>
      <label class="pf-v6-c-switch">
        <input type="checkbox" id="toggle-system-inapp" checked />
        <span>In-app notifications</span>
      </label>
    </div>
  </div>

  <div class="pf-v6-c-card" id="card-category-usage">
    <div class="pf-v6-c-card__header">
      <strong>Usage reports</strong>
      <span class="pf-v6-c-label pf-m-green">Metrics</span>
    </div>
    <div class="pf-v6-c-card__body">
      <p>Resource quota threshold warnings, cluster capacity utilization, and monthly consumption summaries.</p>
      <label class="pf-v6-c-switch">
        <input type="checkbox" id="toggle-usage-email" checked />
        <span>Email notifications</span>
      </label>
      <label class="pf-v6-c-switch">
        <input type="checkbox" id="toggle-usage-inapp" checked />
        <span>In-app notifications</span>
      </label>
    </div>
  </div>

  <div class="pf-v6-c-card" id="card-category-team">
    <div class="pf-v6-c-card__header">
      <strong>Team activity</strong>
      <span class="pf-v6-c-label pf-m-purple">Collaboration</span>
    </div>
    <div class="pf-v6-c-card__body">
      <p>New team member invitations, role reassignments, workspace sharing, and collaborative access approvals.</p>
      <label class="pf-v6-c-switch">
        <input type="checkbox" id="toggle-team-email" checked />
        <span>Email notifications</span>
      </label>
      <label class="pf-v6-c-switch">
        <input type="checkbox" id="toggle-team-inapp" checked />
        <span>In-app notifications</span>
      </label>
    </div>
  </div>
</div>

<div class="pf-v6-c-card" id="card-quiet-hours">
  <div class="pf-v6-c-card__header">
    <strong>Quiet hours</strong>
    <span class="pf-v6-c-label pf-m-blue">America/New_York (UTC-05:00)</span>
  </div>
  <div class="pf-v6-c-card__body">
    <p>Set a daily time window where non-critical notifications are held until the window ends.</p>
    <label class="pf-v6-c-switch">
      <input type="checkbox" id="toggle-quiet-hours" />
      <span>Enable quiet hours</span>
    </label>
  </div>
</div>

<div class="pf-v6-c-action-list">
  <button class="pf-v6-c-button pf-m-primary" id="save-preferences-btn">Save preferences</button>
  <button class="pf-v6-c-button pf-m-link" id="reset-preferences-btn">Reset to defaults</button>
</div>
```

#### State: empty (`empty`)

```html
<div class="pf-v6-c-empty-state">
  <div class="pf-v6-c-empty-state__header">
    <div class="pf-v6-c-empty-state__title-text">No notification categories configured</div>
  </div>
  <div class="pf-v6-c-empty-state__body">
    Notification categories allow you to configure delivery rules for alerts, updates, and reports. No categories are available in this organization yet.
  </div>
  <div class="pf-v6-c-empty-state__footer">
    <button class="pf-v6-c-button pf-m-primary" id="empty-refresh-btn">Refresh categories</button>
  </div>
</div>
```

#### State: loading (`loading`)

```html
<div id="view-loading">
  <div class="pf-v6-c-skeleton pf-m-width-md" style="height: 28px;"></div>
  <div class="pf-v6-l-grid pf-m-gutter">
    <div class="pf-v6-c-card">
      <div class="pf-v6-c-skeleton pf-m-width-sm" style="height: 24px;"></div>
      <div class="pf-v6-c-skeleton pf-m-width-lg" style="height: 16px;"></div>
    </div>
    <div class="pf-v6-c-card">
      <div class="pf-v6-c-skeleton pf-m-width-sm" style="height: 24px;"></div>
      <div class="pf-v6-c-skeleton pf-m-width-lg" style="height: 16px;"></div>
    </div>
  </div>
</div>
```

#### State: error (`error`)

```html
<div class="pf-v6-c-alert pf-m-danger pf-m-inline" role="alert">
  <div class="pf-v6-c-alert__title">Failed to save notification preferences</div>
  <div class="pf-v6-c-alert__description">
    An unexpected server communication error occurred while updating your notification preferences. Your changes were not applied.
  </div>
  <div class="pf-v6-c-alert__action">
    <button class="pf-v6-c-button pf-m-danger pf-m-inline" id="retry-save-btn">Retry</button>
  </div>
</div>
```

#### State: saved-success (`saved-success`)

```html
<div class="pf-v6-c-alert pf-m-success pf-m-inline" role="alert">
  <div class="pf-v6-c-alert__title">Preferences saved successfully</div>
  <div class="pf-v6-c-alert__description">
    Your notification delivery preferences, quiet hours schedule, and urgency levels are now active.
  </div>
</div>
```

#### State: quiet-hours-active (`quiet-hours-active`)

```html
<div class="pf-v6-c-alert pf-m-info pf-m-inline" role="status">
  <div class="pf-v6-c-alert__title">Quiet hours currently active (18:00 – 08:00)</div>
  <div class="pf-v6-c-alert__description">
    Non-critical notifications are being held. 4 notifications are currently held and queued for release in your 8:00 AM summary.
  </div>
</div>
```

## Journeys

### J-1 — First-time setup of notification preferences
Persona: platform-engineer
STRAT AC: #1, #2, #3

1. **Navigate to notification settings** — Screen SCR-1 (`/settings/notifications`)
2. **Configure category delivery channels** — Screen SCR-1 (`/settings/notifications`); click `#toggle-usage-email`
3. **Configure quiet hours schedule** — Screen SCR-1 (`/settings/notifications`); click `#toggle-quiet-hours`
4. **Save notification preferences** — Screen SCR-1 (`/settings/notifications`); click "Save preferences"; success alert is visible

**Outcome:** Notification delivery preferences are saved and quiet hours schedule is active.

### J-2 — Adjusting notification delivery preferences
Persona: platform-engineer
STRAT AC: #1, #3

1. **View current preferences** — Screen SCR-1 (`/settings/notifications`)
2. **Disable email notifications for team activity** — Screen SCR-1 (`/settings/notifications`); click `#toggle-team-email`
3. **Save updated preferences** — Screen SCR-1 (`/settings/notifications`); click "Save preferences"; success alert is visible

**Outcome:** Email delivery is disabled for team activity while in-app notifications remain active.

### J-3 — Configuring quiet hours and delivery summary
Persona: platform-engineer
STRAT AC: #2, #3

1. **Set evening quiet hours window** — Screen SCR-1 (`/settings/notifications`); click `#toggle-quiet-hours`; enter start time 18:00 and end time 08:00
2. **Enable daily digest summary** — Screen SCR-1 (`/settings/notifications`); click `#toggle-daily-digest`
3. **Save quiet hours schedule** — Screen SCR-1 (`/settings/notifications`); click "Save preferences"; success alert is visible

**Outcome:** Quiet hours window is active and daily digest summary email is enabled.

## Out of scope

- Custom notification sound chimes
- Third-party webhook notification integrations (managed separately in Integrations)
- Mobile push notification device registrations

## Test environment

### Roles

| ID | Role | Permissions | Resource scope | Journeys |
|----|------|-------------|----------------|----------|
| TU-1 | platform-engineer | Configure notification delivery channels, quiet hours, and digest summaries | User account settings and notification preferences | J-1, J-2, J-3 |

### Sample data

| ID | Screen | Purpose | Starting state |
|----|--------|---------|----------------|
| DATA-1 | SCR-1 | Default preferences | All notification categories enabled with default email and in-app delivery channels |
| DATA-2 | SCR-1 | Empty state | No notification categories configured yet, displaying guidance and help text |
| DATA-3 | SCR-1 | Loading skeleton | Skeleton cards and controls displayed while preferences are loaded from service |
| DATA-4 | SCR-1 | Save error | Inline danger alert showing save failure with a retry button |
| DATA-5 | SCR-1 | Save success confirmation | Inline success alert indicating notification preferences were successfully saved |
| DATA-6 | SCR-1 | Quiet hours active | Quiet hours window enabled (6:00 PM - 8:00 AM) with active status banner |
