import React, { useState, useTransition } from 'react';
import {
  Page,
  Masthead,
  MastheadMain,
  MastheadBrand,
  MastheadContent,
  PageSidebar,
  PageSidebarBody,
  PageSection,
  PageBreadcrumb,
  Breadcrumb,
  BreadcrumbItem,
  Nav,
  NavItem,
  NavList,
  NavExpandable,
  Title,
  Grid,
  GridItem,
  Alert,
  AlertGroup,
  AlertActionCloseButton,
  Button,
  Flex,
  FlexItem,
  Badge,
} from '@patternfly/react-core';
import CogIcon from '@patternfly/react-icons/dist/esm/icons/cog-icon';
import { PersonalInfoCard } from './components/PersonalInfoCard';
import { PreferencesCard } from './components/PreferencesCard';
import { ConnectedServicesCard } from './components/ConnectedServicesCard';
import { LoadingSkeleton } from './components/LoadingSkeleton';
import {
  INITIAL_USER,
  INITIAL_PREFERENCES,
  INITIAL_CONNECTED_SERVICES,
  EMPTY_USER,
  EMPTY_SERVICES,
} from './mockData';

export function App() {
  const getUrlState = () => {
    const params = new URLSearchParams(window.location.search);
    return params.get('state') || 'default';
  };

  const [currentState, setCurrentState] = useState(getUrlState);
  const [, startTransition] = useTransition();

  // Profile data
  const [user, setUser] = useState(currentState === 'empty' ? EMPTY_USER : INITIAL_USER);
  const [preferences, setPreferences] = useState(INITIAL_PREFERENCES);
  const [services, setServices] = useState(
    currentState === 'empty' ? EMPTY_SERVICES : INITIAL_CONNECTED_SERVICES
  );

  // Toast alerts
  const [toasts, setToasts] = useState([]);

  // Sync state when URL or state switcher changes
  const handleStateChange = (nextState) => {
    startTransition(() => {
      setCurrentState(nextState);
      const url = new URL(window.location);
      if (nextState === 'default') {
        url.searchParams.delete('state');
      } else {
        url.searchParams.set('state', nextState);
      }
      window.history.pushState({}, '', url);

      if (nextState === 'empty') {
        setUser(EMPTY_USER);
        setServices(EMPTY_SERVICES);
      } else {
        setUser(INITIAL_USER);
        setServices(INITIAL_CONNECTED_SERVICES);
      }
    });
  };

  // Toast notification helper
  const addToast = (title, variant = 'info') => {
    const id = Date.now();
    setToasts((prev) => [...prev, { id, title, variant }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 4000);
  };

  const removeToast = (id) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  };

  // Preference change handler with auto-save and toast
  const handlePreferenceChange = (key, value, label) => {
    setPreferences((prev) => {
      const next = { ...prev, [key]: value };
      return next;
    });

    if (key === 'darkMode') {
      if (value) {
        document.documentElement.classList.add('pf-v6-theme-dark');
        document.body.classList.add('pf-v6-theme-dark');
      } else {
        document.documentElement.classList.remove('pf-v6-theme-dark');
        document.body.classList.remove('pf-v6-theme-dark');
      }
    }

    addToast(`Preference saved: ${label} updated`, 'info');
  };

  // Profile save handler
  const handleSaveUser = (updatedUser) => {
    setUser(updatedUser);
  };

  return (
    <Page
      data-ouia-component-id="user-profile-page"
      masthead={
        <Masthead>
          <MastheadMain>
            <MastheadBrand style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', textDecoration: 'none' }}>
              <CogIcon style={{ fontSize: '1.25rem', color: '#0066cc' }} />
              <span style={{ fontWeight: 700, fontSize: '1.125rem', color: 'inherit' }}>Cloud Platform Console</span>
            </MastheadBrand>
          </MastheadMain>
          <MastheadContent>
            {/* Prototype State Switcher Toolbar */}
            <Flex justifyContent={{ default: 'justifyContentFlexEnd' }} style={{ width: '100%' }}>
              <FlexItem>
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.5rem',
                    background: '#f0f0f0',
                    padding: '4px 8px',
                    borderRadius: '4px',
                    fontSize: '0.85rem',
                  }}
                  data-ouia-component-id="prototype-state-bar"
                >
                  <span style={{ fontWeight: 600, color: '#333' }}>State:</span>
                  <Button
                    variant={currentState === 'default' ? 'primary' : 'plain'}
                    size="sm"
                    onClick={() => handleStateChange('default')}
                    data-ouia-component-id="state-btn-default"
                  >
                    Default
                  </Button>
                  <Button
                    variant={currentState === 'empty' ? 'primary' : 'plain'}
                    size="sm"
                    onClick={() => handleStateChange('empty')}
                    data-ouia-component-id="state-btn-empty"
                  >
                    Empty
                  </Button>
                  <Button
                    variant={currentState === 'loading' ? 'primary' : 'plain'}
                    size="sm"
                    onClick={() => handleStateChange('loading')}
                    data-ouia-component-id="state-btn-loading"
                  >
                    Loading
                  </Button>
                  <Button
                    variant={currentState === 'error' ? 'primary' : 'plain'}
                    size="sm"
                    onClick={() => handleStateChange('error')}
                    data-ouia-component-id="state-btn-error"
                  >
                    Error
                  </Button>
                </div>
              </FlexItem>
            </Flex>
          </MastheadContent>
        </Masthead>
      }
      sidebar={
        <PageSidebar>
          <PageSidebarBody>
            <Nav aria-label="Console navigation">
              <NavList>
                <NavItem itemId="overview">Overview</NavItem>
                <NavExpandable title="Settings" groupId="grp-settings" isActive isExpanded>
                  <NavItem itemId="profile" isActive>
                    Profile
                  </NavItem>
                  <NavItem itemId="security">Security & Access</NavItem>
                  <NavItem itemId="notifications">Notifications</NavItem>
                </NavExpandable>
                <NavItem itemId="billing">Billing & Plans</NavItem>
              </NavList>
            </Nav>
          </PageSidebarBody>
        </PageSidebar>
      }
      breadcrumb={
        <PageBreadcrumb>
          <Breadcrumb>
            <BreadcrumbItem to="#">Console</BreadcrumbItem>
            <BreadcrumbItem to="#">Settings</BreadcrumbItem>
            <BreadcrumbItem isActive>Profile</BreadcrumbItem>
          </Breadcrumb>
        </PageBreadcrumb>
      }
    >
      <PageSection>
        <Flex justifyContent={{ default: 'justifyContentSpaceBetween' }} alignItems={{ default: 'alignItemsCenter' }}>
          <FlexItem>
            <Title headingLevel="h1" size="2xl" data-ouia-component-id="profile-page-title">
              User profile settings
            </Title>
            <p style={{ color: '#6a6e73', marginTop: '0.25rem', fontSize: '1rem' }}>
              Manage your account identity, interface preferences, and connected external developer tools.
            </p>
          </FlexItem>
          <FlexItem>
            <Badge isRead>{currentState.toUpperCase()} STATE</Badge>
          </FlexItem>
        </Flex>
      </PageSection>

      <PageSection>
        {currentState === 'loading' ? (
          <LoadingSkeleton />
        ) : (
          <Grid hasGutter>
            {/* Section 1: Personal Information Card */}
            <GridItem span={12}>
              <PersonalInfoCard
                user={user}
                onSave={handleSaveUser}
                initialState={currentState}
              />
            </GridItem>

            {/* Section 2: Preferences Card */}
            <GridItem span={12}>
              <PreferencesCard
                preferences={preferences}
                onPreferenceChange={handlePreferenceChange}
              />
            </GridItem>

            {/* Section 3: Connected Services Card */}
            <GridItem span={12}>
              <ConnectedServicesCard
                services={services}
                onUpdateServices={setServices}
                onNotify={(msg) => addToast(msg, 'info')}
              />
            </GridItem>
          </Grid>
        )}
      </PageSection>

      {/* Floating Toast Notification Alert Group */}
      <AlertGroup isToast isLiveRegion>
        {toasts.map((toast) => (
          <Alert
            key={toast.id}
            variant={toast.variant}
            title={toast.title}
            actionClose={<AlertActionCloseButton onClose={() => removeToast(toast.id)} />}
            data-ouia-component-id="preference-toast-alert"
          />
        ))}
      </AlertGroup>
    </Page>
  );
}

export default App;
