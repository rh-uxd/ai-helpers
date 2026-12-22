import React from 'react'
import {
  Card,
  CardTitle,
  CardBody,
  Form,
  FormGroup,
  Switch,
  FormSelect,
  FormSelectOption,
  Stack,
  StackItem,
  HelperText,
  HelperTextItem,
} from '@patternfly/react-core'

export function PreferencesCard({
  preferences,
  onPreferenceChange,
}) {
  const landingPageOptions = [
    { value: 'Dashboard', label: 'Dashboard' },
    { value: 'Projects', label: 'Projects' },
    { value: 'Pipelines', label: 'Pipelines' },
  ]

  return (
    <Card id="preferences-card">
      <CardTitle>Preferences</CardTitle>
      <CardBody>
        <Form id="preferences-form">
          <Stack hasGutter>
            <StackItem>
              <FormGroup label="Display theme" fieldId="pref-dark-mode">
                <Switch
                  id="pref-dark-mode"
                  aria-label="Toggle dark mode"
                  label="Dark mode enabled"
                  labelOff="Dark mode disabled"
                  isChecked={preferences.darkMode}
                  onChange={(_event, checked) => onPreferenceChange('darkMode', checked)}
                />
                <HelperText>
                  <HelperTextItem>Switches between light and dark interface appearance immediately.</HelperTextItem>
                </HelperText>
              </FormGroup>
            </StackItem>

            <StackItem>
              <FormGroup label="Table display" fieldId="pref-compact-table">
                <Switch
                  id="pref-compact-table"
                  aria-label="Toggle compact table view"
                  label="Compact table view enabled"
                  labelOff="Compact table view disabled"
                  isChecked={preferences.compactTable}
                  onChange={(_event, checked) => onPreferenceChange('compactTable', checked)}
                />
                <HelperText>
                  <HelperTextItem>Displays denser rows with reduced padding in data tables.</HelperTextItem>
                </HelperText>
              </FormGroup>
            </StackItem>

            <StackItem>
              <FormGroup label="Dashboard refresh" fieldId="pref-auto-refresh">
                <Switch
                  id="pref-auto-refresh"
                  aria-label="Toggle auto-refresh dashboards"
                  label="Auto-refresh dashboards enabled"
                  labelOff="Auto-refresh dashboards disabled"
                  isChecked={preferences.autoRefresh}
                  onChange={(_event, checked) => onPreferenceChange('autoRefresh', checked)}
                />
                <HelperText>
                  <HelperTextItem>Automatically fetches live metric updates every 30 seconds.</HelperTextItem>
                </HelperText>
              </FormGroup>
            </StackItem>

            <StackItem>
              <FormGroup label="Default landing page" fieldId="pref-default-landing-page">
                <FormSelect
                  id="pref-default-landing-page"
                  value={preferences.landingPage}
                  onChange={(_event, value) => onPreferenceChange('landingPage', value)}
                  aria-label="Default landing page selector"
                >
                  {landingPageOptions.map((opt) => (
                    <FormSelectOption key={opt.value} value={opt.value} label={opt.label} />
                  ))}
                </FormSelect>
                <HelperText>
                  <HelperTextItem>The default view loaded when you sign in or open the console.</HelperTextItem>
                </HelperText>
              </FormGroup>
            </StackItem>
          </Stack>
        </Form>
      </CardBody>
    </Card>
  )
}
