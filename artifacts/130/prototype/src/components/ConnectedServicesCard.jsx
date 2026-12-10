import React, { useState } from 'react';
import {
  Card,
  CardHeader,
  CardTitle,
  CardBody,
  Button,
  Label,
  Modal,
  ModalHeader,
  ModalBody,
  ModalFooter,
  EmptyState,
  EmptyStateBody,
  EmptyStateFooter,
  EmptyStateActions,
  Flex,
  FlexItem,
  Divider,
} from '@patternfly/react-core';
import CheckCircleIcon from '@patternfly/react-icons/dist/esm/icons/check-circle-icon';
import SyncAltIcon from '@patternfly/react-icons/dist/esm/icons/sync-alt-icon';
import GithubIcon from '@patternfly/react-icons/dist/esm/icons/github-icon';
import GitlabIcon from '@patternfly/react-icons/dist/esm/icons/gitlab-icon';
import GoogleIcon from '@patternfly/react-icons/dist/esm/icons/google-icon';
import ExternalLinkAltIcon from '@patternfly/react-icons/dist/esm/icons/external-link-alt-icon';

export function ConnectedServicesCard({ services, onUpdateServices, onNotify }) {
  const [disconnectModalOpen, setDisconnectModalOpen] = useState(false);
  const [selectedService, setSelectedService] = useState(null);
  const [connectingServiceId, setConnectingServiceId] = useState(null);

  const getServiceIcon = (id) => {
    switch (id) {
      case 'github':
        return <GithubIcon style={{ fontSize: '1.5rem', color: '#24292f' }} />;
      case 'gitlab':
        return <GitlabIcon style={{ fontSize: '1.5rem', color: '#fc6d26' }} />;
      case 'google':
        return <GoogleIcon style={{ fontSize: '1.5rem', color: '#4285f4' }} />;
      default:
        return <ExternalLinkAltIcon style={{ fontSize: '1.5rem' }} />;
    }
  };

  const handleStartConnect = (service) => {
    setConnectingServiceId(service.id);

    // Simulate OAuth handshake
    setTimeout(() => {
      const defaultUsernames = {
        github: '@alex-morgan-dev',
        gitlab: '@alex-gitlab',
        google: 'alex.morgan@gmail.com',
      };

      const updated = services.map((s) => {
        if (s.id === service.id) {
          return {
            ...s,
            connected: true,
            username: defaultUsernames[s.id] || `@user-${s.id}`,
            lastSynced: 'Just now',
          };
        }
        return s;
      });

      setConnectingServiceId(null);
      onUpdateServices(updated);
      if (onNotify) {
        onNotify(`Successfully connected to ${service.name} as ${defaultUsernames[service.id] || 'user'}`);
      }
    }, 700);
  };

  const handleOpenDisconnectModal = (service) => {
    setSelectedService(service);
    setDisconnectModalOpen(true);
  };

  const handleConfirmDisconnect = () => {
    if (!selectedService) return;

    const updated = services.map((s) => {
      if (s.id === selectedService.id) {
        return {
          ...s,
          connected: false,
          username: null,
          lastSynced: null,
        };
      }
      return s;
    });

    const disconnectedName = selectedService.name;
    setDisconnectModalOpen(false);
    setSelectedService(null);
    onUpdateServices(updated);
    if (onNotify) {
      onNotify(`Disconnected ${disconnectedName} integration`);
    }
  };

  const handleCancelDisconnect = () => {
    setDisconnectModalOpen(false);
    setSelectedService(null);
  };

  const hasAnyConnected = services.some((s) => s.connected);

  return (
    <Card data-ouia-component-id="connected-services-card">
      <CardHeader>
        <CardTitle>Connected services</CardTitle>
      </CardHeader>
      <CardBody>
        {!hasAnyConnected ? (
          <EmptyState
            titleText="No connected services"
            headingLevel="h4"
            icon={ExternalLinkAltIcon}
            data-ouia-component-id="connected-services-empty-state"
          >
            <EmptyStateBody>
              You haven't connected any OAuth integrations yet. Link your GitHub, GitLab, or Google accounts to enable single sign-on, automated source sync, and pipeline triggers.
            </EmptyStateBody>
            <EmptyStateFooter>
              <EmptyStateActions>
                <Button
                  variant="primary"
                  icon={<GithubIcon />}
                  onClick={() => handleStartConnect(services.find((s) => s.id === 'github') || services[0])}
                  data-ouia-component-id="connect-first-service-btn"
                >
                  Connect GitHub account
                </Button>
              </EmptyStateActions>
            </EmptyStateFooter>
          </EmptyState>
        ) : (
          <div>
            {services.map((service, index) => (
              <React.Fragment key={service.id}>
                {index > 0 && <Divider style={{ margin: '1rem 0' }} />}
                <Flex
                  justifyContent={{ default: 'justifyContentSpaceBetween' }}
                  alignItems={{ default: 'alignItemsCenter' }}
                  data-ouia-component-id={`service-row-${service.id}`}
                  style={{ padding: '0.5rem 0' }}
                >
                  <Flex alignItems={{ default: 'alignItemsCenter' }} spaceItems={{ default: 'spaceItemsMd' }}>
                    <FlexItem>{getServiceIcon(service.id)}</FlexItem>
                    <FlexItem>
                      <div style={{ fontWeight: 600, fontSize: '1rem' }}>{service.name}</div>
                      <div style={{ color: '#6a6e73', fontSize: '0.875rem' }}>{service.description}</div>
                      {service.connected && (
                        <div style={{ marginTop: '0.25rem', fontSize: '0.875rem' }}>
                          <span style={{ fontWeight: 500, color: '#151515' }}>{service.username}</span>
                          {service.lastSynced && (
                            <span style={{ color: '#6a6e73', marginLeft: '0.75rem' }}>
                              <SyncAltIcon style={{ marginRight: '0.25rem', fontSize: '0.75rem' }} />
                              Last synced {service.lastSynced}
                            </span>
                          )}
                        </div>
                      )}
                    </FlexItem>
                  </Flex>

                  <Flex alignItems={{ default: 'alignItemsCenter' }} spaceItems={{ default: 'spaceItemsMd' }}>
                    <FlexItem>
                      {service.connected ? (
                        <Label
                          color="green"
                          icon={<CheckCircleIcon />}
                          data-ouia-component-id={`service-status-badge-${service.id}`}
                        >
                          Connected
                        </Label>
                      ) : (
                        <Label
                          color="grey"
                          data-ouia-component-id={`service-status-badge-${service.id}`}
                        >
                          Disconnected
                        </Label>
                      )}
                    </FlexItem>
                    <FlexItem>
                      {service.connected ? (
                        <Button
                          variant="secondary"
                          isDanger
                          onClick={() => handleOpenDisconnectModal(service)}
                          data-ouia-component-id={`service-disconnect-${service.id}`}
                        >
                          Disconnect
                        </Button>
                      ) : (
                        <Button
                          variant="secondary"
                          isLoading={connectingServiceId === service.id}
                          isDisabled={connectingServiceId === service.id}
                          onClick={() => handleStartConnect(service)}
                          data-ouia-component-id={`service-connect-${service.id}`}
                        >
                          Connect
                        </Button>
                      )}
                    </FlexItem>
                  </Flex>
                </Flex>
              </React.Fragment>
            ))}
          </div>
        )}
      </CardBody>

      {/* Disconnect Confirmation Modal */}
      <Modal
        variant="small"
        isOpen={disconnectModalOpen}
        onClose={handleCancelDisconnect}
        aria-labelledby="disconnect-modal-title"
        aria-describedby="disconnect-modal-body"
        data-ouia-component-id="disconnect-confirmation-modal"
      >
        <ModalHeader
          title={`Disconnect ${selectedService ? selectedService.name : 'service'}?`}
          labelId="disconnect-modal-title"
        />
        <ModalBody id="disconnect-modal-body">
          <p>
            Are you sure you want to disconnect your <strong>{selectedService?.name}</strong> account ({selectedService?.username})?
          </p>
          <p style={{ marginTop: '0.75rem', color: '#6a6e73' }}>
            Revoking access will disable automated repository synchronization, webhook events, and single sign-on for this account until reconnected.
          </p>
        </ModalBody>
        <ModalFooter>
          <Button
            key="confirm"
            variant="danger"
            onClick={handleConfirmDisconnect}
            data-ouia-component-id="confirm-disconnect-btn"
          >
            Disconnect service
          </Button>
          <Button
            key="cancel"
            variant="link"
            onClick={handleCancelDisconnect}
            data-ouia-component-id="cancel-disconnect-btn"
          >
            Cancel
          </Button>
        </ModalFooter>
      </Modal>
    </Card>
  );
}

export default ConnectedServicesCard;
