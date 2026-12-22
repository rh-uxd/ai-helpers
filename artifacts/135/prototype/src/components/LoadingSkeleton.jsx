import React from 'react'
import {
  Card,
  CardTitle,
  CardBody,
  Skeleton,
  Stack,
  StackItem,
  Grid,
  GridItem,
  Flex,
  FlexItem,
} from '@patternfly/react-core'

export function LoadingSkeleton() {
  return (
    <Grid hasGutter>
      <GridItem span={12} lg={6}>
        <Card id="skeleton-personal-info-card">
          <CardTitle>
            <Skeleton width="45%" screenreaderText="Loading personal information title" />
          </CardTitle>
          <CardBody>
            <Stack hasGutter>
              <StackItem>
                <Flex alignItems={{ default: 'alignItemsCenter' }} spaceItems={{ default: 'spaceItemsMd' }}>
                  <FlexItem>
                    <Skeleton shape="circle" width="48px" height="48px" screenreaderText="Loading avatar" />
                  </FlexItem>
                  <FlexItem>
                    <Skeleton width="130px" height="32px" screenreaderText="Loading upload button" />
                  </FlexItem>
                </Flex>
              </StackItem>
              <StackItem>
                <Skeleton width="25%" height="16px" style={{ marginBottom: '8px' }} />
                <Skeleton width="100%" height="36px" screenreaderText="Loading display name field" />
              </StackItem>
              <StackItem>
                <Skeleton width="20%" height="16px" style={{ marginBottom: '8px' }} />
                <Skeleton width="100%" height="36px" screenreaderText="Loading email field" />
              </StackItem>
              <StackItem>
                <Skeleton width="22%" height="16px" style={{ marginBottom: '8px' }} />
                <Skeleton width="100%" height="36px" screenreaderText="Loading job title field" />
              </StackItem>
              <StackItem>
                <Skeleton width="80px" height="36px" screenreaderText="Loading save button" />
              </StackItem>
            </Stack>
          </CardBody>
        </Card>
      </GridItem>

      <GridItem span={12} lg={6}>
        <Card id="skeleton-preferences-card">
          <CardTitle>
            <Skeleton width="35%" screenreaderText="Loading preferences title" />
          </CardTitle>
          <CardBody>
            <Stack hasGutter>
              <StackItem>
                <Skeleton width="40%" height="16px" style={{ marginBottom: '8px' }} />
                <Skeleton width="180px" height="24px" screenreaderText="Loading switch 1" />
              </StackItem>
              <StackItem>
                <Skeleton width="35%" height="16px" style={{ marginBottom: '8px' }} />
                <Skeleton width="180px" height="24px" screenreaderText="Loading switch 2" />
              </StackItem>
              <StackItem>
                <Skeleton width="45%" height="16px" style={{ marginBottom: '8px' }} />
                <Skeleton width="180px" height="24px" screenreaderText="Loading switch 3" />
              </StackItem>
              <StackItem>
                <Skeleton width="50%" height="16px" style={{ marginBottom: '8px' }} />
                <Skeleton width="100%" height="36px" screenreaderText="Loading dropdown selector" />
              </StackItem>
            </Stack>
          </CardBody>
        </Card>
      </GridItem>

      <GridItem span={12}>
        <Card id="skeleton-connected-services-card">
          <CardTitle>
            <Skeleton width="30%" screenreaderText="Loading connected services title" />
          </CardTitle>
          <CardBody>
            <Stack hasGutter>
              {[1, 2, 3].map((item) => (
                <StackItem key={item}>
                  <Flex justifyContent={{ default: 'justifyContentSpaceBetween' }} alignItems={{ default: 'alignItemsCenter' }}>
                    <Flex alignItems={{ default: 'alignItemsCenter' }} spaceItems={{ default: 'spaceItemsMd' }}>
                      <FlexItem>
                        <Skeleton shape="circle" width="40px" height="40px" screenreaderText="Loading service icon" />
                      </FlexItem>
                      <FlexItem>
                        <Skeleton width="120px" height="18px" style={{ marginBottom: '4px' }} />
                        <Skeleton width="180px" height="14px" />
                      </FlexItem>
                    </Flex>
                    <Flex alignItems={{ default: 'alignItemsCenter' }} spaceItems={{ default: 'spaceItemsMd' }}>
                      <Skeleton width="80px" height="24px" />
                      <Skeleton width="90px" height="32px" />
                    </Flex>
                  </Flex>
                </StackItem>
              ))}
            </Stack>
          </CardBody>
        </Card>
      </GridItem>
    </Grid>
  )
}
