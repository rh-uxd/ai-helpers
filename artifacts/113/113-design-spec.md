# Design Spec: Add notification preferences to user settings

## Screens

### SCR-1 — Notification preferences
Route: `/`
STRAT AC: #1, #2, #3, #4, #5, #6, #7

```html
<nav aria-label="Breadcrumb">
  <ol>
    <li><a href="#settings">User settings</a></li>
    <li><a href="#" aria-current="page">Notification preferences</a></li>
  </ol>
</nav>

<h1>Notification preferences</h1>
<p>Control how and when you receive notifications across the platform. Customize channel delivery by category, schedule quiet hours, and establish fallback urgency rules.</p>

<h2>Notification categories</h2>
<p>Toggle email and in-app notifications independently for each category.</p>

<section aria-label="Notification categories">
  <article id="card-security">
    <h3>Security alerts</h3>
    <p>Critical security events, unusual login locations, credential expirations, and permission audits.</p>
    <label><input type="checkbox" id="switch-security-email" checked /> Email notifications</label>
    <label><input type="checkbox" id="switch-security-inapp" checked /> In-app notifications</label>
  </article>

  <article id="card-system">
    <h3>System updates</h3>
    <p>Platform maintenance windows, scheduled upgrades, downtime advisories, and feature releases.</p>
    <label><input type="checkbox" id="switch-system-email" checked /> Email notifications</label>
    <label><input type="checkbox" id="switch-system-inapp" checked /> In-app notifications</label>
  </article>

  <article id="card-usage">
    <h3>Usage reports</h3>
    <p>Weekly resource consumption summaries, quota threshold warnings, and cost forecasts.</p>
    <label><input type="checkbox" id="switch-usage-email" checked /> Email notifications</label>
    <label><input type="checkbox" id="switch-usage-inapp" /> In-app notifications</label>
  </article>

  <article id="card-team">
    <h3>Team activity</h3>
    <p>Project invitations, workspace member changes, shared pipeline executions, and comment mentions.</p>
    <label><input type="checkbox" id="switch-team-email" /> Email notifications</label>
    <label><input type="checkbox" id="switch-team-inapp" checked /> In-app notifications</label>
  </article>
</section>

<h2>Quiet hours</h2>
<p>Set quiet hours so you're not pinged outside working hours. During quiet hours, routine notifications are held and delivered when the period ends.</p>
<label><input type="checkbox" id="switch-quiet-hours-enable" /> Enable quiet hours schedule</label>
<label for="quiet-hours-start">Start time</label>
<input type="time" id="quiet-hours-start" value="22:00" disabled />
<label for="quiet-hours-end">End time</label>
<input type="time" id="quiet-hours-end" value="08:00" disabled />

<h2>Default urgency level</h2>
<p>Choose a default urgency level for notifications you haven't explicitly configured. This controls delivery priority and quiet hours bypass.</p>
<label for="default-urgency-select">Default urgency</label>
<select id="default-urgency-select">
  <option value="Low">Low — Daily batched summary</option>
  <option value="Medium">Medium — Standard notification queue</option>
  <option value="High" selected>High — Immediate delivery</option>
  <option value="Critical">Critical — Immediate alert, bypasses quiet hours</option>
</select>

<button type="submit" id="btn-save-preferences">Save preferences</button>
<button type="button" id="btn-cancel-preferences">Cancel</button>
```

#### State: saved-success (`saved-success`)

```html
<div role="status" aria-live="polite" class="pf-m-success">
  <h4>Preferences saved successfully</h4>
  <div>Your notification delivery rules, quiet hours, and urgency settings have been updated.</div>
</div>
```

#### State: quiet-hours-active (`quiet-hours-active`)

```html
<label><input type="checkbox" id="switch-quiet-hours-enable" checked /> Enable quiet hours schedule</label>
<label for="quiet-hours-start">Start time</label>
<input type="time" id="quiet-hours-start" value="22:00" />
<label for="quiet-hours-end">End time</label>
<input type="time" id="quiet-hours-end" value="08:00" />
<select id="default-urgency-select">
  <option value="Critical" selected>Critical — Immediate alert, bypasses quiet hours</option>
</select>
```

#### State: empty (`empty`)

```html
<h2>No notification preferences configured</h2>
<p>You do not have any notification categories or custom delivery rules set up yet. Load the recommended platform defaults to get started.</p>
<button type="button" id="btn-init-defaults">Load default preferences</button>
```

#### State: load-error (`load-error`)

```html
<h2>Failed to load notification preferences</h2>
<p>The platform settings service is temporarily unavailable (HTTP 503 Service Unavailable). Your preferences could not be retrieved.</p>
<button type="button" id="btn-retry">Retry connection</button>
```

#### State: save-error (`save-error`)

```html
<div role="alert" aria-live="assertive" class="pf-m-danger">
  <h4>Unable to save preferences</h4>
  <div>A network error occurred while communicating with the user preferences service. Please try saving again.</div>
</div>
```

## Journeys

### J-1 — Configure notification channel toggles
Persona: platform-user
STRAT AC: #1, #2, #5, #6

1. **View notification preferences** — Screen SCR-1 (`/`)
2. **Toggle email and in-app channels** — Screen SCR-1 (`/`); click `#switch-security-email`; click `#switch-team-inapp`
3. **Save channel preferences** — Screen SCR-1 (`/`); click "Save preferences"; success alert is visible

**Outcome:** Notification delivery preferences are updated and confirmed via success banner.

### J-2 — Configure quiet hours and default urgency
Persona: platform-user
STRAT AC: #3, #4, #5, #6

1. **View quiet hours section** — Screen SCR-1 (`/`)
2. **Enable quiet hours and set window** — Screen SCR-1 (`/`); click `#switch-quiet-hours-enable`; set start time to 22:00 and end time to 08:00
3. **Select default urgency level** — Screen SCR-1 (`/`); select "Critical" from `#default-urgency-select`
4. **Save quiet hours preferences** — Screen SCR-1 (`/`); click "Save preferences"; success alert is visible

**Outcome:** Quiet hours schedule and default urgency level are applied and confirmed.

### J-3 — Cancel unsaved changes
Persona: platform-user
STRAT AC: #5

1. **Modify preference values** — Screen SCR-1 (`/`); click `#switch-usage-inapp`
2. **Cancel edits and reset form** — Screen SCR-1 (`/`); click `#btn-cancel-preferences`

**Outcome:** Form fields and switches revert to previously saved state.

### J-4 — View error and empty states
Persona: platform-user
STRAT AC: #7

1. **Inspect load error state** — Screen SCR-1 (`/?state=load-error`); service error alert and retry button visible
2. **Inspect unconfigured empty state** — Screen SCR-1 (`/?state=empty`); empty state message and initialize button visible

**Outcome:** Clear messaging and recovery paths for edge conditions.

## Out of scope

None stated in the source.

## Test environment

### Roles

| ID | Role | Permissions | Resource scope | Journeys |
|----|------|-------------|----------------|----------|
| TU-1 | platform-user | View and update user notification preferences, quiet hours, and default urgency | User account settings | J-1, J-2, J-3, J-4 |

### Sample data

| ID | Screen | Purpose | Starting state |
|----|--------|---------|----------------|
| DATA-1 | SCR-1 | Populated preferences | Standard notification preferences loaded with category toggles, quiet hours disabled, and High default urgency |
| DATA-2 | SCR-1 | Saved confirmation | Success alert visible confirming notification preferences and quiet hours have been applied |
| DATA-3 | SCR-1 | Quiet hours active | Quiet hours enabled (22:00 to 08:00) with Critical fallback urgency |
| DATA-4 | SCR-1 | Unconfigured empty state | Empty state illustration and action when no notification channels are configured for the user |
| DATA-5 | SCR-1 | Preferences load error | Danger empty state alert indicating preferences failed to load with retry button |
| DATA-6 | SCR-1 | Save sync error | Danger banner indicating changes could not be saved to the platform service |
