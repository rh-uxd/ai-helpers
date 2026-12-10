import React from 'react'
import {
  Modal,
  ModalHeader,
  ModalBody,
  ModalFooter,
  Button,
} from '@patternfly/react-core'

export function DisconnectModal({
  isOpen,
  service,
  onClose,
  onConfirm,
}) {
  if (!service) return null

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      variant="small"
      aria-labelledby="disconnect-modal-title"
      aria-describedby="disconnect-modal-body"
    >
      <ModalHeader
        title={`Disconnect ${service.name}`}
        labelId="disconnect-modal-title"
        descriptorId="disconnect-modal-body"
      />
      <ModalBody id="disconnect-modal-body">
        Are you sure you want to disconnect your <strong>{service.name}</strong> account (
        <code>{service.username}</code>)?
        <p style={{ marginTop: '0.75rem' }}>
          Disconnecting will revoke integration tokens, stop repository and pipeline synchronization, and disable linked account actions.
        </p>
      </ModalBody>
      <ModalFooter>
        <Button
          variant="danger"
          id="confirm-disconnect-btn"
          onClick={onConfirm}
        >
          Disconnect
        </Button>
        <Button
          variant="link"
          id="cancel-disconnect-btn"
          onClick={onClose}
        >
          Cancel
        </Button>
      </ModalFooter>
    </Modal>
  )
}
