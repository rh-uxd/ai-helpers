import { Alert, Button, Popover } from '@patternfly/react-core';

export function WarningAlert() {
  return (
    <Popover triggerAction="hover" bodyContent="Quota almost reached">
      <Alert variant="warning" isInline title={<Button variant="link">Quota warning</Button>} />
    </Popover>
  );
}
