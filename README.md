# Cullen Labs UI

Cullen Labs UI is a pnpm workspace with renderer-neutral component contracts and framework-specific implementations.

## Packages

| Package | Responsibility |
| --- | --- |
| `@cullenlabs/ui-core` | Defines shared component state, options, slot attributes, and behavior with `@ui-sdk/core`. |
| `@cullenlabs/ui-react` | Implements the core contracts for React. |
| `@cullenlabs/ui-solid` | Implements the core contracts for Solid. |

## Dependency and component rules

The core package may use only `@ui-sdk/core` and its exported subpaths as runtime dependencies. It must not import React, Solid, or renderer-specific types.

A renderer package may import `@cullenlabs/ui-core` and its host framework. The host framework must remain a peer dependency. These rules do not apply to build and test tools.

Define shared behavior with [`definePrimitive`](https://ui-sdk.dev/docs/core/kernel/define-a-primitive). Each core component exports a renderer-neutral `Define<Component>Options` interface for its renderer implementations. Renderer packages extend that interface with host-specific props and explicitly export our chosen factories and parts. Do not re-export an upstream component catalog.

Components supply semantics, state, and styling hooks. Consumers supply all CSS, classes, and inline styles.

## Source and test layout

Place each renderer-neutral component contract and its test in `packages/core/src/components`:

```text
packages/
  core/
    src/
      components/
        <component>/
          <component>.ts
          <component>.test.ts
      utils/
      test-utils/
```

Renderer packages mirror the core component names:

```text
packages/
  react/
    src/
      components/
        <component>/
          <component>.tsx
          <component>.test.tsx
  solid/
    src/
      components/
        <component>/
          <component>.tsx
          <component>.test.tsx
```

Keep component-specific helpers in the component directory. Put shared production helpers in the package's `src/utils` directory. Put shared test helpers in the package's `src/test-utils` directory.

The core test is the authoritative specification for shared component state, options, slot attributes, and behavior. Each renderer test specifies how its public API implements that contract.

Organize renderer tests into these contract categories:

1. **API usage** verifies that consumer options and props produce the documented outcome.
2. **Browser behaviour** verifies pointer, keyboard, focus, form, and state behaviour in a browser environment.
3. **Styling application** verifies that consumer classes and inline styles apply to the documented component or slot.

## React button

Import the React implementation from `@cullenlabs/ui-react`.

Call `defineButton` at module scope. Its `Button` renders a native `button`. Its optional `ButtonLabel` renders the label. The React API does not expose Base UI's `render` or `nativeButton` props.

```tsx
'use client'

import { defineButton } from '@cullenlabs/ui-react'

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

Props on a part replace the matching factory defaults. This rule also applies to `className` and the whole `style` object. See [`ButtonOptions`](./packages/react/src/components/button/button.tsx) for the available defaults.
