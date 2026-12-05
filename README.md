# @cullenlabs/ui

## Dependency and component rules

Use only `@ui-sdk/core` and its exported subpaths for runtime dependencies. Each renderer may also import its host framework as a peer. This rule does not apply to build and test tools.

Define shared behavior with [`definePrimitive`](https://ui-sdk.dev/docs/core/kernel/define-a-primitive). Each framework entry point explicitly exports our chosen factories and parts. Do not re-export an upstream component catalog. Components supply semantics, state, and styling hooks. Consumers supply all CSS, classes, and inline styles.

## React button

Import from `@cullenlabs/ui/react`. The package root remains an alias for React. Solid does not have an entry point yet.

Call `defineButton` at module scope. Its `Button` renders a native `button`. Its optional `ButtonLabel` renders the label. The React API does not expose Base UI’s `render` or `nativeButton` props.

```tsx
'use client'

import { defineButton } from '@cullenlabs/ui/react'

const { Button, ButtonLabel } = defineButton({
  button: { type: 'submit', className: 'primary' },
  label: { className: 'button-label' }
})

export function SaveButton({ saving }: { saving: boolean }) {
  return (
    <Button disabled={saving}>
      <ButtonLabel>Save</ButtonLabel>
    </Button>
  )
}
```

Use `ButtonLabel` inside `Button`. The label renders a `span` with `data-slot="button-label"`. When the button is disabled, the label also has `data-disabled`. If you do not need separate label styles, put text directly inside `Button`.

Props on a part replace the matching factory defaults. This rule also applies to `className` and the whole `style` object. See [`ButtonOptions`](./src/react/button.ts) for the available defaults.
