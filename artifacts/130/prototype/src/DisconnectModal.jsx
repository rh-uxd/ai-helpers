import React from 'react'
import {
  Modal,
  ModalHeader,
  ModalBody,
  ModalFooter,
  Button,
} from '@patternfly/react-core'

export function DisconnectModal({ isOpen, service, onClose, onConfirm }) {
  if (!service) return null

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      aria-labelledby="disconnect-modal-title"
      aria-describedby="disconnect-modal-body"
    >
      <ModalHeader
        title={`Disconnect ${service.name}?`}
        labelId="disconnect-modal-title"
      />
      <ModalBody id="disconnect-modal-body">
        Are you sure you want to disconnect your <strong>{service.name}</strong> account
        {service.username ? ` (@${service.username})` : ''}? Automated synchronization and
        associated workflow triggers will be immediately suspended.
      </ModalBody>
      <ModalFooter>
        <Button
          id="confirm-disconnect-btn"
          variant="danger"
          onClick={() => onConfirm(service.id)}
        >
          Disconnect service
        </Button>
        <Button variant="link" onClick={onClose}>
          Cancel
        </Button>
      </ModalFooter>
    </Modal>
  )
}
