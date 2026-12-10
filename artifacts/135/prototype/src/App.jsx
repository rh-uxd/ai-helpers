import React, { useState, useEffect } from 'react'
import {
  Page,
  Masthead,
  MastheadMain,
  MastheadBrand,
  MastheadContent,
  MastheadToggle,
  PageToggleButton,
  PageSidebar,
  PageSidebarBody,
  PageSection,
  PageBreadcrumb,
  Breadcrumb,
  BreadcrumbItem,
  Nav,
  NavList,
  NavItem,
  Title,
  Grid,
  GridItem,
  AlertGroup,
  Alert,
  AlertActionCloseButton,
  Flex,
  FlexItem,
  Avatar,
} from '@patternfly/react-core'

import { PrototypeBar } from './components/PrototypeBar'
import { PersonalInfoCard } from './components/PersonalInfoCard'
import { PreferencesCard } from './components/PreferencesCard'
import { ConnectedServicesCard } from './components/ConnectedServicesCard'
import { DisconnectModal } from './components/DisconnectModal'
import { LoadingSkeleton } from './components/LoadingSkeleton'

const DEFAULT_SERVICES = [
  {
    id: 'github',
    name: 'GitHub',
    connected: true,
    username: '@alexm-dev',
    lastSynced: '10 minutes ago',
  },
  {
    id: 'gitlab',
    name: 'GitLab',
    connected: false,
    username: '',
    lastSynced: '',
  },
  {
    id: 'google',
    name: 'Google',
    connected: true,
    username: 'alex.morgan@company.com',
    lastSynced: '1 hour ago',
  },
]

const EMPTY_SERVICES = [
  {
    id: 'github',
    name: 'GitHub',
    connected: false,
    username: '',
    lastSynced: '',
  },
  {
    id: 'gitlab',
    name: 'GitLab',
    connected: false,
    username: '',
    lastSynced: '',
  },
  {
    id: 'google',
    name: 'Google',
    connected: false,
    username: '',
    lastSynced: '',
  },
]

function getInitialState() {
  if (typeof window !== 'undefined') {
    const params = new URLSearchParams(window.location.search)
    const stateParam = params.get('state')
    if (stateParam && ['default', 'empty', 'loading', 'error'].includes(stateParam)) {
      return stateParam
    }
  }
  return 'default'
}

function App() {
  const [currentState, setCurrentState] = useState(getInitialState)
  const [isSidebarOpen, setIsSidebarOpen] = useState(true)

  // Preferences
  const [preferences, setPreferences] = useState({
    darkMode: false,
    compactTable: false,
    autoRefresh: true,
    landingPage: 'Dashboard',
  })

  // Connected Services
  const [services, setServices] = useState(
    currentState === 'empty' ? EMPTY_SERVICES : DEFAULT_SERVICES
  )

  // Disconnect Modal
  const [disconnectModalOpen, setDisconnectModalOpen] = useState(false)
  const [serviceToDisconnect, setServiceToDisconnect] = useState(null)

  // Toast Notifications
  const [toasts, setToasts] = useState([])

  const addToast = (title, message, variant = 'success') => {
    const id = Date.now() + Math.random().toString(36).substring(2, 6)
    setToasts((prev) => [...prev, { id, title, message, variant }])
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id))
    }, 4500)
  }

  const removeToast = (id) => {
    setToasts((prev) => prev.filter((t) => t.id !== id))
  }

  // Handle URL state sync
  const handleStateChange = (newState) => {
    setCurrentState(newState)
    if (typeof window !== 'undefined') {
      const url = new URL(window.location.href)
      url.searchParams.set('state', newState)
      window.history.pushState({}, '', url.toString())
    }
    if (newState === 'empty') {
      setServices(EMPTY_SERVICES)
    } else if (newState === 'default' || newState === 'error') {
      setServices(DEFAULT_SERVICES)
    }
  }

  useEffect(() => {
    const handlePopState = () => {
      const params = new URLSearchParams(window.location.search)
      const st = params.get('state') || 'default'
      setCurrentState(st)
      if (st === 'empty') {
        setServices(EMPTY_SERVICES)
      } else if (st === 'default' || st === 'error') {
        setServices(DEFAULT_SERVICES)
      }
    }
    window.addEventListener('popstate', handlePopState)
    return () => window.removeEventListener('popstate', handlePopState)
  }, [])

  // Sync dark mode class
  useEffect(() => {
    if (preferences.darkMode) {
      document.documentElement.classList.add('pf-v6-theme-dark')
    } else {
      document.documentElement.classList.remove('pf-v6-theme-dark')
    }
  }, [preferences.darkMode])

  // Preferences Change Handler
  const handlePreferenceChange = (key, value) => {
    setPreferences((prev) => ({ ...prev, [key]: value }))
    const labels = {
      darkMode: value ? 'Dark mode enabled' : 'Dark mode disabled',
      compactTable: value ? 'Compact table view enabled' : 'Compact table view disabled',
      autoRefresh: value ? 'Auto-refresh dashboards enabled' : 'Auto-refresh dashboards disabled',
      landingPage: `Default landing page set to ${value}`,
    }
    addToast('Preference saved', labels[key] || 'Settings updated', 'info')
  }

  // Connect Service Handler
  const handleConnectService = (serviceId) => {
    const defaultUsernames = {
      github: '@alexm-dev',
      gitlab: '@alex-gitlab',
      google: 'alex.morgan@company.com',
    }
    const serviceName = serviceId.charAt(0).toUpperCase() + serviceId.slice(1)
    setServices((prev) =>
      prev.map((s) =>
        s.id === serviceId
          ? {
              ...s,
              connected: true,
              username: defaultUsernames[serviceId] || `@alex-${serviceId}`,
              lastSynced: 'Just now',
            }
          : s
      )
    )
    addToast(
      'Service connected',
      `Successfully connected your ${serviceName} integration account.`,
      'success'
    )
  }

  // Open Disconnect Modal
  const handleOpenDisconnectModal = (service) => {
    setServiceToDisconnect(service)
    setDisconnectModalOpen(true)
  }

  // Confirm Disconnect
  const handleConfirmDisconnect = () => {
    if (!serviceToDisconnect) return
    const id = serviceToDisconnect.id
    const name = serviceToDisconnect.name
    setServices((prev) =>
      prev.map((s) =>
        s.id === id
          ? {
              ...s,
              connected: false,
              username: '',
              lastSynced: '',
            }
          : s
      )
    )
    setDisconnectModalOpen(false)
    setServiceToDisconnect(null)
    addToast(
      'Service disconnected',
      `Disconnected ${name} integration. Synchronization stopped.`,
      'info'
    )
  }

  const handleProfileSaveSuccess = (data) => {
    addToast(
      'Profile updated',
      `Saved profile changes for ${data.displayName}.`,
      'success'
    )
  }

  return (
    <Page
      masthead={
        <Masthead>
          <MastheadMain>
            <MastheadToggle>
              <PageToggleButton
                aria-label="Global navigation"
                isSidebarOpen={isSidebarOpen}
                onSidebarToggle={() => setIsSidebarOpen(!isSidebarOpen)}
              />
            </MastheadToggle>
            <MastheadBrand>
              <span style={{ fontWeight: 700, fontSize: '18px', letterSpacing: '-0.2px' }}>
                Red Hat Platform Console
              </span>
            </MastheadBrand>
          </MastheadMain>
          <MastheadContent>
            <Flex justifyContent={{ default: 'justifyContentFlexEnd' }} alignItems={{ default: 'alignItemsCenter' }} style={{ width: '100%' }}>
              <FlexItem>
                <Flex alignItems={{ default: 'alignItemsCenter' }} spaceItems={{ default: 'spaceItemsSm' }}>
                  <Avatar alt="User avatar" />
                  <span style={{ fontWeight: 500, fontSize: '14px' }}>Alex Morgan</span>
                </Flex>
              </FlexItem>
            </Flex>
          </MastheadContent>
        </Masthead>
      }
      sidebar={
        <PageSidebar isSidebarOpen={isSidebarOpen}>
          <PageSidebarBody usePageInsets>
            <Nav aria-label="Main Navigation">
              <NavList>
                <NavItem itemId="dashboard" to="#">
                  Dashboard
                </NavItem>
                <NavItem itemId="projects" to="#">
                  Projects
                </NavItem>
                <NavItem itemId="pipelines" to="#">
                  Pipelines
                </NavItem>
                <NavItem itemId="profile-settings" to="#" isActive>
                  Settings &gt; Profile
                </NavItem>
              </NavList>
            </Nav>
          </PageSidebarBody>
        </PageSidebar>
      }
    >
      <PrototypeBar
        currentState={currentState}
        onStateChange={handleStateChange}
      />

      <PageBreadcrumb>
        <Breadcrumb>
          <BreadcrumbItem to="#">Settings</BreadcrumbItem>
          <BreadcrumbItem to="#" isActive>
            Profile
          </BreadcrumbItem>
        </Breadcrumb>
      </PageBreadcrumb>

      <PageSection>
        <div style={{ marginBottom: '1.5rem' }}>
          <Title headingLevel="h1" size="2xl">
            Profile settings
          </Title>
          <p style={{ marginTop: '0.5rem', color: 'var(--pf-t--global--text--color--subtle, #6a6e73)', fontSize: '14px' }}>
            Manage your personal profile information, system preferences, and connected third-party integrations.
          </p>
        </div>

        {currentState === 'loading' ? (
          <LoadingSkeleton />
        ) : (
          <Grid hasGutter>
            <GridItem span={12} lg={6}>
              <PersonalInfoCard
                initialData={
                  currentState === 'empty'
                    ? { displayName: '', email: '', jobTitle: '', isVerified: false }
                    : { displayName: 'Alex Morgan', email: 'alex.morgan@example.com', jobTitle: 'Principal Platform Engineer', isVerified: true }
                }
                isErrorState={currentState === 'error'}
                onSaveSuccess={handleProfileSaveSuccess}
              />
            </GridItem>

            <GridItem span={12} lg={6}>
              <PreferencesCard
                preferences={preferences}
                onPreferenceChange={handlePreferenceChange}
              />
            </GridItem>

            <GridItem span={12}>
              <ConnectedServicesCard
                services={services}
                isEmptyState={currentState === 'empty'}
                onConnect={handleConnectService}
                onOpenDisconnectModal={handleOpenDisconnectModal}
              />
            </GridItem>
          </Grid>
        )}
      </PageSection>

      <DisconnectModal
        isOpen={disconnectModalOpen}
        service={serviceToDisconnect}
        onClose={() => {
          setDisconnectModalOpen(false)
          setServiceToDisconnect(null)
        }}
        onConfirm={handleConfirmDisconnect}
      />

      <AlertGroup isToast isLiveRegion>
        {toasts.map((toast) => (
          <Alert
            key={toast.id}
            variant={toast.variant}
            title={toast.title}
            timeout={4500}
            onTimeout={() => removeToast(toast.id)}
            actionClose={
              <AlertActionCloseButton onClose={() => removeToast(toast.id)} />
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
