import React, { useState, useEffect } from 'react'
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
  Content,
  Card,
  CardHeader,
  CardTitle,
  CardBody,
  Skeleton,
  Alert,
  AlertGroup,
  AlertActionCloseButton,
  Button,
  Stack,
  StackItem,
} from '@patternfly/react-core'
import { ExclamationCircleIcon, SyncAltIcon } from '@patternfly/react-icons'
import { PersonalInfoCard } from './PersonalInfoCard'
import { PreferencesCard } from './PreferencesCard'
import { ConnectedServicesCard } from './ConnectedServicesCard'

const queryParams = new URLSearchParams(window.location.search)
const urlState = queryParams.get('state') || 'default'

function App() {
  const [currentState, setCurrentState] = useState(urlState)
  const [isDarkMode, setIsDarkMode] = useState(false)
  const [toasts, setToasts] = useState([])

  // Keep dark mode synced with root html element
  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add('pf-v6-theme-dark')
    } else {
      document.documentElement.classList.remove('pf-v6-theme-dark')
    }
  }, [isDarkMode])

  const addToast = (message) => {
    const id = Date.now()
    setToasts((prev) => [...prev, { id, title: 'Preference saved', message }])
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id))
    }, 4000)
  }

  const removeToast = (id) => {
    setToasts((prev) => prev.filter((t) => t.id !== id))
  }

  const handleStateChange = (newState) => {
    setCurrentState(newState)
    const url = new URL(window.location.href)
    if (newState === 'default') {
      url.searchParams.delete('state')
    } else {
      url.searchParams.set('state', newState)
    }
    window.history.pushState({}, '', url)
  }

  const masthead = (
    <Masthead>
      <MastheadMain>
        <MastheadBrand href="#">
          <strong style={{ fontSize: '1.2rem', color: 'var(--pf-t--global--text--color--regular, #151515)' }}>
            Platform Console
          </strong>
        </MastheadBrand>
      </MastheadMain>
      <MastheadContent>
        <div style={{ marginLeft: 'auto', display: 'flex', alignItems: 'center', gap: '8px' }}>
          <span style={{ fontSize: '0.875rem', fontWeight: 600, marginRight: '4px' }}>
            Prototype State:
          </span>
          {['default', 'empty', 'loading', 'error'].map((st) => (
            <Button
              key={st}
              id={`state-switch-${st}`}
              variant={currentState === st ? 'primary' : 'control'}
              size="sm"
              onClick={() => handleStateChange(st)}
            >
              {st.charAt(0).toUpperCase() + st.slice(1)}
            </Button>
          ))}
        </div>
      </MastheadContent>
    </Masthead>
  )

  const sidebar = (
    <PageSidebar>
      <PageSidebarBody>
        <Nav aria-label="Console Navigation">
          <NavList>
            <NavItem id="nav-dashboard">Dashboard</NavItem>
            <NavItem id="nav-projects">Projects</NavItem>
            <NavItem id="nav-pipelines">Pipelines</NavItem>
            <NavExpandable title="Settings" isExpanded groupId="settings-group">
              <NavItem id="nav-profile-settings" isActive>
                Profile settings
              </NavItem>
              <NavItem id="nav-team-settings">Team members</NavItem>
              <NavItem id="nav-billing-settings">Billing & plans</NavItem>
            </NavExpandable>
          </NavList>
        </Nav>
      </PageSidebarBody>
    </PageSidebar>
  )

  const renderContent = () => {
    if (currentState === 'loading') {
      return (
        <Stack hasGutter>
          <StackItem>
            <Card id="loading-skeleton-personal">
              <CardHeader>
                <Skeleton width="220px" height="24px" screenreaderText="Loading card title" />
              </CardHeader>
              <CardBody>
                <Stack hasGutter>
                  <Skeleton width="64px" height="64px" shape="circle" screenreaderText="Loading avatar" />
                  <Skeleton width="70%" height="36px" screenreaderText="Loading input" />
                  <Skeleton width="85%" height="36px" screenreaderText="Loading input" />
                  <Skeleton width="40%" height="36px" screenreaderText="Loading input" />
                  <Skeleton width="160px" height="36px" screenreaderText="Loading button" />
                </Stack>
              </CardBody>
            </Card>
          </StackItem>

          <StackItem>
            <Card id="loading-skeleton-preferences">
              <CardHeader>
                <Skeleton width="180px" height="24px" screenreaderText="Loading card title" />
              </CardHeader>
              <CardBody>
                <Stack hasGutter>
                  <Skeleton width="60%" height="28px" screenreaderText="Loading switch" />
                  <Skeleton width="60%" height="28px" screenreaderText="Loading switch" />
                  <Skeleton width="60%" height="28px" screenreaderText="Loading switch" />
                  <Skeleton width="45%" height="36px" screenreaderText="Loading select" />
                </Stack>
              </CardBody>
            </Card>
          </StackItem>

          <StackItem>
            <Card id="loading-skeleton-services">
              <CardHeader>
                <Skeleton width="200px" height="24px" screenreaderText="Loading card title" />
              </CardHeader>
              <CardBody>
                <Stack hasGutter>
                  <Skeleton width="100%" height="48px" screenreaderText="Loading service row" />
                  <Skeleton width="100%" height="48px" screenreaderText="Loading service row" />
                  <Skeleton width="100%" height="48px" screenreaderText="Loading service row" />
                </Stack>
              </CardBody>
            </Card>
          </StackItem>
        </Stack>
      )
    }

    if (currentState === 'error') {
      return (
        <Stack hasGutter>
          <StackItem>
            <Alert
              id="profile-load-error-alert"
              variant="danger"
              title="Failed to load user profile"
              actionLinks={
                <Button
                  id="error-state-retry-btn"
                  variant="link"
                  isInline
                  onClick={() => handleStateChange('default')}
                >
                  <SyncAltIcon style={{ marginRight: '4px' }} /> Retry loading profile
                </Button>
              }
            >
              We encountered an issue communicating with the profile service. Please verify your
              network connection or retry.
            </Alert>
          </StackItem>
          <StackItem>
            <PersonalInfoCard initialSaveError={true} />
          </StackItem>
        </Stack>
      )
    }

    // Default or Empty
    const isEmpty = currentState === 'empty'
    return (
      <Stack hasGutter>
        <StackItem>
          <PersonalInfoCard initialSaveError={false} />
        </StackItem>
        <StackItem>
          <PreferencesCard
            onPreferenceChange={addToast}
            isDarkMode={isDarkMode}
            setIsDarkMode={setIsDarkMode}
          />
        </StackItem>
        <StackItem>
          <ConnectedServicesCard
            isEmptyState={isEmpty}
            onToast={addToast}
          />
        </StackItem>
      </Stack>
    )
  }

  return (
    <Page masthead={masthead} sidebar={sidebar} isManagedSidebar>
      <PageBreadcrumb>
        <Breadcrumb>
          <BreadcrumbItem to="#">Home</BreadcrumbItem>
          <BreadcrumbItem to="#">Settings</BreadcrumbItem>
          <BreadcrumbItem isActive>Profile settings</BreadcrumbItem>
        </Breadcrumb>
      </PageBreadcrumb>

      <PageSection>
        <Title headingLevel="h1" size="2xl" id="profile-settings-title">
          User profile settings
        </Title>
        <Content>
          <p style={{ color: 'var(--pf-t--global--text--color--subtle, #6a6e73)', marginTop: '4px' }}>
            Manage your personal information, interface preferences, and connected third-party integrations.
          </p>
        </Content>
      </PageSection>

      <PageSection id="profile-settings-main-section">
        {renderContent()}
      </PageSection>

      {/* Floating Toast Notification Group */}
      <AlertGroup isToast isLiveRegion>
        {toasts.map((toast) => (
          <Alert
            key={toast.id}
            variant="info"
            title={toast.title}
            timeout={4000}
            actionClose={
              <AlertActionCloseButton
                onClose={() => removeToast(toast.id)}
                aria-label="Dismiss toast"
              />
            }
          >
            {toast.message}
          </Alert>
        ))}
      </AlertGroup>
    </Page>
  )
}

export default App
