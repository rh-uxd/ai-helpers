import React, { useState } from 'react'
import {
  Page,
  Masthead,
  MastheadMain,
  MastheadBrand,
  PageSidebar,
  PageSidebarBody,
  PageSection,
  Nav,
  NavItem,
  NavList,
  Card,
  CardTitle,
  CardBody,
  Title,
  EmptyState,
  EmptyStateBody,
  Skeleton,
} from '@patternfly/react-core'

const params = new URLSearchParams(window.location.search)
const initialState = params.get('state') || 'default'

function App() {
  const [currentState] = useState(initialState)

  if (currentState === 'loading') {
    return (
      <Page
        masthead={<Masthead><MastheadMain><MastheadBrand>Prototype</MastheadBrand></MastheadMain></Masthead>}
      >
        <PageSection>
          <Skeleton screenreaderText="Loading" />
        </PageSection>
      </Page>
    )
  }

  if (currentState === 'empty') {
    return (
      <Page
        masthead={<Masthead><MastheadMain><MastheadBrand>Prototype</MastheadBrand></MastheadMain></Masthead>}
      >
        <PageSection>
          <EmptyState titleText="No content yet">
            <EmptyStateBody>
              This is a placeholder. The agent will replace this file with the prototype.
            </EmptyStateBody>
          </EmptyState>
        </PageSection>
      </Page>
    )
  }

  return (
    <Page
      masthead={<Masthead><MastheadMain><MastheadBrand>Prototype</MastheadBrand></MastheadMain></Masthead>}
      sidebar={
        <PageSidebar>
          <PageSidebarBody>
            <Nav>
              <NavList>
                <NavItem isActive>Dashboard</NavItem>
                <NavItem>Settings</NavItem>
              </NavList>
            </Nav>
          </PageSidebarBody>
        </PageSidebar>
      }
    >
      <PageSection>
        <Title headingLevel="h1">Placeholder Prototype</Title>
        <Card>
          <CardTitle>Template</CardTitle>
          <CardBody>
            The agent replaces this file with the generated prototype.
            Try ?state=empty or ?state=loading to see other states.
          </CardBody>
        </Card>
      </PageSection>
    </Page>
  )
}

export default App
