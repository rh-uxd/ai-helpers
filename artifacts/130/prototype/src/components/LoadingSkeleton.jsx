import React from 'react';
import {
  Card,
  CardHeader,
  CardTitle,
  CardBody,
  Skeleton,
  Stack,
  StackItem,
  Grid,
  GridItem,
  Flex,
  FlexItem,
} from '@patternfly/react-core';

export function LoadingSkeleton() {
  return (
    <Grid hasGutter data-ouia-component-id="loading-skeleton-view">
      {/* Personal Info Skeleton */}
      <GridItem span={12}>
        <Card>
          <CardHeader>
            <CardTitle>
              <Skeleton width="220px" height="24px" screenreaderText="Loading Personal Information" />
            </CardTitle>
          </CardHeader>
          <CardBody>
            <Stack hasGutter>
              <StackItem>
                <Flex alignItems={{ default: 'alignItemsCenter' }} spaceItems={{ default: 'spaceItemsMd' }}>
                  <FlexItem>
                    <Skeleton shape="circle" width="64px" height="64px" />
                  </FlexItem>
                  <FlexItem>
                    <Skeleton width="140px" height="36px" />
                  </FlexItem>
                </Flex>
              </StackItem>
              <StackItem>
                <Skeleton width="100px" height="16px" style={{ marginBottom: '8px' }} />
                <Skeleton width="100%" height="36px" />
              </StackItem>
              <StackItem>
                <Skeleton width="120px" height="16px" style={{ marginBottom: '8px' }} />
                <Skeleton width="100%" height="36px" />
              </StackItem>
              <StackItem>
                <Skeleton width="90px" height="16px" style={{ marginBottom: '8px' }} />
                <Skeleton width="100%" height="36px" />
              </StackItem>
              <StackItem style={{ marginTop: '12px' }}>
                <Skeleton width="120px" height="36px" />
              </StackItem>
            </Stack>
          </CardBody>
        </Card>
      </GridItem>

      {/* Preferences Skeleton */}
      <GridItem span={12}>
        <Card>
          <CardHeader>
            <CardTitle>
              <Skeleton width="160px" height="24px" screenreaderText="Loading Preferences" />
            </CardTitle>
          </CardHeader>
          <CardBody>
            <Stack hasGutter>
              <StackItem>
                <Skeleton width="180px" height="24px" />
              </StackItem>
              <StackItem>
                <Skeleton width="220px" height="24px" />
              </StackItem>
              <StackItem>
                <Skeleton width="240px" height="24px" />
              </StackItem>
              <StackItem style={{ marginTop: '8px' }}>
                <Skeleton width="150px" height="16px" style={{ marginBottom: '8px' }} />
                <Skeleton width="300px" height="36px" />
              </StackItem>
            </Stack>
          </CardBody>
        </Card>
      </GridItem>

      {/* Connected Services Skeleton */}
      <GridItem span={12}>
        <Card>
          <CardHeader>
            <CardTitle>
              <Skeleton width="200px" height="24px" screenreaderText="Loading Connected Services" />
            </CardTitle>
          </CardHeader>
          <CardBody>
            <Stack hasGutter>
              <StackItem>
                <Skeleton width="100%" height="52px" />
              </StackItem>
              <StackItem>
                <Skeleton width="100%" height="52px" />
              </StackItem>
              <StackItem>
                <Skeleton width="100%" height="52px" />
              </StackItem>
            </Stack>
          </CardBody>
        </Card>
      </GridItem>
    </Grid>
  );
}

export default LoadingSkeleton;
