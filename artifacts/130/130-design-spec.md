# Design Spec: User Profile Settings Page

## Screens

### SCR-1 — Profile settings page
Route: `/settings/profile`
STRAT AC: #1, #2, #3, #4, #5, #6, #7

```html
<h1>User profile settings</h1>
<p>Manage your personal information, interface preferences, and connected third-party integrations.</p>

<!-- Personal information card -->
<section aria-labelledby="personal-info-title">
  <h2 id="personal-info-title">Personal information</h2>
  <form>
    <label for="avatar-file-input">Profile picture</label>
    <img src="/avatar-preview.png" alt="Avatar preview" />
    <button type="button" id="upload-avatar-btn">Choose photo</button>
    <span>JPG, GIF, or PNG. Maximum size 2MB. Preview updates immediately.</span>

    <label for="personal-info-name">Display name *</label>
    <input id="personal-info-name" type="text" value="Alex Morgan" required />

    <label for="personal-info-email">Email address *</label>
    <input id="personal-info-email" type="email" value="alex.morgan@example.com" required />
    <span class="badge badge-success">Verified</span>

    <label for="personal-info-title">Job title</label>
    <input id="personal-info-title" type="text" value="Senior Platform Engineer" />

    <button type="submit" id="personal-info-save-btn">Save personal info</button>
  </form>
</section>

<!-- Preferences card -->
<section aria-labelledby="preferences-title">
  <h2 id="preferences-title">Preferences</h2>
  <form>
    <label for="pref-dark-mode">Dark mode</label>
    <input type="checkbox" id="pref-dark-mode" role="switch" />

    <label for="pref-compact-table">Compact table view</label>
    <input type="checkbox" id="pref-compact-table" role="switch" />

    <label for="pref-auto-refresh">Auto-refresh dashboards</label>
    <input type="checkbox" id="pref-auto-refresh" role="switch" checked />

    <label for="pref-landing-page">Default landing page</label>
    <select id="pref-landing-page">
      <option value="Dashboard" selected>Dashboard</option>
      <option value="Projects">Projects</option>
      <option value="Pipelines">Pipelines</option>
    </select>
  </form>
</section>

<!-- Connected services card -->
<section aria-labelledby="connected-services-title">
  <h2 id="connected-services-title">Connected services</h2>
  <ul>
    <li id="service-row-github">
      <span>GitHub</span>
      <span class="badge badge-success" id="service-status-github">Connected</span>
      <span>Linked account: <strong>alexmorgan-dev</strong> • Last synced 10 minutes ago</span>
      <button type="button" id="disconnect-btn-github">Disconnect</button>
    </li>
    <li id="service-row-gitlab">
      <span>GitLab</span>
      <span class="badge" id="service-status-gitlab">Disconnected</span>
      <span>Not connected. Authorize integration to sync data.</span>
      <button type="button" id="connect-btn-gitlab">Connect</button>
    </li>
    <li id="service-row-google">
      <span>Google</span>
      <span class="badge badge-success" id="service-status-google">Connected</span>
      <span>Linked account: <strong>alex.m@gmail.com</strong> • Last synced 1 hour ago</span>
      <button type="button" id="disconnect-btn-google">Disconnect</button>
    </li>
  </ul>
</section>

<!-- Disconnect Confirmation Dialog -->
<div role="dialog" aria-labelledby="disconnect-modal-title" aria-describedby="disconnect-modal-body" hidden>
  <h2 id="disconnect-modal-title">Disconnect service?</h2>
  <p id="disconnect-modal-body">Are you sure you want to disconnect this service? Automated synchronization will be suspended.</p>
  <button type="button" id="confirm-disconnect-btn">Disconnect service</button>
  <button type="button">Cancel</button>
</div>
```

#### State: empty (`empty`)

```html
<h1>User profile settings</h1>
<section aria-labelledby="connected-services-title">
  <h2 id="connected-services-title">Connected services</h2>
  <div id="services-empty-state">
    <h3>No connected services</h3>
    <p>You have not connected any external accounts yet. Connect your first service below to link repositories, pipeline data, and team credentials.</p>
    <button type="button" id="connect-first-github-btn">Connect GitHub</button>
  </div>
</section>
```

#### State: loading (`loading`)

```html
<h1>User profile settings</h1>
<div id="loading-skeleton-personal" aria-busy="true">
  <div class="skeleton-title"></div>
  <div class="skeleton-avatar"></div>
  <div class="skeleton-input"></div>
  <div class="skeleton-input"></div>
</div>
<div id="loading-skeleton-preferences" aria-busy="true">
  <div class="skeleton-switch"></div>
  <div class="skeleton-switch"></div>
  <div class="skeleton-select"></div>
</div>
<div id="loading-skeleton-services" aria-busy="true">
  <div class="skeleton-row"></div>
  <div class="skeleton-row"></div>
</div>
```

#### State: error (`error`)

```html
<div class="alert alert-danger" id="profile-load-error-alert" role="alert">
  <h3>Failed to load user profile</h3>
  <p>We encountered an issue communicating with the profile service. Please verify your network connection or retry.</p>
  <button type="button" id="error-state-retry-btn">Retry loading profile</button>
</div>
```

## Journeys

### J-1 — Update profile
Persona: platform-engineer
STRAT AC: #1, #7

1. **Navigate to profile settings** — Screen SCR-1 (`/settings/profile`)
2. **Edit display name and save** — Screen SCR-1 (`/settings/profile`); fill "#personal-info-name" with "Alex Morgan Updated"; click "#personal-info-save-btn"; wait for "#personal-info-success-alert" visible

**Outcome:** Personal information is saved and confirmed with an inline success alert.

### J-2 — Toggle preference
Persona: platform-engineer
STRAT AC: #3

1. **View user preferences** — Screen SCR-1 (`/settings/profile`)
2. **Toggle dark mode switch** — Screen SCR-1 (`/settings/profile`); click "#pref-dark-mode"; wait for toast alert ".pf-v6-c-alert--toast" visible

**Outcome:** Preference automatically persists and displays a confirmation toast.

### J-3 — Connect service
Persona: platform-engineer
STRAT AC: #4

1. **View connected services** — Screen SCR-1 (`/settings/profile`)
2. **Connect GitHub integration** — Screen SCR-1 (`/settings/profile`); click "#connect-btn-github"; wait for "#service-status-github" badge to indicate Connected

**Outcome:** GitHub OAuth integration connects and displays username with last synced timestamp.

### J-4 — Disconnect service
Persona: platform-engineer
STRAT AC: #4

1. **View connected services list** — Screen SCR-1 (`/settings/profile`)
2. **Open disconnect confirmation modal** — Screen SCR-1 (`/settings/profile`); click "#disconnect-btn-google"; modal dialog appears
3. **Confirm service disconnection** — Screen SCR-1 (`/settings/profile`); click "#confirm-disconnect-btn"; dialog closes and button reverts to Connect

**Outcome:** OAuth connection is removed and service reflects Disconnected state.

## Out of scope

None stated in the source.

## Test environment

### Roles

| ID | Role | Permissions | Resource scope | Journeys |
|----|------|-------------|----------------|----------|
| TU-1 | platform-engineer | Manage personal details, update interface preferences, connect/disconnect OAuth services | User account profile and settings | J-1, J-2, J-3, J-4 |

### Sample data

| ID | Screen | Purpose | Starting state |
|----|--------|---------|----------------|
| DATA-1 | SCR-1 | Populated profile | Standard loaded profile with personal info, saved preferences, and active connected services |
| DATA-2 | SCR-1 | Empty state | Profile settings with no OAuth services connected, showing guidance to connect first service |
| DATA-3 | SCR-1 | Loading state | Skeleton placeholder cards displayed while profile data is loading |
| DATA-4 | SCR-1 | Error state | Error banner indicating failure to load user profile with retry option |
