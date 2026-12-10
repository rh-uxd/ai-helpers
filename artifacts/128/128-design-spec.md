# Design Spec: User Profile Settings

## Screens

### SCR-1 — User profile settings
Route: `/`
STRAT AC: #1, #2, #3, #4, #5, #6, #7

```html
<main id="main-content">
  <h1 id="heading-profile-settings">Profile Settings</h1>
  <p>Manage your personal profile, console display preferences, and external OAuth integrations in one place.</p>

  <!-- Personal Information Card -->
  <div id="card-personal-info">
    <h2>Personal Information</h2>
    <form id="personal-info-form">
      <div>
        <label for="personal-avatar">Profile Avatar</label>
        <img id="avatar-preview" alt="Profile avatar preview" />
        <input type="file" id="personal-avatar" accept="image/*" />
        <button id="btn-upload-avatar">Upload photo</button>
      </div>

      <div>
        <label for="personal-name">Display Name *</label>
        <input type="text" id="personal-name" value="Alex Rivera" required />
      </div>

      <div>
        <label for="personal-email">Email Address *</label>
        <span id="email-badge">Verified</span>
        <input type="email" id="personal-email" value="alex.rivera@example.com" required />
        <div id="email-error-message" style="display: none;">Please enter a valid email address.</div>
      </div>

      <div>
        <label for="personal-title">Job Title</label>
        <input type="text" id="personal-title" value="Platform Engineer" />
      </div>

      <div id="personal-success-alert" style="display: none;">
        <h4>Profile information saved successfully.</h4>
      </div>

      <div id="personal-error-alert" style="display: none;">
        <h4>Failed to save profile changes.</h4>
        <button id="personal-retry-btn">Retry save</button>
      </div>

      <button id="personal-save-btn">Save changes</button>
    </form>
  </div>

  <!-- Preferences Card -->
  <div id="card-preferences">
    <h2>Preferences</h2>
    <div>
      <label for="pref-dark-mode">Dark mode</label>
      <input type="checkbox" id="pref-dark-mode" />
    </div>

    <div>
      <label for="pref-compact-view">Compact table view</label>
      <input type="checkbox" id="pref-compact-view" />
    </div>

    <div>
      <label for="pref-auto-refresh">Auto-refresh dashboards</label>
      <input type="checkbox" id="pref-auto-refresh" checked />
    </div>

    <div>
      <label for="pref-landing-page">Default landing page</label>
      <select id="pref-landing-page">
        <option value="Dashboard" selected>Dashboard</option>
        <option value="Projects">Projects</option>
        <option value="Pipelines">Pipelines</option>
      </select>
    </div>
  </div>

  <!-- Connected Services Card -->
  <div id="card-connected-services">
    <h2>Connected Services</h2>
    <div id="services-list-container">
      <div id="service-row-github">
        <strong>GitHub</strong>
        <span id="service-github-badge">Connected</span>
        <span id="service-github-user">@alexrivera-gh</span>
        <span id="service-github-sync">Today at 2:15 PM</span>
        <span id="service-github-connected">
          <button id="btn-disconnect-github">Disconnect</button>
        </span>
        <span id="service-github-disconnected" style="display: none;">
          <button id="btn-connect-github">Connect</button>
        </span>
      </div>

      <div id="service-row-gitlab">
        <strong>GitLab</strong>
        <span id="service-gitlab-badge">Disconnected</span>
        <span id="service-gitlab-connected" style="display: none;">
          <button id="btn-disconnect-gitlab">Disconnect</button>
        </span>
        <span id="service-gitlab-disconnected">
          <button id="btn-connect-gitlab">Connect</button>
        </span>
      </div>

      <div id="service-row-google">
        <strong>Google</strong>
        <span id="service-google-badge">Connected</span>
        <span id="service-google-user">alex.rivera@gmail.com</span>
        <span id="service-google-sync">Today at 10:00 AM</span>
        <span id="service-google-connected">
          <button id="btn-disconnect-google">Disconnect</button>
        </span>
        <span id="service-google-disconnected" style="display: none;">
          <button id="btn-connect-google">Connect</button>
        </span>
      </div>
    </div>

    <!-- Empty State -->
    <div id="services-empty-state" style="display: none;">
      <h3>No connected services</h3>
      <p>Connect an OAuth service like GitHub or GitLab to import repositories.</p>
      <button id="btn-empty-connect-first">Connect GitHub service</button>
    </div>
  </div>

  <!-- Toast Notification -->
  <div id="toast-container">
    <div id="toast-notification" style="display: none;">
      <h4 id="toast-title">Preference saved</h4>
    </div>
  </div>

  <!-- Disconnect Modal -->
  <div id="disconnect-modal-backdrop" style="display: none;">
    <div id="disconnect-confirm-modal" role="dialog" aria-modal="true" aria-labelledby="disconnect-modal-title">
      <h2 id="disconnect-modal-title">Disconnect Service</h2>
      <button id="btn-close-modal">✕</button>
      <div id="disconnect-modal-desc">
        Are you sure you want to disconnect <strong id="disconnect-target-name">Google</strong>?
      </div>
      <button id="btn-confirm-disconnect">Disconnect service</button>
      <button id="btn-cancel-disconnect">Cancel</button>
    </div>
  </div>
</main>
```

#### State: empty-services (`empty-services`)

```html
<div id="card-connected-services">
  <h2>Connected Services</h2>
  <div id="services-empty-state" style="display: block;">
    <h3>No connected services</h3>
    <p>You have not connected any external integrations yet. Connect an OAuth service like GitHub or GitLab to import repositories, synchronize builds, and enable single sign-on.</p>
    <button id="btn-empty-connect-first">Connect GitHub service</button>
  </div>
</div>
```

#### State: loading (`loading`)

```html
<div id="loading-skeleton-view" style="display: block;">
  <div class="pf-v6-c-card">
    <div class="pf-v6-c-skeleton"></div>
  </div>
</div>
```

#### State: save-error (`save-error`)

```html
<div id="personal-error-alert" style="display: flex;">
  <h4>Failed to save profile changes.</h4>
  <p>A server communication error occurred. Please check your network connection and retry.</p>
  <button id="personal-retry-btn">Retry save</button>
</div>
```

#### State: unverified-email (`unverified-email`)

```html
<div class="pf-v6-c-form__group">
  <label for="personal-email">Email Address *</label>
  <span id="email-badge">Unverified</span>
  <input type="email" id="personal-email" value="alex.rivera@unverified-domain.org" />
</div>
```

## Journeys

### J-1 — Update personal profile information
Persona: platform-engineer
STRAT AC: #1, #7

1. **View profile settings** — Screen SCR-1 (`/`)
2. **Edit display name and save** — Screen SCR-1 (`/`); fill `#personal-name` with "Alex Rivera", click `#personal-save-btn`, wait for `#personal-success-alert`

**Outcome:** Personal profile display name is updated and inline success confirmation alert is visible.

### J-2 — Toggle user preferences
Persona: platform-engineer
STRAT AC: #3

1. **Toggle dark mode preference** — Screen SCR-1 (`/`); click `#pref-dark-mode`, wait for `#toast-notification`
2. **Change default landing page** — Screen SCR-1 (`/`); select new option in `#pref-landing-page`

**Outcome:** Dark mode is enabled, landing page selection updates, and toast confirms "Preference saved".

### J-3 — Connect external service
Persona: platform-engineer
STRAT AC: #4

1. **Connect GitHub OAuth integration** — Screen SCR-1 (`/`); click `#btn-connect-github`, wait for `#service-github-connected`

**Outcome:** GitHub OAuth integration connects and displays linked username and sync timestamp.

### J-4 — Disconnect external service
Persona: platform-engineer
STRAT AC: #4

1. **Click disconnect service** — Screen SCR-1 (`/`); click `#btn-disconnect-google`, wait for `#disconnect-confirm-modal` dialog to appear
2. **Confirm service disconnection** — Screen SCR-1 (`/`); click `#btn-confirm-disconnect`, wait for `#service-google-disconnected`

**Outcome:** Service is disconnected and OAuth tokens are revoked.

## Out of scope

None stated in the source.

## Test environment

### Roles

| ID | Role | Permissions | Resource scope | Journeys |
|----|------|-------------|----------------|----------|
| TU-1 | platform-engineer | Manage profile credentials, adjust console preferences, link/unlink OAuth services | User profile and console settings | J-1, J-2, J-3, J-4 |

### Sample data

| ID | Screen | Purpose | Starting state |
|----|--------|---------|----------------|
| DATA-1 | SCR-1 | Populated profile | Populated profile settings with active preferences and connected GitHub and Google services |
| DATA-2 | SCR-1 | Empty connected services | Empty connected services list displaying empty state guidance to connect first service |
| DATA-3 | SCR-1 | Loading skeleton state | Loading state displaying skeleton card placeholders for personal info, preferences, and services |
| DATA-4 | SCR-1 | Save error alert | Personal information card showing inline danger alert on save failure with retry action |
| DATA-5 | SCR-1 | Dark mode active | Profile settings loaded with dark mode active and theme styling applied |
| DATA-6 | SCR-1 | Unverified email | Personal information displaying unverified email status badge and validation warning |
