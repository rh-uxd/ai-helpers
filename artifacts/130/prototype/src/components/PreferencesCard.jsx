import React from 'react';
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
} from '@patternfly/react-core';

export function PreferencesCard({ preferences, onPreferenceChange }) {
  const { darkMode, compactTableView, autoRefreshDashboards, defaultLandingPage } = preferences;

  const handleToggle = (key, value, label) => {
    onPreferenceChange(key, value, label);
  };

  const handleLandingPageChange = (value) => {
    onPreferenceChange('defaultLandingPage', value, 'Default landing page');
  };

  return (
    <Card data-ouia-component-id="preferences-card">
      <CardHeader>
        <CardTitle>Preferences</CardTitle>
      </CardHeader>
      <CardBody>
        <Form>
          <Stack hasGutter>
            <StackItem>
              <Switch
                id="pref-dark-mode"
                label="Dark mode"
                labelOff="Dark mode (off)"
                isChecked={darkMode}
                onChange={(_event, checked) => handleToggle('darkMode', checked, 'Dark mode')}
                data-ouia-component-id="pref-dark-mode-switch"
                aria-label="Toggle dark mode theme"
              />
            </StackItem>

            <StackItem>
              <Switch
                id="pref-compact-table"
                label="Compact table view"
                labelOff="Compact table view (off)"
                isChecked={compactTableView}
                onChange={(_event, checked) => handleToggle('compactTableView', checked, 'Compact table view')}
                data-ouia-component-id="pref-compact-table-switch"
                aria-label="Toggle compact table view density"
              />
            </StackItem>

            <StackItem>
              <Switch
                id="pref-auto-refresh"
                label="Auto-refresh dashboards"
                labelOff="Auto-refresh dashboards (off)"
                isChecked={autoRefreshDashboards}
                onChange={(_event, checked) => handleToggle('autoRefreshDashboards', checked, 'Auto-refresh dashboards')}
                data-ouia-component-id="pref-auto-refresh-switch"
                aria-label="Toggle dashboard automatic data refresh"
              />
            </StackItem>

            <StackItem style={{ marginTop: '0.5rem' }}>
              <FormGroup
                label="Default landing page"
                fieldId="pref-default-landing-page"
                helperText="Select the primary view displayed when logging into the platform"
              >
                <FormSelect
                  value={defaultLandingPage}
                  onChange={(_event, val) => handleLandingPageChange(val)}
                  id="pref-default-landing-page"
                  name="defaultLandingPage"
                  aria-label="Default landing page selector"
                  data-ouia-component-id="pref-landing-page-select"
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
  );
}

export default PreferencesCard;
