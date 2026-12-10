---
prototype_id: "130"
type: changeset
created_at: 2026-12-10T18:15:00Z
---

# Changeset — 130

## New Files
- `artifacts/130/prototype/src/mockData.js` — Mock user profiles, initial preferences, and OAuth service connections
- `artifacts/130/prototype/src/components/PersonalInfoCard.jsx` — Personal information card with email validation, verified badge, avatar upload with preview modal, and save alert
- `artifacts/130/prototype/src/components/PreferencesCard.jsx` — Preferences card with dark mode, compact table, auto-refresh toggles, and default landing page dropdown
- `artifacts/130/prototype/src/components/ConnectedServicesCard.jsx` — OAuth integration management with connect/disconnect flows, status badges, and empty state
- `artifacts/130/prototype/src/components/LoadingSkeleton.jsx` — Skeleton layout for loading state
- `artifacts/130/journeys.json` — User journeys for update profile, toggle preferences, connect service, and disconnect service
- `artifacts/130/states.json` — Page states definition (default, empty, loading, error)
- `artifacts/130/metadata.json` — Prototype metadata and provenance
- `artifacts/130/130-design-spec.md` — QE test planning companion document
- `artifacts/130/prototype-summary.yaml` — Machine-readable summary for pipeline automation

## Modified Files
- `artifacts/130/prototype/src/App.jsx` — Integrated three section cards, prototype state switching bar, dark mode theming, and toast notifications
