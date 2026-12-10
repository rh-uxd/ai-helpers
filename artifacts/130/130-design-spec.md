# Design Spec: User Profile Settings Page

## Screens

### SCR-1 — User profile settings
Route: `/settings/profile`
STRAT AC: #1, #2, #3, #4, #5, #6, #7

```html
<div class="pf-v6-c-page" data-ouia-component-id="user-profile-page">
  <header class="pf-v6-c-masthead">
    <span class="pf-v6-c-masthead__brand">Cloud Platform Console</span>
    <div class="prototype-state-bar" data-ouia-component-id="prototype-state-bar">
      <span>State:</span>
      <button data-ouia-component-id="state-btn-default">Default</button>
      <button data-ouia-component-id="state-btn-empty">Empty</button>
      <button data-ouia-component-id="state-btn-loading">Loading</button>
      <button data-ouia-component-id="state-btn-error">Error</button>
    </div>
  </header>

  <aside class="pf-v6-c-page__sidebar">
    <nav class="pf-v6-c-nav">
      <ul>
        <li><a href="#overview">Overview</a></li>
        <li class="pf-m-expanded">
          <span>Settings</span>
          <ul>
            <li class="pf-m-current"><a href="/settings/profile">Profile</a></li>
            <li><a href="#security">Security & Access</a></li>
            <li><a href="#notifications">Notifications</a></li>
          </ul>
        </li>
        <li><a href="#billing">Billing & Plans</a></li>
      </ul>
    </nav>
  </aside>

  <main class="pf-v6-c-page__main">
    <section class="pf-v6-c-page__main-section">
      <h1 data-ouia-component-id="profile-page-title">User profile settings</h1>
      <p>Manage your account identity, interface preferences, and connected external developer tools.</p>
    </section>

    <section class="pf-v6-c-page__main-section">
      <!-- Section 1: Personal Information -->
      <div class="pf-v6-c-card" data-ouia-component-id="personal-info-card">
        <div class="pf-v6-c-card__title">Personal information</div>
        <div class="pf-v6-c-card__body">
          <form>
            <div class="pf-v6-c-form__group">
              <label>Avatar</label>
              <img src="avatar.png" alt="Profile Avatar" class="pf-v6-c-avatar" />
              <button type="button" data-ouia-component-id="avatar-upload-btn">Upload avatar</button>
              <button type="button" data-ouia-component-id="avatar-sample-btn">Choose sample photo</button>
            </div>
            <div class="pf-v6-c-form__group">
              <label for="profile-display-name">Display name *</label>
              <input type="text" id="profile-display-name" data-ouia-component-id="display-name-input" value="Alex Morgan" required />
            </div>
            <div class="pf-v6-c-form__group">
              <label for="profile-email">Email address *</label>
              <input type="email" id="profile-email" data-ouia-component-id="email-input" value="alex.morgan@platform.example.com" required />
              <span class="pf-v6-c-label pf-m-green" data-ouia-component-id="email-verified-badge">Verified</span>
            </div>
            <div class="pf-v6-c-form__group">
              <label for="profile-job-title">Job title</label>
              <input type="text" id="profile-job-title" data-ouia-component-id="job-title-input" value="Senior Platform Engineer" />
            </div>
          </form>
        </div>
        <div class="pf-v6-c-card__footer">
          <button type="button" class="pf-v6-c-button pf-m-primary" data-ouia-component-id="save-profile-btn">Save changes</button>
        </div>
      </div>

      <!-- Section 2: Preferences -->
      <div class="pf-v6-c-card" data-ouia-component-id="preferences-card">
        <div class="pf-v6-c-card__title">Preferences</div>
        <div class="pf-v6-c-card__body">
          <form>
            <div class="pf-v6-c-switch">
              <input type="checkbox" id="pref-dark-mode" data-ouia-component-id="pref-dark-mode-switch" />
              <label for="pref-dark-mode">Dark mode</label>
            </div>
            <div class="pf-v6-c-switch">
              <input type="checkbox" id="pref-compact-table" data-ouia-component-id="pref-compact-table-switch" />
              <label for="pref-compact-table">Compact table view</label>
            </div>
            <div class="pf-v6-c-switch">
              <input type="checkbox" id="pref-auto-refresh" checked data-ouia-component-id="pref-auto-refresh-switch" />
              <label for="pref-auto-refresh">Auto-refresh dashboards</label>
            </div>
            <div class="pf-v6-c-form__group">
              <label for="pref-default-landing-page">Default landing page</label>
              <select id="pref-default-landing-page" data-ouia-component-id="pref-landing-page-select">
                <option value="Dashboard" selected>Dashboard</option>
                <option value="Projects">Projects</option>
                <option value="Pipelines">Pipelines</option>
              </select>
            </div>
          </form>
        </div>
      </div>

      <!-- Section 3: Connected Services -->
      <div class="pf-v6-c-card" data-ouia-component-id="connected-services-card">
        <div class="pf-v6-c-card__title">Connected services</div>
        <div class="pf-v6-c-card__body">
          <div data-ouia-component-id="service-row-github">
            <span>GitHub</span>
            <span>@alex-morgan-dev</span>
            <span>Last synced 10 minutes ago</span>
            <span class="pf-v6-c-label pf-m-green" data-ouia-component-id="service-status-badge-github">Connected</span>
            <button type="button" data-ouia-component-id="service-disconnect-github">Disconnect</button>
          </div>
          <div data-ouia-component-id="service-row-gitlab">
            <span>GitLab</span>
            <span class="pf-v6-c-label pf-m-grey" data-ouia-component-id="service-status-badge-gitlab">Disconnected</span>
            <button type="button" data-ouia-component-id="service-connect-gitlab">Connect</button>
          </div>
          <div data-ouia-component-id="service-row-google">
            <span>Google</span>
            <span>alex.morgan@gmail.com</span>
            <span>Last synced 2 hours ago</span>
            <span class="pf-v6-c-label pf-m-green" data-ouia-component-id="service-status-badge-google">Connected</span>
            <button type="button" data-ouia-component-id="service-disconnect-google">Disconnect</button>
          </div>
        </div>
      </div>
    </section>
  </main>
</div>
```

#### State: empty (`empty`)

```html
<div class="pf-v6-c-empty-state" data-ouia-component-id="connected-services-empty-state">
  <div class="pf-v6-c-empty-state__icon">ExternalLink</div>
  <h4 class="pf-v6-c-empty-state__title">No connected services</h4>
  <div class="pf-v6-c-empty-state__body">
    You haven't connected any OAuth integrations yet. Link your GitHub, GitLab, or Google accounts to enable single sign-on, automated source sync, and pipeline triggers.
  </div>
  <div class="pf-v6-c-empty-state__footer">
    <button class="pf-v6-c-button pf-m-primary" data-ouia-component-id="connect-first-service-btn">
      Connect GitHub account
    </button>
  </div>
</div>
```

#### State: loading (`loading`)

```html
<div data-ouia-component-id="loading-skeleton-view">
  <div class="pf-v6-c-card">
    <div class="pf-v6-c-skeleton pf-m-width-220">Loading Personal Information</div>
  </div>
  <div class="pf-v6-c-card">
    <div class="pf-v6-c-skeleton pf-m-width-160">Loading Preferences</div>
  </div>
  <div class="pf-v6-c-card">
    <div class="pf-v6-c-skeleton pf-m-width-200">Loading Connected Services</div>
  </div>
</div>
```

#### State: error (`error`)

```html
<div class="pf-v6-c-alert pf-m-danger" data-ouia-component-id="profile-save-error-alert">
  <div class="pf-v6-c-alert__title">Unable to save profile changes</div>
  <div class="pf-v6-c-alert__description">
    The profile service is temporarily unavailable. Please verify your connection and try again.
  </div>
  <div class="pf-v6-c-alert__action">
    <a href="#" data-ouia-component-id="profile-retry-link">Retry</a>
  </div>
</div>
```

## Journeys

### J-1 — Update profile
Persona: platform-user
STRAT AC: #1, #2, #7

1. **Navigate to profile settings** — Screen SCR-1 (`/settings/profile`)
2. **Edit display name and save** — Screen SCR-1 (`/settings/profile`); fill `Alex Morgan Updated` in display name input (`[data-ouia-component-id="display-name-input"]`); click Save changes (`[data-ouia-component-id="save-profile-btn"]`); success alert is visible (`[data-ouia-component-id="profile-save-success-alert"]`)

**Outcome:** User profile display name is updated and inline success alert confirms the save.

### J-2 — Toggle preference
Persona: platform-user
STRAT AC: #3

1. **Toggle dark mode switch** — Screen SCR-1 (`/settings/profile`); click dark mode toggle (`[data-ouia-component-id="pref-dark-mode-switch"]`); theme updates and toast notification appears (`[data-ouia-component-id="preference-toast-alert"]`)

**Outcome:** Dark mode theme is applied immediately and subtle toast confirms preference saved.

### J-3 — Connect service
Persona: platform-user
STRAT AC: #4, #5

1. **Connect GitHub OAuth integration** — Screen SCR-1 (`/settings/profile`); click Connect next to GitHub (`[data-ouia-component-id="service-connect-github"]`); OAuth handshake completes; status badge updates to Connected (`[data-ouia-component-id="service-status-badge-github"]`) with linked username and sync timestamp

**Outcome:** Service connects, real-time status transitions to Connected with account username and timestamp.

### J-4 — Disconnect service
Persona: platform-user
STRAT AC: #4

1. **Open disconnect confirmation modal** — Screen SCR-1 (`/settings/profile`); click Disconnect next to Google (`[data-ouia-component-id="service-disconnect-google"]`); confirmation modal appears (`[data-ouia-component-id="disconnect-confirmation-modal"]`)
2. **Confirm service disconnection** — Screen SCR-1 (`/settings/profile`); click Disconnect service button (`[data-ouia-component-id="confirm-disconnect-btn"]`); modal closes and Google status badge changes to Disconnected

**Outcome:** Service is disconnected following user confirmation and account access is revoked.

## Out of scope

- Bulk account export or deletion
- Password change flow (managed by separate identity provider / SSO)
- Multi-factor authentication setup

## Test environment

### Roles

| ID | Role | Permissions | Resource scope | Journeys |
|----|------|-------------|----------------|----------|
| TU-1 | platform-user | View and update profile information, toggle preferences, connect and disconnect OAuth services | User account profile and integrations | J-1, J-2, J-3, J-4 |

### Sample data

| ID | Screen | Purpose | Starting state |
|----|--------|---------|----------------|
| DATA-1 | SCR-1 | Populated profile | Existing user account with name, verified email, active preferences, and connected GitHub/Google services |
| DATA-2 | SCR-1 | Empty state | New user account with unverified email and zero connected OAuth integrations |
| DATA-3 | SCR-1 | Loading state | Skeleton cards showing pending data fetch across all three sections |
| DATA-4 | SCR-1 | Error state | Save failure simulation with inline danger alert and retry action link |
