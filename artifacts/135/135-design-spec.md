# Design Spec: User profile settings page

## Screens

### SCR-1 — User profile settings
Route: `/settings/profile`
STRAT AC: #1, #2, #3, #4

```html
<h1>Profile settings</h1>
<p>Manage your personal profile information, system preferences, and connected third-party integrations.</p>

<!-- Section 1: Personal Information Card -->
<div id="personal-info-card">
  <h2>Personal information</h2>
  <form id="personal-info-form">
    <label for="profile-avatar">Avatar</label>
    <div id="profile-avatar" class="pf-v6-c-avatar"></div>
    <button id="profile-avatar-upload-btn" type="button">Upload new avatar</button>

    <label for="profile-display-name">Display name *</label>
    <input id="profile-display-name" type="text" value="Alex Morgan" required />

    <label for="profile-email">Email *</label>
    <input id="profile-email" type="email" value="alex.morgan@example.com" required />
    <span id="email-verified-badge" class="pf-v6-c-label pf-m-green">Verified</span>

    <label for="profile-job-title">Job title</label>
    <input id="profile-job-title" type="text" value="Principal Platform Engineer" />

    <button id="profile-save-btn" type="submit">Save</button>
    <button id="profile-cancel-btn" type="button">Cancel</button>
    <div id="profile-save-alert" class="pf-v6-c-alert pf-m-success" style="display:none;">
      Profile updated: Your personal information has been saved successfully.
    </div>
  </form>
</div>

<!-- Section 2: Preferences Card -->
<div id="preferences-card">
  <h2>Preferences</h2>
  <form id="preferences-form">
    <label for="pref-dark-mode">Display theme</label>
    <input id="pref-dark-mode" type="checkbox" role="switch" />
    <span>Dark mode disabled</span>

    <label for="pref-compact-table">Table display</label>
    <input id="pref-compact-table" type="checkbox" role="switch" />
    <span>Compact table view disabled</span>

    <label for="pref-auto-refresh">Dashboard refresh</label>
    <input id="pref-auto-refresh" type="checkbox" role="switch" checked />
    <span>Auto-refresh dashboards enabled</span>

    <label for="pref-default-landing-page">Default landing page</label>
    <select id="pref-default-landing-page">
      <option value="Dashboard" selected>Dashboard</option>
      <option value="Projects">Projects</option>
      <option value="Pipelines">Pipelines</option>
    </select>
  </form>
</div>

<!-- Section 3: Connected Services Card -->
<div id="connected-services-card">
  <h2>Connected services</h2>
  <div id="service-row-github">
    <h4>GitHub</h4>
    <span id="info-github">
      <span id="username-github">@alexm-dev</span> • <span id="synced-github">Last synced 10 minutes ago</span>
    </span>
    <span id="status-github" class="pf-v6-c-label pf-m-green">Connected</span>
    <button id="disconnect-github-btn" type="button">Disconnect</button>
  </div>
  <div id="service-row-gitlab">
    <h4>GitLab</h4>
    <span>Not connected</span>
    <span id="status-gitlab" class="pf-v6-c-label pf-m-grey">Disconnected</span>
    <button id="connect-gitlab-btn" type="button">Connect</button>
  </div>
  <div id="service-row-google">
    <h4>Google</h4>
    <span id="info-google">
      <span id="username-google">alex.morgan@company.com</span> • <span id="synced-google">Last synced 1 hour ago</span>
    </span>
    <span id="status-google" class="pf-v6-c-label pf-m-green">Connected</span>
    <button id="disconnect-google-btn" type="button">Disconnect</button>
  </div>
</div>

<!-- Disconnect Confirmation Dialog -->
<div role="dialog" id="disconnect-modal" aria-labelledby="disconnect-modal-title" style="display:none;">
  <h3 id="disconnect-modal-title">Disconnect GitHub</h3>
  <div id="disconnect-modal-body">
    Are you sure you want to disconnect your GitHub account (@alexm-dev)?
  </div>
  <button id="confirm-disconnect-btn" type="button">Disconnect</button>
  <button id="cancel-disconnect-btn" type="button">Cancel</button>
</div>
```

#### State: empty (`empty`)

```html
<h1>Profile settings</h1>
<div id="personal-info-card">
  <h2>Personal information</h2>
  <form id="personal-info-form">
    <div id="profile-avatar" class="pf-v6-c-avatar"></div>
    <button id="profile-avatar-upload-btn" type="button">Upload new avatar</button>
    <input id="profile-display-name" type="text" value="" required />
    <input id="profile-email" type="email" value="" required />
    <span id="email-unverified-badge" class="pf-v6-c-label pf-m-grey">Unverified</span>
    <input id="profile-job-title" type="text" value="" />
    <button id="profile-save-btn" type="submit">Save</button>
  </form>
</div>
<div id="preferences-card">
  <h2>Preferences</h2>
  <select id="pref-default-landing-page">
    <option value="Dashboard" selected>Dashboard</option>
  </select>
</div>
<div id="connected-services-card">
  <h2>Connected services</h2>
  <div id="connected-services-empty-state" class="pf-v6-c-empty-state">
    <div class="pf-v6-c-empty-state__icon"></div>
    <h3>No connected services</h3>
    <div class="pf-v6-c-empty-state__body">
      You do not have any connected third-party integrations yet. Connect your GitHub, GitLab, or Google accounts to sync repositories, trigger automated pipelines, and manage cloud resources.
    </div>
    <button id="connect-github-btn" type="button">Connect GitHub</button>
    <button id="connect-gitlab-btn" type="button">Connect GitLab</button>
    <button id="connect-google-btn" type="button">Connect Google</button>
  </div>
</div>
```

#### State: loading (`loading`)

```html
<h1>Profile settings</h1>
<div id="skeleton-personal-info-card" class="pf-v6-c-card">
  <div class="pf-v6-c-skeleton">Loading personal information title</div>
  <div class="pf-v6-c-skeleton pf-m-circle">Loading avatar</div>
  <div class="pf-v6-c-skeleton">Loading display name field</div>
  <div class="pf-v6-c-skeleton">Loading email field</div>
  <div class="pf-v6-c-skeleton">Loading job title field</div>
  <div class="pf-v6-c-skeleton">Loading save button</div>
</div>
<div id="skeleton-preferences-card" class="pf-v6-c-card">
  <div class="pf-v6-c-skeleton">Loading preferences title</div>
  <div class="pf-v6-c-skeleton">Loading switch 1</div>
  <div class="pf-v6-c-skeleton">Loading switch 2</div>
  <div class="pf-v6-c-skeleton">Loading switch 3</div>
  <div class="pf-v6-c-skeleton">Loading dropdown selector</div>
</div>
<div id="skeleton-connected-services-card" class="pf-v6-c-card">
  <div class="pf-v6-c-skeleton">Loading connected services title</div>
  <div class="pf-v6-c-skeleton">Loading service rows</div>
</div>
```

#### State: error (`error`)

```html
<h1>Profile settings</h1>
<div id="personal-info-card">
  <h2>Personal information</h2>
  <div id="profile-save-error-alert" class="pf-v6-c-alert pf-m-danger">
    <h4>Failed to save profile changes</h4>
    <p>An unexpected network error occurred while communicating with the server. Please check your connection and retry.</p>
    <button id="profile-retry-save-btn" type="button">Retry</button>
  </div>
  <form id="personal-info-form">
    <input id="profile-display-name" type="text" value="Alex Morgan" />
    <input id="profile-email" type="email" value="alex.morgan@example.com" />
    <input id="profile-job-title" type="text" value="Principal Platform Engineer" />
    <button id="profile-save-btn" type="submit">Save</button>
  </form>
</div>
```

## Journeys

### J-1 — Update profile
Persona: platform-user
STRAT AC: #1, #2

1. **Navigate to Settings > Profile** — Screen SCR-1 (`/settings/profile`)
2. **Edit display name and save** — Screen SCR-1 (`/settings/profile`); fill `#profile-display-name` with "Alex Morgan", click `#profile-save-btn`; `#profile-save-alert` is visible

**Outcome:** Personal information is saved and an inline success alert confirms the update.

### J-2 — Toggle preference
Persona: platform-user
STRAT AC: #3

1. **View preferences card** — Screen SCR-1 (`/settings/profile`)
2. **Toggle dark mode switch** — Screen SCR-1 (`/settings/profile`); click `#pref-dark-mode`; toast notification `.pf-v6-c-alert` confirms preference saved

**Outcome:** Dark mode theme is applied immediately and a confirmation toast notification appears.

### J-3 — Connect service
Persona: platform-user
STRAT AC: #4

1. **View connected services card** — Screen SCR-1 (`/settings/profile`)
2. **Click connect next to GitHub** — Screen SCR-1 (`/settings/profile`); click `#connect-github-btn`; `#status-github` updates to connected

**Outcome:** GitHub OAuth flow completes simulated connection and status updates to connected with username and sync timestamp.

### J-4 — Disconnect service
Persona: platform-user
STRAT AC: #4

1. **Click disconnect on connected service** — Screen SCR-1 (`/settings/profile`); click `#disconnect-github-btn`; confirmation modal `[role="dialog"]` appears
2. **Confirm disconnection in modal** — Screen SCR-1 (`/settings/profile`); click `#confirm-disconnect-btn`; modal closes and `#status-github` updates to disconnected

**Outcome:** Service is disconnected, account credentials removed from view, and toast notification confirms disconnection.

## Out of scope

None stated in the source.

## Test environment

### Roles

| ID | Role | Permissions | Resource scope | Journeys |
|----|------|-------------|----------------|----------|
| TU-1 | platform-user | Edit profile, modify preferences, connect and disconnect integrations | User account settings | J-1, J-2, J-3, J-4 |

### Sample data

| ID | Screen | Purpose | Starting state |
|----|--------|---------|----------------|
| DATA-1 | SCR-1 | Populated profile | Populated profile settings with active integrations and preferences |
| DATA-2 | SCR-1 | Empty connected services | New user with no connected services and guidance to connect first service |
| DATA-3 | SCR-1 | Loading skeleton | Skeleton cards while profile data loads |
| DATA-4 | SCR-1 | Save error state | Inline error alert on profile save failure with retry option |
