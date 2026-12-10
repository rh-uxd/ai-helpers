import React, { useState, useRef } from 'react'
import {
  Card,
  CardHeader,
  CardTitle,
  CardBody,
  CardFooter,
  Form,
  FormGroup,
  TextInput,
  Button,
  Badge,
  Alert,
  ActionGroup,
  FormHelperText,
  HelperText,
  HelperTextItem,
  Avatar,
  Split,
  SplitItem,
  Stack,
  StackItem,
} from '@patternfly/react-core'
import { CheckCircleIcon, ExclamationCircleIcon, UserIcon } from '@patternfly/react-icons'

export function PersonalInfoCard({ initialSaveError = false }) {
  const [displayName, setDisplayName] = useState('Alex Morgan')
  const [email, setEmail] = useState('alex.morgan@example.com')
  const [jobTitle, setJobTitle] = useState('Senior Platform Engineer')
  const [isEmailVerified] = useState(true)
  const [avatarPreview, setAvatarPreview] = useState(null)
  const [alert, setAlert] = useState(null)
  const [simulatedError, setSimulatedError] = useState(initialSaveError)
  const fileInputRef = useRef(null)

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  const isEmailValid = email.length === 0 || emailRegex.test(email)
  const canSave = displayName.trim().length > 0 && emailRegex.test(email)

  const handleAvatarChange = (event) => {
    const file = event.target.files && event.target.files[0]
    if (file) {
      const reader = new FileReader()
      reader.onload = (e) => {
        setAvatarPreview(e.target.result)
      }
      reader.readAsDataURL(file)
    }
  }

  const handleSave = (e) => {
    e.preventDefault()
    if (!canSave) {
      setAlert({
        variant: 'danger',
        title: 'Validation failed',
        message: 'Please provide a valid display name and email address.',
      })
      return
    }

    if (simulatedError) {
      setAlert({
        variant: 'danger',
        title: 'Profile save failed',
        message: 'A network error occurred while updating your profile. Please try again.',
        showRetry: true,
      })
    } else {
      setAlert({
        variant: 'success',
        title: 'Profile updated',
        message: 'Your personal information has been saved successfully.',
      })
    }
  }

  const handleRetry = () => {
    setSimulatedError(false)
    setAlert({
      variant: 'success',
      title: 'Profile updated',
      message: 'Your personal information has been saved successfully after retry.',
    })
  }

  return (
    <Card id="personal-info-card">
      <CardHeader>
        <CardTitle>Personal information</CardTitle>
      </CardHeader>
      <CardBody>
        {alert && (
          <div style={{ marginBottom: '1.5rem' }}>
            <Alert
              id={alert.variant === 'success' ? 'personal-info-success-alert' : 'personal-info-error-alert'}
              variant={alert.variant}
              title={alert.title}
              isInline
              actionClose={<Button variant="plain" onClick={() => setAlert(null)} aria-label="Close alert" />}
              actionLinks={
                alert.showRetry ? (
                  <Button variant="link" isInline onClick={handleRetry} id="personal-info-retry-btn">
                    Retry save
                  </Button>
                ) : null
              }
            >
              {alert.message}
            </Alert>
          </div>
        )}

        <Form onSubmit={handleSave}>
          <FormGroup label="Profile picture" fieldId="avatar-upload">
            <Split hasGutter style={{ alignItems: 'center' }}>
              <SplitItem>
                {avatarPreview ? (
                  <img
                    src={avatarPreview}
                    alt="Avatar preview"
                    style={{ width: '64px', height: '64px', borderRadius: '50%', objectFit: 'cover' }}
                  />
                ) : (
                  <div
                    style={{
                      width: '64px',
                      height: '64px',
                      borderRadius: '50%',
                      backgroundColor: 'var(--pf-t--global--background--color--secondary--default, #f0f0f0)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      color: 'var(--pf-t--global--text--color--subtle, #6a6e73)',
                    }}
                  >
                    <UserIcon size="lg" />
                  </div>
                )}
              </SplitItem>
              <SplitItem>
                <Stack hasGutter>
                  <StackItem>
                    <input
                      type="file"
                      ref={fileInputRef}
                      style={{ display: 'none' }}
                      accept="image/*"
                      onChange={handleAvatarChange}
                      id="avatar-file-input"
                    />
                    <Button
                      variant="secondary"
                      onClick={() => fileInputRef.current && fileInputRef.current.click()}
                      id="upload-avatar-btn"
                    >
                      Choose photo
                    </Button>
                  </StackItem>
                  <StackItem>
                    <FormHelperText>
                      <HelperText>
                        <HelperTextItem variant="default">
                          JPG, GIF, or PNG. Maximum size 2MB. Preview updates immediately.
                        </HelperTextItem>
                      </HelperText>
                    </FormHelperText>
                  </StackItem>
                </Stack>
              </SplitItem>
            </Split>
          </FormGroup>

          <FormGroup label="Display name" isRequired fieldId="personal-info-name">
            <TextInput
              isRequired
              type="text"
              id="personal-info-name"
              name="personal-info-name"
              value={displayName}
              onChange={(e, val) => setDisplayName(val)}
              aria-label="Display name"
            />
          </FormGroup>

          <FormGroup label="Email address" isRequired fieldId="personal-info-email">
            <Split hasGutter style={{ alignItems: 'center' }}>
              <SplitItem isFilled>
                <TextInput
                  isRequired
                  type="email"
                  id="personal-info-email"
                  name="personal-info-email"
                  value={email}
                  validated={isEmailValid ? 'default' : 'error'}
                  onChange={(e, val) => setEmail(val)}
                  aria-label="Email address"
                />
              </SplitItem>
              <SplitItem>
                {isEmailVerified ? (
                  <Badge isRead={false} style={{ backgroundColor: 'var(--pf-t--color--green--60, #3e8635)', color: '#fff' }}>
                    <CheckCircleIcon style={{ marginRight: '4px' }} /> Verified
                  </Badge>
                ) : (
                  <Badge isRead>Unverified</Badge>
                )}
              </SplitItem>
            </Split>
            <FormHelperText>
              <HelperText>
                {!isEmailValid ? (
                  <HelperTextItem variant="error" icon={<ExclamationCircleIcon />}>
                    Please enter a valid email address (e.g., user@example.com).
                  </HelperTextItem>
                ) : (
                  <HelperTextItem variant="default">
                    Your primary address for platform notifications and sign-in.
                  </HelperTextItem>
                )}
              </HelperText>
            </FormHelperText>
          </FormGroup>

          <FormGroup label="Job title" fieldId="personal-info-title">
            <TextInput
              type="text"
              id="personal-info-title"
              name="personal-info-title"
              value={jobTitle}
              onChange={(e, val) => setJobTitle(val)}
              aria-label="Job title"
            />
          </FormGroup>

          <ActionGroup style={{ marginTop: '1rem' }}>
            <Button
              variant="primary"
              type="submit"
              id="personal-info-save-btn"
              isDisabled={!canSave}
            >
              Save personal info
            </Button>
          </ActionGroup>
        </Form>
      </CardBody>
    </Card>
  )
}
