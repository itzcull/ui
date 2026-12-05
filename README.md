# @cullenlabs/ui

Call `defineButton` at module scope to create button parts with shared defaults. The API takes inspiration from [UI SDK](https://ui-sdk.dev/). The `Button` renderer uses [Base UI Button](https://base-ui.com/react/components/button) for interaction and keyboard support.

```tsx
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

`ButtonLabel` renders a `span`. If you do not need separate label styles, put text directly inside `Button`.

Props on a part replace the matching factory defaults. This rule also applies to `className` and the whole `style` object. See [`ButtonOptions`](./src/button.ts) for the available defaults.
