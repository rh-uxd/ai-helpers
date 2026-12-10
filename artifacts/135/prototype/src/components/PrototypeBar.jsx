import React from 'react'
import {
  Flex,
  FlexItem,
  Label,
  ToggleGroup,
  ToggleGroupItem,
} from '@patternfly/react-core'

export function PrototypeBar({ currentState, onStateChange }) {
  return (
    <div
      style={{
        backgroundColor: 'var(--pf-t--global--background--color--secondary--default, #f0f0f0)',
        borderBottom: '1px solid var(--pf-t--global--border--color--default, #d2d2d2)',
        padding: '10px 24px',
      }}
      role="region"
      aria-label="Prototype state switcher"
    >
      <Flex justifyContent={{ default: 'justifyContentSpaceBetween' }} alignItems={{ default: 'alignItemsCenter' }} flexWrap={{ default: 'wrap' }}>
        <Flex alignItems={{ default: 'alignItemsCenter' }} spaceItems={{ default: 'spaceItemsMd' }}>
          <Label color="blue">PROTOTYPE</Label>
          <span style={{ fontWeight: 600, fontSize: '14px' }}>Active state:</span>
          <ToggleGroup aria-label="Prototype states">
            <ToggleGroupItem
              text="Default (Populated)"
              isSelected={currentState === 'default'}
              onChange={() => onStateChange('default')}
            />
            <ToggleGroupItem
              text="Empty (No services)"
              isSelected={currentState === 'empty'}
              onChange={() => onStateChange('empty')}
            />
            <ToggleGroupItem
              text="Loading (Skeleton)"
              isSelected={currentState === 'loading'}
              onChange={() => onStateChange('loading')}
            />
            <ToggleGroupItem
              text="Error (Save failure)"
              isSelected={currentState === 'error'}
              onChange={() => onStateChange('error')}
            />
          </ToggleGroup>
        </Flex>
        <FlexItem>
          <span style={{ fontSize: '13px', color: 'var(--pf-t--global--text--color--subtle, #6a6e73)' }}>
            URL query: <code>?state={currentState}</code>
          </span>
        </FlexItem>
      </Flex>
    </div>
  )
}
