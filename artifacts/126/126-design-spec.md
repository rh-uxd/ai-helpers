# Design Spec: Quick actions toolbar for resource management

## Screens

### SCR-1 — Resource management list
Route: `/index.html`
STRAT AC: #1, #2, #3, #4, #5, #6, #7, #8

```html
<h1>Pods</h1>
<p>Manage and monitor pod workloads in project <strong>production-apps</strong>. Select items to perform quick bulk operations.</p>
<button id="btn-create-pod" data-ouia-component-id="create-resource-button">Create Pod</button>

<div id="table-container">
  <input type="text" placeholder="Search by name or label..." />
  <select><option>Status: All</option></select>
  <span id="table-item-count">Showing 8 items</span>

  <table id="resource-table" role="grid">
    <thead>
      <tr>
        <th><input type="checkbox" id="select-all-resources" data-ouia-component-id="select-all-resources" /></th>
        <th>Name</th>
        <th>Status</th>
        <th>Project</th>
        <th>Labels</th>
        <th>Restarts</th>
        <th>Age</th>
      </tr>
    </thead>
    <tbody id="resource-table-body">
      <tr id="row-pod-alpha">
        <td><input type="checkbox" id="select-pod-pod-alpha" data-ouia-component-id="select-pod-pod-alpha" /></td>
        <td>pod-alpha</td>
        <td><span id="status-pod-alpha">Stopped</span></td>
        <td>production-apps</td>
        <td id="labels-pod-alpha">tier: frontend</td>
        <td>3</td>
        <td>4 days</td>
      </tr>
      <tr id="row-pod-beta">
        <td><input type="checkbox" id="select-pod-pod-beta" data-ouia-component-id="select-pod-pod-beta" /></td>
        <td>pod-beta</td>
        <td><span id="status-pod-beta">Running</span></td>
        <td>production-apps</td>
        <td id="labels-pod-beta">tier: backend</td>
        <td>0</td>
        <td>12 days</td>
      </tr>
      <tr id="row-pod-gamma">
        <td><input type="checkbox" id="select-pod-pod-gamma" data-ouia-component-id="select-pod-pod-gamma" /></td>
        <td>pod-gamma</td>
        <td><span id="status-pod-gamma">Stopped</span></td>
        <td>production-apps</td>
        <td id="labels-pod-gamma">tier: api</td>
        <td>1</td>
        <td>2 days</td>
      </tr>
      <tr id="row-pod-delta">
        <td><input type="checkbox" id="select-pod-pod-delta" data-ouia-component-id="select-pod-pod-delta" /></td>
        <td>pod-delta</td>
        <td><span id="status-pod-delta">Running</span></td>
        <td>production-apps</td>
        <td id="labels-pod-delta">tier: cache</td>
        <td>0</td>
        <td>15 days</td>
      </tr>
      <tr id="row-pod-epsilon">
        <td><input type="checkbox" id="select-pod-pod-epsilon" data-ouia-component-id="select-pod-pod-epsilon" /></td>
        <td>pod-epsilon</td>
        <td><span id="status-pod-epsilon">Running</span></td>
        <td>production-apps</td>
        <td id="labels-pod-epsilon">tier: worker</td>
        <td>0</td>
        <td>18 days</td>
      </tr>
      <tr id="row-pod-zeta">
        <td><input type="checkbox" id="select-pod-pod-zeta" data-ouia-component-id="select-pod-pod-zeta" /></td>
        <td>pod-zeta</td>
        <td><span id="status-pod-zeta">Stopped</span></td>
        <td>production-apps</td>
        <td id="labels-pod-zeta">tier: batch</td>
        <td>5</td>
        <td>1 day</td>
      </tr>
      <tr id="row-pod-eta">
        <td><input type="checkbox" id="select-pod-pod-eta" data-ouia-component-id="select-pod-pod-eta" /></td>
        <td>pod-eta</td>
        <td><span id="status-pod-eta">Running</span></td>
        <td>production-apps</td>
        <td id="labels-pod-eta">tier: db-proxy</td>
        <td>0</td>
        <td>9 days</td>
      </tr>
      <tr id="row-pod-theta">
        <td><input type="checkbox" id="select-pod-pod-theta" data-ouia-component-id="select-pod-pod-theta" /></td>
        <td>pod-theta</td>
        <td><span id="status-pod-theta">Running</span></td>
        <td>production-apps</td>
        <td id="labels-pod-theta">tier: auth</td>
        <td>0</td>
        <td>22 days</td>
      </tr>
    </tbody>
  </table>
</div>

<!-- Floating Quick Actions Toolbar (hidden on load in default state) -->
<div id="quick-actions-toolbar" data-ouia-component-id="quick-actions-toolbar" role="toolbar" class="hidden">
  <span id="selected-count-badge" data-ouia-component-id="selection-count-badge">0 selected</span>
  <button id="action-clear-selection">✕</button>
  <button id="action-restart" data-ouia-component-id="action-restart">Restart</button>
  <button id="action-stop" data-ouia-component-id="action-stop">Stop</button>
  <button id="action-delete" data-ouia-component-id="action-delete">Delete</button>
  <button id="quick-actions-dropdown-toggle" data-ouia-component-id="quick-actions-dropdown-toggle">Actions ▾</button>
  <div id="quick-actions-menu">
    <button id="menu-item-add-label" data-ouia-component-id="menu-item-add-label">Add label</button>
    <button id="menu-item-move-project" data-ouia-component-id="menu-item-move-project">Move to project</button>
    <button id="menu-item-restart" data-ouia-component-id="menu-item-restart">Restart selected</button>
    <button id="menu-item-stop" data-ouia-component-id="menu-item-stop">Stop selected</button>
    <button id="menu-item-delete" data-ouia-component-id="menu-item-delete">Delete selected</button>
  </div>
</div>

<!-- Confirmation Modal -->
<div id="confirm-modal" data-ouia-component-id="confirm-modal" role="dialog" aria-modal="true">
  <h2 id="confirm-modal-title">Confirm Action</h2>
  <p id="confirm-modal-description">Are you sure you want to perform this action?</p>
  <ul id="confirm-affected-list"></ul>
  <div id="type-to-confirm-container">
    <label for="type-to-confirm-input">To confirm deletion of 5 or more resources, type the project name <strong>production-apps</strong> below:</label>
    <input type="text" id="type-to-confirm-input" data-ouia-component-id="type-to-confirm-input" placeholder="Type 'production-apps' to confirm" />
  </div>
  <button id="confirm-modal-cancel" data-ouia-component-id="confirm-modal-cancel">Cancel</button>
  <button id="confirm-modal-submit" data-ouia-component-id="confirm-modal-submit">Confirm</button>
</div>

<!-- Add Label Modal -->
<div id="label-modal" data-ouia-component-id="label-modal" role="dialog" aria-modal="true">
  <h2 id="label-modal-title">Add Label to Selected Pod(s)</h2>
  <label><input type="radio" name="label-choice" id="label-option-env-prod" data-ouia-component-id="label-option-env-prod" value="tier: frontend" checked /> tier: frontend</label>
  <button id="label-modal-cancel">Cancel</button>
  <button id="label-modal-submit" data-ouia-component-id="label-modal-submit">Apply label</button>
</div>

<!-- Toast Notifications -->
<div id="toast-container">
  <div id="toast-restart-success" data-ouia-component-id="toast-restart-success">3 pods restarting</div>
  <div id="toast-delete-success" data-ouia-component-id="toast-delete-success">7 resources deleted</div>
  <div id="toast-label-success" data-ouia-component-id="toast-label-success">
    Label 'tier: frontend' added to pod-alpha
    <button id="toast-undo-button" data-ouia-component-id="toast-undo-button">Undo</button>
  </div>
  <div id="toast-undo-success" data-ouia-component-id="toast-undo-success">Label change undone</div>
  <div id="toast-stop-success" data-ouia-component-id="toast-stop-success">Pods stopped successfully</div>
</div>
```

#### State: 3 stopped pods selected (`selected-stopped`)

```html
<div id="quick-actions-toolbar" data-ouia-component-id="quick-actions-toolbar" role="toolbar">
  <span id="selected-count-badge" data-ouia-component-id="selection-count-badge">3 selected</span>
  <button id="action-restart" data-ouia-component-id="action-restart">Restart</button>
  <button id="action-stop" data-ouia-component-id="action-stop" disabled aria-disabled="true" title="Selected resources are already stopped">Stop</button>
  <button id="action-delete" data-ouia-component-id="action-delete">Delete</button>
</div>
```

#### State: 7 resources selected (`selected-bulk-delete`)

```html
<div id="quick-actions-toolbar" data-ouia-component-id="quick-actions-toolbar" role="toolbar">
  <span id="selected-count-badge" data-ouia-component-id="selection-count-badge">7 selected</span>
  <button id="action-delete" data-ouia-component-id="action-delete">Delete</button>
</div>
```

#### State: Empty state (`empty`)

```html
<div id="empty-state-container">
  <h2>No resources found</h2>
  <p>No pod resources have been created in project <strong>production-apps</strong> yet. Create your first resource to get started with workload management.</p>
  <button>Create resource</button>
</div>
```

#### State: Loading skeleton (`loading`)

```html
<div id="loading-skeleton-container">
  <div class="skeleton-line"></div>
  <div class="skeleton-line"></div>
  <div class="skeleton-line"></div>
</div>
```

#### State: API action failure (`error`)

```html
<div id="error-alert-container">
  <h4>Bulk action failed: Unable to stop 2 of 4 selected resources</h4>
  <ul>
    <li><strong>pod-alpha</strong>: Resource locked by backup process (code: 409 Conflict)</li>
    <li><strong>pod-beta</strong>: Node communication timeout (code: 504 Gateway Timeout)</li>
  </ul>
  <button>Retry action</button>
</div>
```

## Journeys

### J-1 — Bulk restart stopped pods
Persona: platform-administrator
STRAT AC: #1, #2, #3

1. **Select stopped pods** — Screen SCR-1 (`/index.html`); click `select-pod-pod-alpha`, `select-pod-pod-gamma`, `select-pod-pod-zeta`; quick actions toolbar appears showing "3 selected".
2. **Open restart confirmation dialog** — Screen SCR-1 (`/index.html`); click "Restart" (`action-restart`); confirm dialog (`confirm-modal`) is visible listing the 3 pods.
3. **Confirm restart and observe toast** — Screen SCR-1 (`/index.html`); click "Restart" (`confirm-modal-submit`); success toast (`toast-restart-success`) appears indicating "3 pods restarting".

**Outcome:** The 3 selected pods transition to restarting and a success toast notification confirms the bulk restart.

### J-2 — Bulk delete with type-to-confirm
Persona: platform-administrator
STRAT AC: #1, #3, #4

1. **Select 7 resources exceeding threshold** — Screen SCR-1 (`/index.html`); click `select-all-resources`; quick actions toolbar appears showing "7 selected".
2. **Open destructive delete confirmation modal** — Screen SCR-1 (`/index.html`); click "Delete" (`action-delete`); confirm modal (`confirm-modal`) appears with list of 7 resources and type-to-confirm input (`type-to-confirm-input`).
3. **Type project name to confirm and delete** — Screen SCR-1 (`/index.html`); type "production-apps" into `type-to-confirm-input`; click "Delete" (`confirm-modal-submit`); destructive toast (`toast-delete-success`) appears confirming "7 resources deleted" without undo option.

**Outcome:** 7 resources are permanently deleted from the project after typing the project name confirmation, and a destructive toast confirms completion.

### J-3 — Quick label with undo
Persona: platform-administrator
STRAT AC: #1, #2, #5

1. **Select a single pod** — Screen SCR-1 (`/index.html`); click `select-pod-pod-alpha`; quick actions toolbar appears.
2. **Open Add Label modal from actions menu** — Screen SCR-1 (`/index.html`); click "Actions ▾" (`quick-actions-dropdown-toggle`), click "Add label" (`menu-item-add-label`); modal dialog (`label-modal`) is visible.
3. **Apply label and observe undo toast** — Screen SCR-1 (`/index.html`); select label `tier: frontend` (`label-option-env-prod`), click "Apply label" (`label-modal-submit`); success toast (`toast-label-success`) appears displaying "Label 'tier: frontend' added to pod-alpha" and an "Undo" button (`toast-undo-button`).
4. **Undo label application** — Screen SCR-1 (`/index.html`); click "Undo" (`toast-undo-button`); previous label is restored and undo confirmation toast (`toast-undo-success`) appears.

**Outcome:** The chosen label is applied to the resource, followed by a reversible undo action that successfully restores the previous state.

### J-4 — Bulk stop running pods
Persona: platform-administrator
STRAT AC: #1, #2, #3

1. **Select running pods** — Screen SCR-1 (`/index.html`); click `select-pod-pod-beta`; quick actions toolbar appears with Stop button enabled.
2. **Open stop confirmation modal** — Screen SCR-1 (`/index.html`); click "Stop" (`action-stop`); confirm modal (`confirm-modal`) is visible.
3. **Execute stop and observe status change** — Screen SCR-1 (`/index.html`); click "Stop pods" (`confirm-modal-submit`); toast (`toast-stop-success`) appears and pod status changes to Stopped.

**Outcome:** Running pod workloads are stopped following user confirmation.

## Out of scope

None stated in the source.

## Test environment

### Roles

| ID | Role | Permissions | Resource scope | Journeys |
|----|------|-------------|----------------|----------|
| TU-1 | platform-administrator | List pods, bulk restart, bulk stop, bulk delete, add labels | Pod workloads in project production-apps | J-1, J-2, J-3, J-4 |

### Sample data

| ID | Screen | Purpose | Starting state |
|----|--------|---------|----------------|
| DATA-1 | SCR-1 | Populated list (none selected) | 8 pods loaded in running and stopped states; floating toolbar hidden |
| DATA-2 | SCR-1 | 3 stopped pods selected | 3 stopped pods selected; floating toolbar visible with Restart enabled and Stop disabled |
| DATA-3 | SCR-1 | 7 resources selected (type-to-confirm threshold) | 7 resources selected; floating toolbar visible showing 7 selected badge and Delete action requiring type-to-confirm |
| DATA-4 | SCR-1 | Empty state | No resources in project; guidance and primary button to create first resource displayed |
| DATA-5 | SCR-1 | Loading skeleton | Skeleton table rows and skeleton toolbar rendered while resource metrics and states are loading |
| DATA-6 | SCR-1 | API action failure | Inline danger alert visible detailing failed bulk action with per-resource error breakdown |
