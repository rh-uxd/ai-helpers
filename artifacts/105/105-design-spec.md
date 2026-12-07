# Design Spec: Pod Management page for OpenShift

## Screens

### SCR-1 — Pod Management
Route: `/`
STRAT AC: #1, #3, #4, #5, #6, #7, #8, #9, #10, #11

```html
<div class="pf-v6-c-page">
  <header class="pf-v6-c-masthead">
    <span class="pf-v6-c-masthead__brand">Red Hat OpenShift</span>
  </header>
  <div class="pf-v6-c-page__sidebar">
    <nav class="pf-v6-c-nav" aria-label="Global">
      <ul class="pf-v6-c-nav__list">
        <li><a class="pf-v6-c-nav__link pf-m-current" href="./index.html">Pods</a></li>
        <li><a class="pf-v6-c-nav__link" href="./deployments/index.html">Deployments</a></li>
        <li><a class="pf-v6-c-nav__link" href="./services/index.html">Services</a></li>
        <li><a class="pf-v6-c-nav__link" href="./routes/index.html">Routes</a></li>
        <li><a class="pf-v6-c-nav__link" href="./configmaps/index.html">ConfigMaps</a></li>
      </ul>
    </nav>
  </div>
  <main class="pf-v6-c-page__main">
    <section class="pf-v6-c-page__main-section pf-m-light">
      <h1 class="pf-v6-c-title pf-m-2xl">Pods</h1>
    </section>
    <section class="pf-v6-c-page__main-section">
      <table class="pf-v6-c-table pf-m-grid-md" aria-label="Pods table">
        <thead class="pf-v6-c-table__thead">
          <tr class="pf-v6-c-table__tr">
            <th class="pf-v6-c-table__th pf-m-sortable">Name</th>
            <th class="pf-v6-c-table__th">Namespace</th>
            <th class="pf-v6-c-table__th pf-m-sortable">Status</th>
            <th class="pf-v6-c-table__th">Restarts</th>
            <th class="pf-v6-c-table__th">CPU</th>
            <th class="pf-v6-c-table__th">Memory</th>
            <th class="pf-v6-c-table__th">Node</th>
            <th class="pf-v6-c-table__th">Age</th>
          </tr>
        </thead>
        <tbody class="pf-v6-c-table__tbody">
          <!-- 25 mock rows -->
        </tbody>
      </table>
      <div class="pf-v6-c-pagination pf-m-bottom">
        <div class="pf-v6-c-pagination__total-items"><b>1 - 10</b> of <b>25</b></div>
        <nav class="pf-v6-c-pagination__nav">
          <button class="pf-v6-c-button pf-m-plain">Previous</button>
          <span>Page 1 of 3</span>
          <button class="pf-v6-c-button pf-m-plain">Next</button>
        </nav>
      </div>
    </section>
  </main>
</div>
```

#### State: empty (`empty`)

```html
<div class="pf-v6-c-empty-state">
  <div class="pf-v6-c-empty-state__header">
    <h2 class="pf-v6-c-empty-state__title-text">No pods found</h2>
  </div>
  <div class="pf-v6-c-empty-state__body">
    No pods match the current filter criteria or exist in this namespace. Clear filters or create a new pod to get started.
  </div>
  <div class="pf-v6-c-empty-state__footer">
    <button class="pf-v6-c-button pf-m-primary">Clear all filters</button>
  </div>
</div>
```

#### State: loading (`loading`)

```html
<table class="pf-v6-c-table pf-m-grid-md" aria-label="Loading pods">
  <tbody class="pf-v6-c-table__tbody">
    <tr class="pf-v6-c-table__tr"><td class="pf-v6-c-table__td" colspan="8"><div class="pf-v6-c-skeleton"></div></td></tr>
  </tbody>
</table>
```

#### State: error (`error`)

```html
<div class="pf-v6-c-empty-state pf-m-danger">
  <div class="pf-v6-c-empty-state__header">
    <h2 class="pf-v6-c-empty-state__title-text">Unable to load pods</h2>
  </div>
  <div class="pf-v6-c-empty-state__body">
    An error occurred while connecting to the OpenShift API server. Pod data could not be retrieved. Please check cluster connectivity.
  </div>
  <div class="pf-v6-c-empty-state__footer">
    <button class="pf-v6-c-button pf-m-primary">Try again</button>
  </div>
</div>
```

### SCR-2 — Deployments
Route: `/deployments`
STRAT AC: #2

```html
<h1 class="pf-v6-c-title pf-m-2xl">Deployments</h1>
<div class="pf-v6-c-empty-state">
  <h2 class="pf-v6-c-empty-state__title-text">Deployments Placeholder</h2>
  <div class="pf-v6-c-empty-state__body">This is placeholder content for the Deployments resource page.</div>
</div>
```

### SCR-3 — Services
Route: `/services`
STRAT AC: #2

```html
<h1 class="pf-v6-c-title pf-m-2xl">Services</h1>
<div class="pf-v6-c-empty-state">
  <h2 class="pf-v6-c-empty-state__title-text">Services Placeholder</h2>
  <div class="pf-v6-c-empty-state__body">This is placeholder content for the Services resource page.</div>
</div>
```

### SCR-4 — Routes
Route: `/routes`
STRAT AC: #2

```html
<h1 class="pf-v6-c-title pf-m-2xl">Routes</h1>
<div class="pf-v6-c-empty-state">
  <h2 class="pf-v6-c-empty-state__title-text">Routes Placeholder</h2>
  <div class="pf-v6-c-empty-state__body">This is placeholder content for the Routes resource page.</div>
</div>
```

### SCR-5 — ConfigMaps
Route: `/configmaps`
STRAT AC: #2

```html
<h1 class="pf-v6-c-title pf-m-2xl">ConfigMaps</h1>
<div class="pf-v6-c-empty-state">
  <h2 class="pf-v6-c-empty-state__title-text">ConfigMaps Placeholder</h2>
  <div class="pf-v6-c-empty-state__body">This is placeholder content for the ConfigMaps resource page.</div>
</div>
```

## Journeys

### J-1 — View and sort cluster pods
Persona: platform-engineer
STRAT AC: #1, #3, #5, #10, #11

1. **Pod Management table view** — Screen SCR-1 (`/`)
2. **Sort table by status column** — Screen SCR-1 (`/`); click "Status" column sort header

**Outcome:** The pod inventory displays 25 records sorted by status with color-coded labels.

### J-2 — Paginate pod inventory
Persona: platform-engineer
STRAT AC: #4, #11

1. **First page of pod inventory** — Screen SCR-1 (`/`); view records 1 - 10
2. **Navigate to next page of pods** — Screen SCR-1 (`/`); click "Next" button in pagination control

**Outcome:** The table displays records 11 - 20 of 25 pods.

### J-3 — Navigate console resource pages
Persona: platform-engineer
STRAT AC: #1, #2

1. **Pods console home view** — Screen SCR-1 (`/`)
2. **Deployments placeholder page** — Screen SCR-2 (`/deployments`); click Deployments link in left sidebar
3. **Services placeholder page** — Screen SCR-3 (`/services`); click Services link in left sidebar

**Outcome:** Administrator navigates between console resource sections with persistent navigation.

## Out of scope

None stated in the source.

## Test environment

### Roles

| ID | Role | Permissions | Resource scope | Journeys |
|----|------|-------------|----------------|----------|
| TU-1 | platform-engineer | View cluster resources, sort and filter pods | Cluster namespaces and workloads | J-1, J-2, J-3 |

### Sample data

| ID | Screen | Purpose | Starting state |
|----|--------|---------|----------------|
| DATA-1 | SCR-1 | Populated pod list | Paginated table displaying 25 cluster pods with metadata, status labels, and sorting controls |
| DATA-2 | SCR-1 | Empty state | EmptyState component displaying 'No pods found' with filter reset action |
| DATA-3 | SCR-1 | Loading state | PatternFly Skeleton component rendering animated placeholder rows across table columns |
| DATA-4 | SCR-1 | Error state | Danger EmptyState displaying 'Unable to load pods' with retry action |
| DATA-5 | SCR-2 | Deployments placeholder | Deployments resource page showing placeholder content and OpenShift console layout |
| DATA-6 | SCR-3 | Services placeholder | Services resource page showing placeholder content and OpenShift console layout |
| DATA-7 | SCR-4 | Routes placeholder | Routes resource page showing placeholder content and OpenShift console layout |
| DATA-8 | SCR-5 | ConfigMaps placeholder | ConfigMaps resource page showing placeholder content and OpenShift console layout |
