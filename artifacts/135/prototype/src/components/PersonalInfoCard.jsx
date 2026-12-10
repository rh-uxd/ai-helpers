import React, { useState } from 'react'
import {
  Card,
  CardTitle,
  CardBody,
  Form,
  FormGroup,
  FormHelperText,
  HelperText,
  HelperTextItem,
  TextInput,
  Button,
  ActionGroup,
  Avatar,
  Label,
  Flex,
  FlexItem,
  Alert,
  AlertActionCloseButton,
  AlertActionLink,
} from '@patternfly/react-core'
import {
  CheckCircleIcon,
  ExclamationCircleIcon,
} from '@patternfly/react-icons'

export function PersonalInfoCard({
  initialData,
  isErrorState,
  onSaveSuccess,
}) {
  const [displayName, setDisplayName] = useState(initialData?.displayName || 'Alex Morgan')
  const [email, setEmail] = useState(initialData?.email || 'alex.morgan@example.com')
  const [jobTitle, setJobTitle] = useState(initialData?.jobTitle || 'Principal Platform Engineer')
  const [emailValidated, setEmailValidated] = useState('default')
  const [emailErrorMsg, setEmailErrorMsg] = useState('')
  const [isVerified, setIsVerified] = useState(initialData?.isVerified ?? true)
  const [avatarUploaded, setAvatarUploaded] = useState(false)

  const [saveSuccess, setSaveSuccess] = useState(false)
  const [saveError, setSaveError] = useState(isErrorState)

  const validateEmailFormat = (val) => {
    const trimmed = val ? val.trim() : ''
    if (!trimmed) {
      setEmailValidated('error')
      setEmailErrorMsg('Email is required.')
      return false
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!emailRegex.test(trimmed)) {
      setEmailValidated('error')
      setEmailErrorMsg('Please enter a valid email address (e.g. alex.morgan@example.com).')
      return false
    }
    setEmailValidated('success')
    setEmailErrorMsg('')
    return true
  }

  const handleEmailChange = (val) => {
    setEmail(val)
    if (val !== 'alex.morgan@example.com') {
      setIsVerified(false)
    } else {
      setIsVerified(true)
    }
    if (emailValidated === 'error') {
      validateEmailFormat(val)
    }
  }

  const handleEmailBlur = () => {
    validateEmailFormat(email)
  }

  const handleAvatarUpload = () => {
    setAvatarUploaded(true)
    setTimeout(() => setAvatarUploaded(false), 3000)
  }

  const handleSave = (e) => {
    if (e && e.preventDefault) e.preventDefault()
    setSaveSuccess(false)
    setSaveError(false)

    if (!validateEmailFormat(email)) {
      return
    }

    if (isErrorState) {
      setSaveError(true)
      return
    }

    setSaveSuccess(true)
    if (onSaveSuccess) {
      onSaveSuccess({ displayName, email, jobTitle })
    }
  }

  const handleRetry = () => {
    setSaveError(false)
    setSaveSuccess(true)
    if (onSaveSuccess) {
      onSaveSuccess({ displayName, email, jobTitle })
    }
  }

  const handleReset = () => {
    setDisplayName(initialData?.displayName || 'Alex Morgan')
    setEmail(initialData?.email || 'alex.morgan@example.com')
    setJobTitle(initialData?.jobTitle || 'Principal Platform Engineer')
    setEmailValidated('default')
    setEmailErrorMsg('')
    setIsVerified(initialData?.isVerified ?? true)
    setSaveSuccess(false)
    setSaveError(false)
  }

  return (
    <Card id="personal-info-card">
      <CardTitle>Personal information</CardTitle>
      <CardBody>
        {saveSuccess && (
          <div style={{ marginBottom: '1rem' }}>
            <Alert
              id="profile-save-alert"
              variant="success"
              isInline
              title="Profile updated"
              actionClose={<AlertActionCloseButton onClose={() => setSaveSuccess(false)} />}
            >
              Your personal information has been saved successfully.
            </Alert>
          </div>
        )}

        {saveError && (
          <div style={{ marginBottom: '1rem' }}>
            <Alert
              id="profile-save-error-alert"
              variant="danger"
              isInline
              title="Failed to save profile changes"
              actionClose={<AlertActionCloseButton onClose={() => setSaveError(false)} />}
              actionLinks={
                <AlertActionLink onClick={handleRetry} id="profile-retry-save-btn">
                  Retry
                </AlertActionLink>
              }
            >
              An unexpected network error occurred while communicating with the server. Please check your connection and retry.
            </Alert>
          </div>
        )}

        <Form id="personal-info-form" onSubmit={handleSave}>
          <FormGroup label="Avatar" fieldId="profile-avatar">
            <Flex alignItems={{ default: 'alignItemsCenter' }} spaceItems={{ default: 'spaceItemsMd' }}>
              <FlexItem>
                {/* Generic PF Avatar with no src as required */}
                <Avatar alt="Generic user avatar placeholder" />
              </FlexItem>
              <FlexItem>
                <Button
                  variant="secondary"
                  size="sm"
                  id="profile-avatar-upload-btn"
                  onClick={handleAvatarUpload}
                >
                  Upload new avatar
                </Button>
              </FlexItem>
              {avatarUploaded && (
                <FlexItem>
                  <HelperText>
                    <HelperTextItem variant="success" icon={<CheckCircleIcon />}>
                      Avatar uploaded
                    </HelperTextItem>
                  </HelperText>
                </FlexItem>
              )}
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
              placeholder="e.g. Alex Morgan"
            />
          </FormGroup>

          <FormGroup label="Email" isRequired fieldId="profile-email">
            <Flex alignItems={{ default: 'alignItemsCenter' }} spaceItems={{ default: 'spaceItemsSm' }}>
              <FlexItem grow={{ default: 'grow' }}>
                <TextInput
                  isRequired
                  type="email"
                  id="profile-email"
                  name="email"
                  value={email}
                  onChange={(_event, val) => handleEmailChange(val)}
                  onBlur={handleEmailBlur}
                  validated={emailValidated}
                  placeholder="e.g. alex.morgan@example.com"
                />
              </FlexItem>
              <FlexItem>
                {isVerified ? (
                  <Label color="green" icon={<CheckCircleIcon />} id="email-verified-badge">
                    Verified
                  </Label>
                ) : (
                  <Label color="grey" id="email-unverified-badge">
                    Unverified
                  </Label>
                )}
              </FlexItem>
            </Flex>
            {emailValidated === 'error' && (
              <FormHelperText>
                <HelperText>
                  <HelperTextItem variant="error" icon={<ExclamationCircleIcon />}>
                    {emailErrorMsg}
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
              placeholder="e.g. Principal Platform Engineer"
            />
          </FormGroup>

          <ActionGroup>
            <Button
              variant="primary"
              type="submit"
              id="profile-save-btn"
              onClick={handleSave}
              isDisabled={emailValidated === 'error'}
            >
              Save
            </Button>
            <Button variant="link" id="profile-cancel-btn" onClick={handleReset}>
              Cancel
            </Button>
          </ActionGroup>
        </Form>
      </CardBody>
    </Card>
  )
}
