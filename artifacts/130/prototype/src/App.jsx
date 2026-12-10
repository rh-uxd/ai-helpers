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
  Nav,
  NavItem,
  NavList,
  Card,
  CardTitle,
  CardBody,
  CardFooter,
  Title,
  Form,
  FormGroup,
  TextInput,
  ActionGroup,
  Button,
  Badge,
  Switch,
  FormSelect,
  FormSelectOption,
  Alert,
  AlertGroup,
  AlertActionCloseButton,
  AlertActionLink,
  Modal,
  ModalHeader,
  ModalBody,
  ModalFooter,
  EmptyState,
  EmptyStateHeader,
  EmptyStateIcon,
  EmptyStateBody,
  EmptyStateFooter,
  Skeleton,
  Split,
  SplitItem,
  Grid,
  GridItem,
  HelperText,
  HelperTextItem,
  Avatar,
  Divider,
} from '@patternfly/react-core'

const DEFAULT_AVATAR = 'data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="96" height="96" viewBox="0 0 96 96"><circle cx="48" cy="48" r="48" fill="%230066cc"/><circle cx="48" cy="38" r="18" fill="%23ffffff"/><path d="M20,80 C20,64 32,56 48,56 C64,56 76,64 76,80 Z" fill="%23ffffff"/></svg>'

function App() {
  const params = new URLSearchParams(window.location.search)
  const initialUrlState = params.get('state') || 'default'

  // Prototype scenario state ('default' | 'empty' | 'loading' | 'error')
  const [currentState, setCurrentState] = useState(initialUrlState)

  // Personal Information State
  const [displayName, setDisplayName] = useState('Alex Morgan')
  const [email, setEmail] = useState('alex.morgan@example.com')
  const [isEmailVerified, setIsEmailVerified] = useState(true)
  const [jobTitle, setJobTitle] = useState('Senior Platform Engineer')
  const [avatarUrl, setAvatarUrl] = useState(DEFAULT_AVATAR)
  const [isEmailValid, setIsEmailValid] = useState(true)
  const [saveSuccess, setSaveSuccess] = useState(false)
  const [saveError, setSaveError] = useState(initialUrlState === 'error')
  const [isSaving, setIsSaving] = useState(false)

  // Preferences State
  const [isDarkMode, setIsDarkMode] = useState(false)
  const [isCompactTable, setIsCompactTable] = useState(false)
  const [isAutoRefresh, setIsAutoRefresh] = useState(true)
  const [defaultPage, setDefaultPage] = useState('Dashboard')

  // Connected Services State
  const initialServices = [
    {
      id: 'github',
      name: 'GitHub',
      status: 'connected',
      username: 'alexmorgan-dev',
      lastSynced: 'Today at 10:42 AM',
      iconColor: '#24292e',
    },
    {
      id: 'gitlab',
      name: 'GitLab',
      status: 'connected',
      username: 'alex.morgan',
      lastSynced: 'Yesterday at 3:15 PM',
      iconColor: '#fc6d26',
    },
    {
      id: 'google',
      name: 'Google',
      status: 'disconnected',
      username: null,
      lastSynced: null,
      iconColor: '#4285f4',
    },
  ]
  const [services, setServices] = useState(initialServices)

  // Modal State for Disconnect
  const [disconnectModalOpen, setDisconnectModalOpen] = useState(false)
  const [serviceToDisconnect, setServiceToDisconnect] = useState(null)

  // Toast Notification State
  const [toasts, setToasts] = useState([])

  // Synchronize state parameter
  const switchState = (newState) => {
    setCurrentState(newState)
    const url = new URL(window.location.href)
    url.searchParams.set('state', newState)
    window.history.pushState({}, '', url.toString())
    if (newState === 'error') {
      setSaveError(true)
      setSaveSuccess(false)
    } else {
      setSaveError(false)
    }
  }

  // Email format validation
  useEffect(() => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    setIsEmailValid(emailRegex.test(email))
  }, [email])

  // Dark mode effect on root element
  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add('pf-v6-theme-dark')
    } else {
      document.documentElement.classList.remove('pf-v6-theme-dark')
    }
  }, [isDarkMode])

  const addToast = (title) => {
    const id = Date.now() + Math.random().toString(36).substring(2, 5)
    setToasts((prev) => [...prev, { id, title }])
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id))
    }, 4000)
  }

  const removeToast = (id) => {
    setToasts((prev) => prev.filter((t) => t.id !== id))
  }

  // Flow 1: Update Profile
  const handleSaveProfile = () => {
    if (!isEmailValid) return
    setIsSaving(true)
    setSaveError(false)
    setSaveSuccess(false)

    setTimeout(() => {
      setIsSaving(false)
      if (currentState === 'error') {
        setSaveError(true)
      } else {
        setSaveSuccess(true)
      }
    }, 400)
  }

  const handleRetrySave = () => {
    handleSaveProfile()
  }

  // Avatar upload and preview
  const handleAvatarChange = (e) => {
    const file = e.target.files?.[0]
    if (file) {
      const reader = new FileReader()
      reader.onload = (uploadEvent) => {
        setAvatarUrl(uploadEvent.target?.result)
        addToast('Avatar preview updated')
      }
      reader.readAsDataURL(file)
    }
  }

  // Flow 2: Toggle Preferences
  const handleDarkModeToggle = (e, checked) => {
    const nextVal = checked !== undefined ? checked : e.target.checked
    setIsDarkMode(nextVal)
    addToast(`Preference saved: Dark mode ${nextVal ? 'enabled' : 'disabled'}`)
  }

  const handleCompactTableToggle = (e, checked) => {
    const nextVal = checked !== undefined ? checked : e.target.checked
    setIsCompactTable(nextVal)
    addToast(`Preference saved: Compact table view ${nextVal ? 'enabled' : 'disabled'}`)
  }

  const handleAutoRefreshToggle = (e, checked) => {
    const nextVal = checked !== undefined ? checked : e.target.checked
    setIsAutoRefresh(nextVal)
    addToast(`Preference saved: Auto-refresh dashboards ${nextVal ? 'enabled' : 'disabled'}`)
  }

  const handleDefaultPageChange = (val) => {
    setDefaultPage(val)
    addToast(`Preference saved: Default landing page set to ${val}`)
  }

  // Flow 3: Connect Service
  const handleConnect = (serviceId) => {
    setServices((prev) =>
      prev.map((s) => {
        if (s.id === serviceId) {
          const nowStr = 'Just now'
          const username = s.id === 'github' ? 'alexmorgan-dev' : s.id === 'gitlab' ? 'alex.morgan' : 'alex.morgan@gmail.com'
          return {
            ...s,
            status: 'connected',
            username,
            lastSynced: nowStr,
          }
        }
        return s
      }),
    )
    const target = services.find((s) => s.id === serviceId)
    addToast(`${target?.name || serviceId} connected successfully`)
  }

  // Flow 4: Disconnect Service
  const handleOpenDisconnectModal = (service) => {
    setServiceToDisconnect(service)
    setDisconnectModalOpen(true)
  }

  const handleConfirmDisconnect = () => {
    if (serviceToDisconnect) {
      setServices((prev) =>
        prev.map((s) => {
          if (s.id === serviceToDisconnect.id) {
            return {
              ...s,
              status: 'disconnected',
              username: null,
              lastSynced: null,
            }
          }
          return s
        }),
      )
      addToast(`${serviceToDisconnect.name} disconnected`)
      setDisconnectModalOpen(false)
      setServiceToDisconnect(null)
    }
  }

  // Prototype state switcher bar component
  const stateSwitcherBar = (
    <div
      style={{
        background: 'var(--pf-t--global--background--color--secondary--default, #f0f0f0)',
        borderBottom: '1px solid var(--pf-t--global--border--color--default, #d2d2d2)',
        padding: '8px 16px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        flexWrap: 'wrap',
        gap: '8px',
        fontSize: '0.875rem',
      }}
    >
      <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
        <strong>Prototype State:</strong>
        <Button
          variant={currentState === 'default' ? 'primary' : 'secondary'}
          size="sm"
          id="state-btn-default"
          onClick={() => switchState('default')}
        >
          Default (Populated)
        </Button>
        <Button
          variant={currentState === 'empty' ? 'primary' : 'secondary'}
          size="sm"
          id="state-btn-empty"
          onClick={() => switchState('empty')}
        >
          Empty (No Services)
        </Button>
        <Button
          variant={currentState === 'loading' ? 'primary' : 'secondary'}
          size="sm"
          id="state-btn-loading"
          onClick={() => switchState('loading')}
        >
          Loading (Skeleton)
        </Button>
        <Button
          variant={currentState === 'error' ? 'primary' : 'secondary'}
          size="sm"
          id="state-btn-error"
          onClick={() => switchState('error')}
        >
          Error (Save Failure)
        </Button>
      </div>
      <div style={{ color: 'var(--pf-t--global--text--color--subtle, #6a6e73)' }}>
        Active: <code>?state={currentState}</code>
      </div>
    </div>
  )

  // Render Skeleton Loading State
  if (currentState === 'loading') {
    return (
      <Page
        masthead={
          <Masthead>
            <MastheadMain>
              <MastheadBrand>
                <Title headingLevel="h1" size="lg">
                  Platform Console
                </Title>
              </MastheadBrand>
            </MastheadMain>
          </Masthead>
        }
        sidebar={
          <PageSidebar>
            <PageSidebarBody>
              <Nav>
                <NavList>
                  <NavItem>Dashboard</NavItem>
                  <NavItem>Projects</NavItem>
                  <NavItem>Pipelines</NavItem>
                  <NavItem isActive>Settings</NavItem>
                </NavList>
              </Nav>
            </PageSidebarBody>
          </PageSidebar>
        }
      >
        {stateSwitcherBar}
        <PageSection variant="light">
          <Skeleton width="280px" height="32px" screenreaderText="Loading heading" />
          <div style={{ marginTop: '8px' }}>
            <Skeleton width="480px" height="18px" screenreaderText="Loading description" />
          </div>
        </PageSection>
        <PageSection>
          <Grid hasGutter>
            <GridItem span={12}>
              <Card id="loading-personal-info-card">
                <CardTitle>
                  <Skeleton width="200px" height="24px" />
                </CardTitle>
                <CardBody>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                    <Skeleton width="100%" height="36px" />
                    <Skeleton width="100%" height="36px" />
                    <Skeleton width="100%" height="36px" />
                    <Skeleton width="180px" height="36px" />
                  </div>
                </CardBody>
              </Card>
            </GridItem>
            <GridItem span={12}>
              <Card id="loading-preferences-card">
                <CardTitle>
                  <Skeleton width="160px" height="24px" />
                </CardTitle>
                <CardBody>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                    <Skeleton width="50%" height="24px" />
                    <Skeleton width="50%" height="24px" />
                    <Skeleton width="50%" height="24px" />
                    <Skeleton width="40%" height="36px" />
                  </div>
                </CardBody>
              </Card>
            </GridItem>
            <GridItem span={12}>
              <Card id="loading-connected-services-card">
                <CardTitle>
                  <Skeleton width="180px" height="24px" />
                </CardTitle>
                <CardBody>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                    <Skeleton width="100%" height="48px" />
                    <Skeleton width="100%" height="48px" />
                  </div>
                </CardBody>
              </Card>
            </GridItem>
          </Grid>
        </PageSection>
      </Page>
    )
  }

  const effectiveServices = currentState === 'empty' ? [] : services

  return (
    <Page
      masthead={
        <Masthead>
          <MastheadMain>
            <MastheadBrand>
              <Title headingLevel="h1" size="lg">
                Platform Console
              </Title>
            </MastheadBrand>
          </MastheadMain>
          <MastheadContent>
            <div style={{ marginLeft: 'auto', display: 'flex', alignItems: 'center', gap: '12px' }}>
              <span style={{ fontSize: '0.875rem' }}>{displayName}</span>
              <Avatar src={avatarUrl} alt="User Avatar" size="sm" />
            </div>
          </MastheadContent>
        </Masthead>
      }
      sidebar={
        <PageSidebar>
          <PageSidebarBody>
            <Nav aria-label="Main Navigation">
              <NavList>
                <NavItem id="nav-dashboard">Dashboard</NavItem>
                <NavItem id="nav-projects">Projects</NavItem>
                <NavItem id="nav-pipelines">Pipelines</NavItem>
                <NavItem id="nav-settings" isActive>
                  Settings
                </NavItem>
              </NavList>
            </Nav>
          </PageSidebarBody>
        </PageSidebar>
      }
    >
      {stateSwitcherBar}

      {/* Floating Toast Alerts for Preference changes and actions */}
      <AlertGroup isToast isLiveRegion>
        {toasts.map((toast) => (
          <Alert
            key={toast.id}
            variant="success"
            title={toast.title}
            timeout={3000}
            actionClose={<AlertActionCloseButton onClose={() => removeToast(toast.id)} />}
          />
        ))}
      </AlertGroup>

      {/* Page Title & Breadcrumb Header */}
      <PageSection variant="light">
        <Title headingLevel="h1" size="2xl">
          Profile Settings
        </Title>
        <p style={{ marginTop: '4px', color: 'var(--pf-t--global--text--color--subtle, #6a6e73)' }}>
          Manage your account information, interface preferences, and connected third-party integrations.
        </p>
      </PageSection>

      {/* Main Settings Content */}
      <PageSection>
        <Grid hasGutter>
          {/* Section 1: Personal Information Card */}
          <GridItem span={12}>
            <Card id="personal-info-card">
              <CardTitle>
                <Title headingLevel="h2" size="xl">
                  Personal Information
                </Title>
              </CardTitle>
              <CardBody>
                {/* Inline Success Alert on Save */}
                {saveSuccess && (
                  <Alert
                    id="save-success-alert"
                    variant="success"
                    isInline
                    title="Profile updated successfully"
                    actionClose={<AlertActionCloseButton onClose={() => setSaveSuccess(false)} />}
                    style={{ marginBottom: '1.5rem' }}
                  >
                    Your personal information changes have been saved to your account.
                  </Alert>
                )}

                {/* Inline Error Alert with Retry Option */}
                {saveError && (
                  <Alert
                    id="save-error-alert"
                    variant="danger"
                    isInline
                    title="Failed to save profile changes"
                    actionClose={<AlertActionCloseButton onClose={() => setSaveError(false)} />}
                    actionLinks={
                      <AlertActionLink id="retry-save-link" onClick={handleRetrySave}>
                        Retry save
                      </AlertActionLink>
                    }
                    style={{ marginBottom: '1.5rem' }}
                  >
                    An unexpected server error occurred while updating your profile. Check your network connection and click Retry.
                  </Alert>
                )}

                <Form id="personal-info-form">
                  <FormGroup label="Display name" isRequired fieldId="profile-display-name">
                    <TextInput
                      isRequired
                      type="text"
                      id="profile-display-name"
                      name="profile-display-name"
                      value={displayName}
                      onChange={(e, val) => setDisplayName(val !== undefined ? val : e.target.value)}
                    />
                  </FormGroup>

                  <FormGroup
                    label="Email address"
                    isRequired
                    fieldId="profile-email"
                    helperText={
                      !isEmailValid ? (
                        <HelperText>
                          <HelperTextItem variant="error" hasIcon>
                            Please enter a valid email address (e.g., user@domain.com)
                          </HelperTextItem>
                        </HelperText>
                      ) : (
                        <HelperText>
                          <HelperTextItem>Primary contact and login identifier</HelperTextItem>
                        </HelperText>
                      )
                    }
                  >
                    <Split hasGutter>
                      <SplitItem isFilled>
                        <TextInput
                          isRequired
                          type="email"
                          id="profile-email"
                          name="profile-email"
                          value={email}
                          validated={!isEmailValid ? 'error' : 'default'}
                          onChange={(e, val) => setEmail(val !== undefined ? val : e.target.value)}
                        />
                      </SplitItem>
                      <SplitItem style={{ display: 'flex', alignItems: 'center' }}>
                        <Badge
                          id="email-status-badge"
                          isRead
                          style={{
                            backgroundColor: isEmailVerified ? '#3e8635' : '#c58c00',
                            color: '#ffffff',
                            padding: '6px 12px',
                            fontWeight: 'bold',
                          }}
                        >
                          {isEmailVerified ? 'Verified' : 'Unverified'}
                        </Badge>
                      </SplitItem>
                    </Split>
                  </FormGroup>

                  <FormGroup label="Job title" fieldId="profile-job-title">
                    <TextInput
                      type="text"
                      id="profile-job-title"
                      name="profile-job-title"
                      value={jobTitle}
                      onChange={(e, val) => setJobTitle(val !== undefined ? val : e.target.value)}
                    />
                  </FormGroup>

                  <FormGroup label="Avatar" fieldId="profile-avatar">
                    <Split hasGutter>
                      <SplitItem style={{ display: 'flex', alignItems: 'center' }}>
                        <Avatar
                          src={avatarUrl}
                          alt="Avatar preview"
                          size="xl"
                          id="avatar-preview-img"
                          style={{ border: '2px solid #d2d2d2' }}
                        />
                      </SplitItem>
                      <SplitItem isFilled>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                          <input
                            type="file"
                            id="profile-avatar-upload"
                            accept="image/*"
                            onChange={handleAvatarChange}
                            aria-label="Upload profile avatar"
                          />
                          <HelperText>
                            <HelperTextItem>Upload a JPG, PNG, or GIF. Preview updates immediately.</HelperTextItem>
                          </HelperText>
                        </div>
                      </SplitItem>
                    </Split>
                  </FormGroup>

                  <ActionGroup>
                    <Button
                      variant="primary"
                      id="save-profile-btn"
                      onClick={handleSaveProfile}
                      isDisabled={!isEmailValid || isSaving}
                      isLoading={isSaving}
                    >
                      Save changes
                    </Button>
                    <Button
                      variant="link"
                      id="reset-profile-btn"
                      onClick={() => {
                        setDisplayName('Alex Morgan')
                        setEmail('alex.morgan@example.com')
                        setJobTitle('Senior Platform Engineer')
                        setAvatarUrl(DEFAULT_AVATAR)
                        setSaveSuccess(false)
                        setSaveError(false)
                      }}
                    >
                      Cancel
                    </Button>
                  </ActionGroup>
                </Form>
              </CardBody>
            </Card>
          </GridItem>

          {/* Section 2: Preferences Card */}
          <GridItem span={12}>
            <Card id="preferences-card">
              <CardTitle>
                <Title headingLevel="h2" size="xl">
                  Preferences
                </Title>
              </CardTitle>
              <CardBody>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                  {/* Dark Mode Toggle */}
                  <FormGroup fieldId="pref-dark-mode">
                    <Switch
                      id="pref-dark-mode"
                      label="Dark mode enabled"
                      labelOff="Dark mode disabled"
                      isChecked={isDarkMode}
                      onChange={handleDarkModeToggle}
                    />
                    <HelperText>
                      <HelperTextItem>Toggle between dark and light themes across the platform.</HelperTextItem>
                    </HelperText>
                  </FormGroup>

                  <Divider />

                  {/* Compact Table View Toggle */}
                  <FormGroup fieldId="pref-compact-table">
                    <Switch
                      id="pref-compact-table"
                      label="Compact table view enabled"
                      labelOff="Compact table view disabled"
                      isChecked={isCompactTable}
                      onChange={handleCompactTableToggle}
                    />
                    <HelperText>
                      <HelperTextItem>Reduce padding in data tables to view more information per screen.</HelperTextItem>
                    </HelperText>
                  </FormGroup>

                  <Divider />

                  {/* Auto-refresh Dashboards Toggle */}
                  <FormGroup fieldId="pref-auto-refresh">
                    <Switch
                      id="pref-auto-refresh"
                      label="Auto-refresh dashboards enabled"
                      labelOff="Auto-refresh dashboards disabled"
                      isChecked={isAutoRefresh}
                      onChange={handleAutoRefreshToggle}
                    />
                    <HelperText>
                      <HelperTextItem>Automatically update metrics and status charts every 30 seconds.</HelperTextItem>
                    </HelperText>
                  </FormGroup>

                  <Divider />

                  {/* Default Landing Page Dropdown */}
                  <FormGroup label="Default landing page" fieldId="pref-default-page">
                    <FormSelect
                      id="pref-default-page"
                      name="pref-default-page"
                      value={defaultPage}
                      onChange={(e, val) => handleDefaultPageChange(val !== undefined ? val : e.target.value)}
                      style={{ maxWidth: '320px' }}
                    >
                      <FormSelectOption value="Dashboard" label="Dashboard" />
                      <FormSelectOption value="Projects" label="Projects" />
                      <FormSelectOption value="Pipelines" label="Pipelines" />
                    </FormSelect>
                    <HelperText>
                      <HelperTextItem>The initial page shown whenever you log into the console.</HelperTextItem>
                    </HelperText>
                  </FormGroup>
                </div>
              </CardBody>
            </Card>
          </GridItem>

          {/* Section 3: Connected Services Card */}
          <GridItem span={12}>
            <Card id="connected-services-card">
              <CardTitle>
                <Title headingLevel="h2" size="xl">
                  Connected Services
                </Title>
              </CardTitle>
              <CardBody>
                {effectiveServices.length === 0 ? (
                  /* Empty State when no connected services */
                  <EmptyState
                    id="empty-services-state"
                    titleText="No connected services yet"
                    headingLevel="h3"
                  >
                    <EmptyStateBody>
                      Connect your developer accounts to synchronize repositories, trigger automated pipelines, and manage access tokens seamlessly.
                    </EmptyStateBody>
                    <EmptyStateFooter>
                      <Button
                        variant="primary"
                        id="empty-connect-github-btn"
                        onClick={() => {
                          switchState('default')
                          handleConnect('github')
                        }}
                      >
                        Connect GitHub
                      </Button>
                    </EmptyStateFooter>
                  </EmptyState>
                ) : (
                  /* Populated List of Connected Services */
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }} id="services-list">
                    {effectiveServices.map((service) => {
                      const isConnected = service.status === 'connected'
                      return (
                        <div
                          key={service.id}
                          id={`service-row-${service.id}`}
                          style={{
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'space-between',
                            padding: '16px',
                            border: '1px solid var(--pf-t--global--border--color--default, #e0e0e0)',
                            borderRadius: '6px',
                            background: 'var(--pf-t--global--background--color--secondary--default, #fafafa)',
                          }}
                        >
                          <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
                            <div
                              style={{
                                width: '40px',
                                height: '40px',
                                borderRadius: '50%',
                                backgroundColor: service.iconColor,
                                color: '#ffffff',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                fontWeight: 'bold',
                                fontSize: '1.2rem',
                              }}
                            >
                              {service.name.charAt(0)}
                            </div>
                            <div>
                              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                                <strong style={{ fontSize: '1.05rem' }}>{service.name}</strong>
                                <Badge
                                  id={`service-status-badge-${service.id}`}
                                  isRead
                                  style={{
                                    backgroundColor: isConnected ? '#3e8635' : '#737679',
                                    color: '#ffffff',
                                    fontSize: '0.75rem',
                                  }}
                                >
                                  {isConnected ? 'Connected' : 'Disconnected'}
                                </Badge>
                              </div>
                              {isConnected ? (
                                <div style={{ fontSize: '0.85rem', color: '#6a6e73', marginTop: '4px' }}>
                                  Linked account: <strong>@{service.username}</strong> &bull; Last synced: {service.lastSynced}
                                </div>
                              ) : (
                                <div style={{ fontSize: '0.85rem', color: '#6a6e73', marginTop: '4px' }}>
                                  Not linked to any account
                                </div>
                              )}
                            </div>
                          </div>

                          <div>
                            {isConnected ? (
                              <Button
                                variant="secondary"
                                isDanger
                                size="sm"
                                id={`disconnect-btn-${service.id}`}
                                onClick={() => handleOpenDisconnectModal(service)}
                              >
                                Disconnect
                              </Button>
                            ) : (
                              <Button
                                variant="secondary"
                                size="sm"
                                id={`connect-btn-${service.id}`}
                                onClick={() => handleConnect(service.id)}
                              >
                                Connect
                              </Button>
                            )}
                          </div>
                        </div>
                      )
                    })}
                  </div>
                )}
              </CardBody>
            </Card>
          </GridItem>
        </Grid>
      </PageSection>

      {/* Disconnect Confirmation Modal */}
      <Modal
        variant="small"
        isOpen={disconnectModalOpen}
        onClose={() => setDisconnectModalOpen(false)}
        id="disconnect-confirm-modal"
      >
        <ModalHeader title={`Disconnect ${serviceToDisconnect?.name}?`} />
        <ModalBody>
          Are you sure you want to disconnect your <strong>{serviceToDisconnect?.name}</strong> integration?
          Automated builds and webhook triggers associated with account @{serviceToDisconnect?.username} will be disabled until you reconnect.
        </ModalBody>
        <ModalFooter>
          <Button
            key="confirm"
            variant="danger"
            id="modal-confirm-disconnect-btn"
            onClick={handleConfirmDisconnect}
          >
            Disconnect
          </Button>
          <Button
            key="cancel"
            variant="link"
            id="modal-cancel-btn"
            onClick={() => {
              setDisconnectModalOpen(false)
              setServiceToDisconnect(null)
            }}
          >
            Cancel
          </Button>
        </ModalFooter>
      </Modal>
    </Page>
  )
}

export default App
