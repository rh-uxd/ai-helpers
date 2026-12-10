import React, { useState, useEffect } from 'react';
import {
  Card,
  CardHeader,
  CardTitle,
  CardBody,
  CardFooter,
  Form,
  FormGroup,
  FormHelperText,
  HelperText,
  HelperTextItem,
  TextInput,
  Button,
  Label,
  Avatar,
  Alert,
  AlertActionCloseButton,
  AlertActionLink,
  Modal,
  ModalHeader,
  ModalBody,
  ModalFooter,
  Flex,
  FlexItem,
  Split,
  SplitItem,
} from '@patternfly/react-core';
import CheckCircleIcon from '@patternfly/react-icons/dist/esm/icons/check-circle-icon';
import ExclamationCircleIcon from '@patternfly/react-icons/dist/esm/icons/exclamation-circle-icon';
import UploadIcon from '@patternfly/react-icons/dist/esm/icons/upload-icon';

export function PersonalInfoCard({ user, onSave, initialState = 'default' }) {
  const [displayName, setDisplayName] = useState(user.displayName || '');
  const [email, setEmail] = useState(user.email || '');
  const [jobTitle, setJobTitle] = useState(user.jobTitle || '');
  const [avatarUrl, setAvatarUrl] = useState(user.avatarUrl || '');
  const [isEmailVerified, setIsEmailVerified] = useState(user.isEmailVerified);

  // Avatar upload preview modal state
  const [isAvatarModalOpen, setIsAvatarModalOpen] = useState(false);
  const [previewAvatar, setPreviewAvatar] = useState(null);

  // Alerts
  const [saveSuccess, setSaveSuccess] = useState(false);
  const [saveError, setSaveError] = useState(initialState === 'error');
  const [isSaving, setIsSaving] = useState(false);

  useEffect(() => {
    setDisplayName(user.displayName || '');
    setEmail(user.email || '');
    setJobTitle(user.jobTitle || '');
    setAvatarUrl(user.avatarUrl || '');
    setIsEmailVerified(user.isEmailVerified);
  }, [user]);

  useEffect(() => {
    if (initialState === 'error') {
      setSaveError(true);
      setSaveSuccess(false);
    } else {
      setSaveError(false);
    }
  }, [initialState]);

  // Email format validation
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  const isEmailValid = email === '' || emailRegex.test(email);

  const handleAvatarFileChange = (e) => {
    const file = e.target.files && e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (loadEvent) => {
        setPreviewAvatar(loadEvent.target.result);
        setIsAvatarModalOpen(true);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSimulatedAvatarSample = () => {
    const samples = [
      'https://avatars.githubusercontent.com/u/583231?v=4',
      'https://avatars.githubusercontent.com/u/9919?v=4',
      'https://avatars.githubusercontent.com/u/2354108?v=4',
    ];
    const next = samples[Math.floor(Math.random() * samples.length)];
    setPreviewAvatar(next);
    setIsAvatarModalOpen(true);
  };

  const handleConfirmAvatar = () => {
    if (previewAvatar) {
      setAvatarUrl(previewAvatar);
    }
    setIsAvatarModalOpen(false);
    setPreviewAvatar(null);
  };

  const handleCancelAvatar = () => {
    setIsAvatarModalOpen(false);
    setPreviewAvatar(null);
  };

  const handleSave = (e) => {
    if (e) e.preventDefault();
    if (!isEmailValid || !email) {
      return;
    }

    setIsSaving(true);
    setSaveSuccess(false);
    setSaveError(false);

    // Simulate saving
    setTimeout(() => {
      setIsSaving(false);
      if (initialState === 'error' && email.includes('fail')) {
        setSaveError(true);
      } else {
        setSaveSuccess(true);
        if (onSave) {
          onSave({ displayName, email, jobTitle, avatarUrl, isEmailVerified });
        }
      }
    }, 400);
  };

  const handleRetry = () => {
    setSaveError(false);
    handleSave();
  };

  return (
    <Card data-ouia-component-id="personal-info-card">
      <CardHeader>
        <CardTitle>Personal information</CardTitle>
      </CardHeader>
      <CardBody>
        {saveSuccess && (
          <Alert
            variant="success"
            title="Profile updated successfully"
            actionClose={<AlertActionCloseButton onClose={() => setSaveSuccess(false)} />}
            style={{ marginBottom: '1.5rem' }}
            data-ouia-component-id="profile-save-success-alert"
          >
            Your account changes have been saved to the platform.
          </Alert>
        )}

        {saveError && (
          <Alert
            variant="danger"
            title="Unable to save profile changes"
            actionLinks={
              <AlertActionLink onClick={handleRetry} data-ouia-component-id="profile-retry-link">
                Retry
              </AlertActionLink>
            }
            actionClose={<AlertActionCloseButton onClose={() => setSaveError(false)} />}
            style={{ marginBottom: '1.5rem' }}
            data-ouia-component-id="profile-save-error-alert"
          >
            The profile service is temporarily unavailable. Please verify your connection and try again.
          </Alert>
        )}

        <Form onSubmit={handleSave}>
          <FormGroup label="Avatar" fieldId="profile-avatar">
            <Flex alignItems={{ default: 'alignItemsCenter' }} spaceItems={{ default: 'spaceItemsMd' }}>
              <FlexItem>
                <Avatar
                  src={avatarUrl}
                  alt="Profile Avatar"
                  size="xl"
                  style={{ border: '2px solid #d2d2d2', borderRadius: '50%' }}
                />
              </FlexItem>
              <FlexItem>
                <input
                  type="file"
                  id="avatar-file-input"
                  accept="image/*"
                  style={{ display: 'none' }}
                  onChange={handleAvatarFileChange}
                />
                <Button
                  variant="secondary"
                  icon={<UploadIcon />}
                  onClick={() => document.getElementById('avatar-file-input').click()}
                  data-ouia-component-id="avatar-upload-btn"
                >
                  Upload avatar
                </Button>{' '}
                <Button
                  variant="link"
                  onClick={handleSimulatedAvatarSample}
                  data-ouia-component-id="avatar-sample-btn"
                >
                  Choose sample photo
                </Button>
              </FlexItem>
            </Flex>
          </FormGroup>

          <FormGroup label="Display name" isRequired fieldId="profile-display-name">
            <TextInput
              isRequired
              type="text"
              id="profile-display-name"
              name="displayName"
              value={displayName}
              onChange={(_event, val) => setDisplayName(val)}
              data-ouia-component-id="display-name-input"
            />
          </FormGroup>

          <FormGroup label="Email address" isRequired fieldId="profile-email">
            <Split hasGutter>
              <SplitItem isFilled>
                <TextInput
                  isRequired
                  type="email"
                  id="profile-email"
                  name="email"
                  value={email}
                  validated={isEmailValid ? 'default' : 'error'}
                  onChange={(_event, val) => setEmail(val)}
                  data-ouia-component-id="email-input"
                />
              </SplitItem>
              <SplitItem>
                {isEmailVerified ? (
                  <Label color="green" icon={<CheckCircleIcon />} data-ouia-component-id="email-verified-badge">
                    Verified
                  </Label>
                ) : (
                  <Label color="orange" data-ouia-component-id="email-unverified-badge">
                    Unverified
                  </Label>
                )}
              </SplitItem>
            </Split>
            {!isEmailValid && (
              <FormHelperText>
                <HelperText>
                  <HelperTextItem variant="error" icon={<ExclamationCircleIcon />}>
                    Please enter a valid email address format (e.g. user@example.com)
                  </HelperTextItem>
                </HelperText>
              </FormHelperText>
            )}
          </FormGroup>

          <FormGroup label="Job title" fieldId="profile-job-title">
            <TextInput
              type="text"
              id="profile-job-title"
              name="jobTitle"
              value={jobTitle}
              onChange={(_event, val) => setJobTitle(val)}
              placeholder="e.g. Platform Engineer, Systems Architect"
              data-ouia-component-id="job-title-input"
            />
          </FormGroup>
        </Form>
      </CardBody>
      <CardFooter>
        <Button
          variant="primary"
          onClick={handleSave}
          isDisabled={!isEmailValid || !email || isSaving}
          isLoading={isSaving}
          data-ouia-component-id="save-profile-btn"
        >
          Save changes
        </Button>
      </CardFooter>

      {/* Avatar Preview Modal */}
      <Modal
        variant="small"
        isOpen={isAvatarModalOpen}
        onClose={handleCancelAvatar}
        aria-labelledby="avatar-preview-modal-title"
        aria-describedby="avatar-preview-modal-body"
        data-ouia-component-id="avatar-preview-modal"
      >
        <ModalHeader title="Confirm avatar upload" labelId="avatar-preview-modal-title" />
        <ModalBody id="avatar-preview-modal-body">
          <Flex direction={{ default: 'column' }} alignItems={{ default: 'alignItemsCenter' }} spaceItems={{ default: 'spaceItemsMd' }}>
            <p>Preview how your profile photo will appear to other users across the platform:</p>
            {previewAvatar && (
              <Avatar
                src={previewAvatar}
                alt="New Avatar Preview"
                size="2xl"
                style={{ width: '120px', height: '120px', borderRadius: '50%', margin: '1rem 0' }}
              />
            )}
            <p style={{ color: '#6a6e73', fontSize: '0.9rem' }}>
              Images will be cropped to a circle. File size recommended under 2MB.
            </p>
          </Flex>
        </ModalBody>
        <ModalFooter>
          <Button
            key="confirm"
            variant="primary"
            onClick={handleConfirmAvatar}
            data-ouia-component-id="confirm-avatar-btn"
          >
            Confirm
          </Button>
          <Button
            key="cancel"
            variant="link"
            onClick={handleCancelAvatar}
            data-ouia-component-id="cancel-avatar-btn"
          >
            Cancel
          </Button>
        </ModalFooter>
      </Modal>
    </Card>
  );
}

export default PersonalInfoCard;
