# @cullenlabs/ui

Call `defineButton` at module scope to create button parts with shared defaults. The factory uses [UI SDK’s `definePrimitive`](https://ui-sdk.dev/docs/core/kernel/define-a-primitive) to define the root and label slots. The `Button` renderer uses [Base UI Button](https://base-ui.com/react/components/button) for interaction and keyboard support.

```tsx
'use client'

import { defineButton } from '@cullenlabs/ui'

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

Props on a part replace the matching factory defaults. This rule also applies to `className` and the whole `style` object. See [`ButtonOptions`](./src/button.ts) for the available defaults.
