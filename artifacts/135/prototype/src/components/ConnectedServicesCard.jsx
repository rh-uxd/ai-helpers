import React from 'react'
import {
  Card,
  CardTitle,
  CardBody,
  Button,
  Label,
  Flex,
  FlexItem,
  Stack,
  StackItem,
  Divider,
  Title,
  EmptyState,
  EmptyStateBody,
  EmptyStateFooter,
  EmptyStateActions,
} from '@patternfly/react-core'
import {
  CheckCircleIcon,
  GithubIcon,
  GitlabIcon,
  GoogleIcon,
  PlugIcon,
} from '@patternfly/react-icons'

export function ConnectedServicesCard({
  services,
  isEmptyState,
  onConnect,
  onOpenDisconnectModal,
}) {
  const getServiceIcon = (id) => {
    switch (id) {
      case 'github':
        return <GithubIcon size="md" />
      case 'gitlab':
        return <GitlabIcon size="md" />
      case 'google':
        return <GoogleIcon size="md" />
      default:
        return <PlugIcon size="md" />
    }
  }

  const allDisconnected = services.every((s) => !s.connected)

  return (
    <Card id="connected-services-card">
      <CardTitle>Connected services</CardTitle>
      <CardBody>
        {(isEmptyState || allDisconnected) ? (
          <EmptyState
            id="connected-services-empty-state"
            titleText="No connected services"
            icon={PlugIcon}
            headingLevel="h3"
            variant="sm"
          >
            <EmptyStateBody>
              You do not have any connected third-party integrations yet. Connect your GitHub, GitLab, or Google accounts to sync repositories, trigger automated pipelines, and manage cloud resources.
            </EmptyStateBody>
            <EmptyStateFooter>
              <EmptyStateActions>
                <Flex justifyContent={{ default: 'justifyContentCenter' }} spaceItems={{ default: 'spaceItemsSm' }} flexWrap={{ default: 'wrap' }}>
                  <Button
                    variant="primary"
                    id="connect-github-btn"
                    onClick={() => onConnect('github')}
                  >
                    Connect GitHub
                  </Button>
                  <Button
                    variant="secondary"
                    id="connect-gitlab-btn"
                    onClick={() => onConnect('gitlab')}
                  >
                    Connect GitLab
                  </Button>
                  <Button
                    variant="secondary"
                    id="connect-google-btn"
                    onClick={() => onConnect('google')}
                  >
                    Connect Google
                  </Button>
                </Flex>
              </EmptyStateActions>
            </EmptyStateFooter>
          </EmptyState>
        ) : (
          <Stack hasGutter>
            {services.map((service, index) => (
              <StackItem key={service.id}>
                {index > 0 && <Divider style={{ marginBottom: '1rem' }} />}
                <Flex
                  justifyContent={{ default: 'justifyContentSpaceBetween' }}
                  alignItems={{ default: 'alignItemsCenter' }}
                  flexWrap={{ default: 'wrap' }}
                  id={`service-row-${service.id}`}
                >
                  <Flex alignItems={{ default: 'alignItemsCenter' }} spaceItems={{ default: 'spaceItemsMd' }}>
                    <FlexItem>
                      <div
                        style={{
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          width: '40px',
                          height: '40px',
                          borderRadius: '50%',
                          backgroundColor: 'var(--pf-t--global--background--color--secondary--default, #f0f0f0)',
                        }}
                      >
                        {getServiceIcon(service.id)}
                      </div>
                    </FlexItem>
                    <FlexItem>
                      <Title headingLevel="h4" size="md">
                        {service.name}
                      </Title>
                      {service.connected ? (
                        <div
                          style={{
                            fontSize: '13px',
                            color: 'var(--pf-t--global--text--color--subtle, #6a6e73)',
                          }}
                          id={`info-${service.id}`}
                        >
                          <span id={`username-${service.id}`}>{service.username}</span>
                          {' • '}
                          <span id={`synced-${service.id}`}>Last synced {service.lastSynced}</span>
                        </div>
                      ) : (
                        <div
                          style={{
                            fontSize: '13px',
                            color: 'var(--pf-t--global--text--color--subtle, #6a6e73)',
                          }}
                        >
                          Not connected
                        </div>
                      )}
                    </FlexItem>
                  </Flex>

                  <Flex alignItems={{ default: 'alignItemsCenter' }} spaceItems={{ default: 'spaceItemsMd' }}>
                    <FlexItem>
                      <Label
                        id={`status-${service.id}`}
                        color={service.connected ? 'green' : 'grey'}
                        icon={service.connected ? <CheckCircleIcon /> : undefined}
                      >
                        {service.connected ? 'Connected' : 'Disconnected'}
                      </Label>
                    </FlexItem>
                    <FlexItem>
                      {service.connected ? (
                        <Button
                          variant="secondary"
                          isDanger
                          id={`disconnect-${service.id}-btn`}
                          onClick={() => onOpenDisconnectModal(service)}
                        >
                          Disconnect
                        </Button>
                      ) : (
                        <Button
                          variant="secondary"
                          id={`connect-${service.id}-btn`}
                          onClick={() => onConnect(service.id)}
                        >
                          Connect
                        </Button>
                      )}
                    </FlexItem>
                  </Flex>
                </Flex>
              </StackItem>
            ))}
          </Stack>
        )}
      </CardBody>
    </Card>
  )
}
