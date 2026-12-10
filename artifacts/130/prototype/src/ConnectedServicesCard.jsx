import React, { useState } from 'react'
import {
  Card,
  CardHeader,
  CardTitle,
  CardBody,
  Button,
  Badge,
  Split,
  SplitItem,
  Stack,
  StackItem,
  EmptyState,
  EmptyStateHeader,
  EmptyStateIcon,
  EmptyStateBody,
  EmptyStateFooter,
  EmptyStateActions,
  Divider,
} from '@patternfly/react-core'
import {
  GithubIcon,
  GitlabIcon,
  GoogleIcon,
  CheckCircleIcon,
  SyncAltIcon,
  PlugIcon,
} from '@patternfly/react-icons'
import { DisconnectModal } from './DisconnectModal'

export function ConnectedServicesCard({ isEmptyState = false, onToast }) {
  const initialServices = isEmptyState
    ? [
        { id: 'github', name: 'GitHub', icon: GithubIcon, connected: false, username: null, lastSynced: null },
        { id: 'gitlab', name: 'GitLab', icon: GitlabIcon, connected: false, username: null, lastSynced: null },
        { id: 'google', name: 'Google', icon: GoogleIcon, connected: false, username: null, lastSynced: null },
      ]
    : [
        { id: 'github', name: 'GitHub', icon: GithubIcon, connected: true, username: 'alexmorgan-dev', lastSynced: '10 minutes ago' },
        { id: 'gitlab', name: 'GitLab', icon: GitlabIcon, connected: false, username: null, lastSynced: null },
        { id: 'google', name: 'Google', icon: GoogleIcon, connected: true, username: 'alex.m@gmail.com', lastSynced: '1 hour ago' },
      ]

  const [services, setServices] = useState(initialServices)
  const [modalService, setModalService] = useState(null)

  const anyConnected = services.some((s) => s.connected)

  const handleConnect = (serviceId) => {
    const updated = services.map((s) => {
      if (s.id === serviceId) {
        const username =
          serviceId === 'github'
            ? 'alexmorgan-dev'
            : serviceId === 'gitlab'
            ? 'alexmorgan'
            : 'alex.morgan@gmail.com'
        return {
          ...s,
          connected: true,
          username,
          lastSynced: 'Just now',
        }
      }
      return s
    })
    setServices(updated)
    const target = services.find((s) => s.id === serviceId)
    if (onToast) {
      onToast(`Connected ${target?.name} successfully.`)
    }
  }

  const handleDisconnectConfirm = (serviceId) => {
    const updated = services.map((s) => {
      if (s.id === serviceId) {
        return {
          ...s,
          connected: false,
          username: null,
          lastSynced: null,
        }
      }
      return s
    })
    setServices(updated)
    const target = services.find((s) => s.id === serviceId)
    setModalService(null)
    if (onToast) {
      onToast(`Disconnected ${target?.name}.`)
    }
  }

  return (
    <>
      <Card id="connected-services-card">
        <CardHeader>
          <CardTitle>Connected services</CardTitle>
        </CardHeader>
        <CardBody>
          {!anyConnected ? (
            <EmptyState
              titleText="No connected services"
              icon={PlugIcon}
              headingLevel="h3"
              id="services-empty-state"
            >
              <EmptyStateBody>
                You have not connected any external accounts yet. Connect your first service
                below to link repositories, pipeline data, and team credentials.
              </EmptyStateBody>
              <EmptyStateFooter>
                <EmptyStateActions>
                  <Button
                    variant="primary"
                    id="connect-first-github-btn"
                    onClick={() => handleConnect('github')}
                  >
                    Connect GitHub
                  </Button>
                </EmptyStateActions>
              </EmptyStateFooter>
            </EmptyState>
          ) : (
            <Stack hasGutter>
              {services.map((service, index) => {
                const IconComponent = service.icon
                return (
                  <React.Fragment key={service.id}>
                    {index > 0 && <Divider />}
                    <StackItem id={`service-row-${service.id}`}>
                      <Split hasGutter style={{ alignItems: 'center' }}>
                        <SplitItem>
                          <div
                            style={{
                              width: '40px',
                              height: '40px',
                              borderRadius: '4px',
                              display: 'flex',
                              alignItems: 'center',
                              justifyContent: 'center',
                              backgroundColor: 'var(--pf-t--global--background--color--secondary--default, #f5f5f5)',
                            }}
                          >
                            <IconComponent size="md" />
                          </div>
                        </SplitItem>
                        <SplitItem isFilled>
                          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                            <strong style={{ fontSize: '1rem' }}>{service.name}</strong>
                            {service.connected ? (
                              <Badge
                                id={`service-status-${service.id}`}
                                isRead={false}
                                style={{ backgroundColor: 'var(--pf-t--color--green--60, #3e8635)', color: '#fff' }}
                              >
                                Connected
                              </Badge>
                            ) : (
                              <Badge id={`service-status-${service.id}`} isRead>
                                Disconnected
                              </Badge>
                            )}
                          </div>
                          {service.connected ? (
                            <div style={{ fontSize: '0.875rem', color: 'var(--pf-t--global--text--color--subtle, #6a6e73)', marginTop: '4px' }}>
                              Linked account: <strong>{service.username}</strong>
                              <span style={{ margin: '0 8px' }}>•</span>
                              <SyncAltIcon style={{ marginRight: '4px', fontSize: '0.75rem' }} />
                              Last synced {service.lastSynced}
                            </div>
                          ) : (
                            <div style={{ fontSize: '0.875rem', color: 'var(--pf-t--global--text--color--subtle, #6a6e73)', marginTop: '4px' }}>
                              Not connected. Authorize integration to sync data.
                            </div>
                          )}
                        </SplitItem>
                        <SplitItem>
                          {service.connected ? (
                            <Button
                              id={`disconnect-btn-${service.id}`}
                              variant="secondary"
                              isDanger
                              onClick={() => setModalService(service)}
                            >
                              Disconnect
                            </Button>
                          ) : (
                            <Button
                              id={`connect-btn-${service.id}`}
                              variant="secondary"
                              onClick={() => handleConnect(service.id)}
                            >
                              Connect
                            </Button>
                          )}
                        </SplitItem>
                      </Split>
                    </StackItem>
                  </React.Fragment>
                )
              })}
            </Stack>
          )}
        </CardBody>
      </Card>

      <DisconnectModal
        isOpen={Boolean(modalService)}
        service={modalService}
        onClose={() => setModalService(null)}
        onConfirm={handleDisconnectConfirm}
      />
    </>
  )
}
