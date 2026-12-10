import React, { useState } from 'react'
import {
  Card,
  CardHeader,
  CardTitle,
  CardBody,
  Form,
  FormGroup,
  FormSelect,
  FormSelectOption,
  Switch,
  Stack,
  StackItem,
} from '@patternfly/react-core'

export function PreferencesCard({ onPreferenceChange, isDarkMode, setIsDarkMode }) {
  const [compactTable, setCompactTable] = useState(false)
  const [autoRefresh, setAutoRefresh] = useState(true)
  const [landingPage, setLandingPage] = useState('Dashboard')

  const handleDarkModeToggle = (checked) => {
    setIsDarkMode(checked)
    if (onPreferenceChange) {
      onPreferenceChange(`Dark mode ${checked ? 'enabled' : 'disabled'}`)
    }
  }

  const handleCompactToggle = (checked) => {
    setCompactTable(checked)
    if (onPreferenceChange) {
      onPreferenceChange(`Compact table view ${checked ? 'enabled' : 'disabled'}`)
    }
  }

  const handleAutoRefreshToggle = (checked) => {
    setAutoRefresh(checked)
    if (onPreferenceChange) {
      onPreferenceChange(`Auto-refresh dashboards ${checked ? 'enabled' : 'disabled'}`)
    }
  }

  const handleLandingPageSelect = (value) => {
    setLandingPage(value)
    if (onPreferenceChange) {
      onPreferenceChange(`Default landing page set to ${value}`)
    }
  }

  return (
    <Card id="preferences-card">
      <CardHeader>
        <CardTitle>Preferences</CardTitle>
      </CardHeader>
      <CardBody>
        <Form>
          <Stack hasGutter>
            <StackItem>
              <FormGroup fieldId="pref-dark-mode">
                <Switch
                  id="pref-dark-mode"
                  label="Dark mode"
                  labelOff="Dark mode (off)"
                  isChecked={isDarkMode}
                  onChange={(e, checked) => handleDarkModeToggle(checked)}
                />
              </FormGroup>
            </StackItem>

            <StackItem>
              <FormGroup fieldId="pref-compact-table">
                <Switch
                  id="pref-compact-table"
                  label="Compact table view"
                  labelOff="Compact table view (off)"
                  isChecked={compactTable}
                  onChange={(e, checked) => handleCompactToggle(checked)}
                />
              </FormGroup>
            </StackItem>

            <StackItem>
              <FormGroup fieldId="pref-auto-refresh">
                <Switch
                  id="pref-auto-refresh"
                  label="Auto-refresh dashboards"
                  labelOff="Auto-refresh dashboards (off)"
                  isChecked={autoRefresh}
                  onChange={(e, checked) => handleAutoRefreshToggle(checked)}
                />
              </FormGroup>
            </StackItem>

            <StackItem>
              <FormGroup label="Default landing page" fieldId="pref-landing-page">
                <FormSelect
                  id="pref-landing-page"
                  value={landingPage}
                  onChange={(e, val) => handleLandingPageSelect(val)}
                  aria-label="Default landing page selector"
                >
                  <FormSelectOption key="dashboard" value="Dashboard" label="Dashboard" />
                  <FormSelectOption key="projects" value="Projects" label="Projects" />
                  <FormSelectOption key="pipelines" value="Pipelines" label="Pipelines" />
                </FormSelect>
              </FormGroup>
            </StackItem>
          </Stack>
        </Form>
      </CardBody>
    </Card>
  )
}
