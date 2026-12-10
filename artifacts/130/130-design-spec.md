# Design Spec: User Profile Settings Page

## Screens

### SCR-1 — User profile settings
Route: `/settings/profile`
STRAT AC: #1, #2, #3, #4, #5, #6, #7

```html
<h1>Profile Settings</h1>
<p>Manage your account information, preferences, and connected services.</p>

<div class="pf-v6-c-card" id="personal-info-card">
  <h2>Personal Information</h2>
  <form id="personal-info-form">
    <label for="profile-display-name">Display name *</label>
    <input type="text" id="profile-display-name" value="Alex Morgan" required />
    <label for="profile-email">Email address *</label>
    <input type="email" id="profile-email" value="alex.morgan@example.com" required />
    <span class="pf-v6-c-badge" id="email-status-badge">Verified</span>
    <label for="profile-job-title">Job title</label>
    <input type="text" id="profile-job-title" value="Senior Platform Engineer" />
    <label for="profile-avatar-upload">Avatar</label>
    <img id="avatar-preview-img" alt="Avatar preview" />
    <input type="file" id="profile-avatar-upload" accept="image/*" />
    <button type="submit" id="save-profile-btn">Save changes</button>
    <button type="button" id="reset-profile-btn">Cancel</button>
  </form>
</div>

<div class="pf-v6-c-card" id="preferences-card">
  <h2>Preferences</h2>
  <input type="checkbox" id="pref-dark-mode" />
  <label for="pref-dark-mode">Dark mode</label>
  <input type="checkbox" id="pref-compact-table" />
  <label for="pref-compact-table">Compact table view</label>
  <input type="checkbox" id="pref-auto-refresh" checked />
  <label for="pref-auto-refresh">Auto-refresh dashboards</label>
  <label for="pref-default-page">Default landing page</label>
  <select id="pref-default-page">
    <option value="Dashboard" selected>Dashboard</option>
    <option value="Projects">Projects</option>
    <option value="Pipelines">Pipelines</option>
  </select>
</div>

<div class="pf-v6-c-card" id="connected-services-card">
  <h2>Connected Services</h2>
  <div id="service-row-github">
    <strong>GitHub</strong>
    <span id="service-status-badge-github">Connected</span>
    <span id="meta-github">Linked account: @alexmorgan-dev • Last synced: Today at 10:42 AM</span>
    <button id="disconnect-btn-github">Disconnect</button>
  </div>
  <div id="service-row-gitlab">
    <strong>GitLab</strong>
    <span id="service-status-badge-gitlab">Connected</span>
    <span id="meta-gitlab">Linked account: @alex.morgan • Last synced: Yesterday at 3:15 PM</span>
    <button id="disconnect-btn-gitlab">Disconnect</button>
  </div>
  <div id="service-row-google">
    <strong>Google</strong>
    <span id="service-status-badge-google">Disconnected</span>
    <span id="meta-google">Not linked to any account</span>
    <button id="connect-btn-google">Connect</button>
  </div>
</div>
```

#### State: empty (`empty`)
STRAT AC: #5

```html
<div class="pf-v6-c-card" id="connected-services-card">
  <h2>Connected Services</h2>
  <div id="empty-services-state" class="pf-v6-c-empty-state">
    <h3>No connected services yet</h3>
    <p>Connect your developer accounts to synchronize repositories, trigger automated pipelines, and manage access tokens seamlessly.</p>
    <button id="empty-connect-github-btn">Connect GitHub</button>
  </div>
</div>
```

#### State: loading (`loading`)
STRAT AC: #6

```html
<div class="pf-v6-c-skeleton" style="width: 280px; height: 32px;"></div>
<div class="pf-v6-c-card" id="loading-personal-info-card">
  <div class="pf-v6-c-skeleton" style="width: 200px; height: 24px;"></div>
  <div class="pf-v6-c-skeleton" style="width: 100%; height: 36px;"></div>
</div>
<div class="pf-v6-c-card" id="loading-preferences-card">
  <div class="pf-v6-c-skeleton" style="width: 160px; height: 24px;"></div>
  <div class="pf-v6-c-skeleton" style="width: 50%; height: 24px;"></div>
</div>
<div class="pf-v6-c-card" id="loading-connected-services-card">
  <div class="pf-v6-c-skeleton" style="width: 180px; height: 24px;"></div>
  <div class="pf-v6-c-skeleton" style="width: 100%; height: 48px;"></div>
</div>
```

#### State: error (`error`)
STRAT AC: #7

```html
<div class="pf-v6-c-card" id="personal-info-card">
  <h2>Personal Information</h2>
  <div class="pf-v6-c-alert pf-m-danger pf-m-inline" id="save-error-alert">
    <h3>Failed to save profile changes</h3>
    <p>An unexpected server error occurred while updating your profile. Check your network connection and click Retry.</p>
    <a id="retry-save-link">Retry save</a>
  </div>
</div>
```

## Journeys

### J-1 — Update profile
Persona: platform-user
STRAT AC: #1, #2, #7

1. **Navigate to Profile Settings** — Screen SCR-1 (`/settings/profile`)
2. **Edit display name** — Screen SCR-1 (`/settings/profile`); fill `#profile-display-name` with "Alex Morgan"
3. **Save profile** — Screen SCR-1 (`/settings/profile`); click "Save changes" (`#save-profile-btn`); verify inline success alert (`#save-success-alert`)

**Outcome:** Personal information is saved and inline success alert is displayed.

### J-2 — Toggle preference
Persona: platform-user
STRAT AC: #3

1. **View Preferences** — Screen SCR-1 (`/settings/profile`)
2. **Switch dark mode** — Screen SCR-1 (`/settings/profile`); toggle `#pref-dark-mode`; verify theme updates and toast notification appears

**Outcome:** Preference is saved automatically with immediate theme update and toast confirmation.

### J-3 — Connect service
Persona: platform-user
STRAT AC: #4, #5

1. **View Connected Services** — Screen SCR-1 (`/settings/profile`)
2. **Connect service** — Screen SCR-1 (`/settings/profile`); click "Connect" next to Google (`#connect-btn-google`); simulated OAuth completes; status badge updates to Connected with username and sync time

**Outcome:** Service connection status updates in real time to connected with timestamp.

### J-4 — Disconnect service
Persona: platform-user
STRAT AC: #4

1. **Open disconnect modal** — Screen SCR-1 (`/settings/profile`); click "Disconnect" on connected service (`#disconnect-btn-github`); confirmation modal opens
2. **Confirm disconnection** — Screen SCR-1 (`/settings/profile`); click "Disconnect" in dialog (`#modal-confirm-disconnect-btn`); modal closes and status updates to Disconnected

**Outcome:** Service is disconnected with linked account details removed.

## Out of scope

None stated in the source.

## Test environment

### Roles

| ID | Role | Permissions | Resource scope | Journeys |
|----|------|-------------|----------------|----------|
| TU-1 | platform-user | View and update profile settings, toggle preferences, connect and disconnect OAuth services | Account settings and integrations | J-1, J-2, J-3, J-4 |

### Sample data

| ID | Screen | Purpose | Starting state |
|----|--------|---------|----------------|
| DATA-1 | SCR-1 | Populated profile | Default profile with populated personal information, preferences, and connected services |
| DATA-2 | SCR-1 | Empty state | New user profile with no connected OAuth services showing setup guidance |
| DATA-3 | SCR-1 | Loading state | Skeleton cards representing data fetch in progress |
| DATA-4 | SCR-1 | Save error state | Profile save failure inline danger alert with retry action |
