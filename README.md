# Cullen Labs UI

Cullen Labs UI is a pnpm workspace with the styled Cullen Labs React components, renderer-neutral component contracts and framework-specific implementations.

## Packages

| Package | Responsibility |
| --- | --- |
| `@cullenlabs/ui` | Provides the styled Cullen Labs React components, built on Base UI. |
| `@cullenlabs/ui-core` | Defines shared component state, options, slot attributes, and behavior with `@ui-sdk/core`. |
| `@cullenlabs/ui-react` | Implements the core contracts for React. |
| `@cullenlabs/ui-solid` | Implements the core contracts for Solid. |

## Styled React components

`@cullenlabs/ui` provides the styled component library, built on Base UI. The components will move to UI SDK later. Until then, the [UI SDK package rules](#ui-sdk-package-rules) do not apply to this package.

The package ships compiled JavaScript, type declarations and one stylesheet. Consumers do not need Vanilla Extract. Load the stylesheet once at the application root, then import each component from its own path:

```tsx
import '@cullenlabs/ui/styles.css'
import { Button } from '@cullenlabs/ui/button'

export function SaveButton() {
  return <Button variant="outline">Save</Button>
}
```

- **Theme:** the stylesheet defines the design tokens as CSS variables on `:root`, such as `--primary`. Override them in your own CSS. Add the `dark` class to an ancestor to use the dark values. `@cullenlabs/ui/theme` exports the variable references as `themeVars` and does not load any CSS.
- **Overrides:** most component styles are in the `cullen-ui` cascade layer, so your unlayered CSS takes precedence. Declare `@layer theme, base, cullen-ui, components, utilities;` before your own layers.
- **React Server Components:** import the components from a module marked `'use client'`. Several use React state or context without their own directive.

Each component lives in `pkgs/ui/src/components/<component>/<component>.tsx`, with its styles in `<component>.css.ts` and its tests beside it. A new directory there becomes a public import path without further configuration. Shared styles are in `pkgs/ui/src/styles`. The tests import `@cullenlabs/ui/*` and therefore run against the built package, using the example consumers in `pkgs/ui/fixtures`.

## UI SDK package rules

These rules apply to `ui-core`, `ui-react` and `ui-solid`.

The core package may use only `@ui-sdk/core` and its exported subpaths as runtime dependencies. It must not import React, Solid, or renderer-specific types.

A renderer package may import `@cullenlabs/ui-core` and its host framework. The host framework must remain a peer dependency. These rules do not apply to build and test tools.

Define shared behavior with [`definePrimitive`](https://ui-sdk.dev/docs/core/kernel/define-a-primitive). Each core component exports a renderer-neutral `Define<Component>Options` interface for its renderer implementations. Renderer packages extend that interface with host-specific props and explicitly export our chosen factories and parts. Do not re-export an upstream component catalog.

Components supply semantics, state, and styling hooks. Consumers supply all CSS, classes, and inline styles.

## Source and test layout

Place each renderer-neutral component contract and its test in `pkgs/core/src/components`:

```text
pkgs/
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
pkgs/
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

To run the tests, install dependencies with `pnpm install`. Install the test browser with `pnpm exec playwright install chromium`, then run `pnpm test`.

## React button

Import the React implementation from `@cullenlabs/ui-react`.

Declare variants and defaults once with `defineButton` at module scope. A variant name becomes a Button prop, not a DOM attribute. Use names that do not conflict with native Button props, `base`, `config`, `styles`, `button`, or `label`. Its `Button` renders a native `button`. Its optional `ButtonLabel` renders the label. The React API does not expose Base UI's `render` or `nativeButton` props.

```tsx
'use client'

import { defineButton } from '@cullenlabs/ui-react'

const { Button, ButtonLabel } = defineButton({
  kind: ['ghost', 'primary'],
  config: { type: 'submit', kind: 'primary' },
  styles: {
    root: {
      base: ({ disabled }) => ({ style: { opacity: disabled ? 0.5 : 1 } }),
      kind: { primary: { className: 'primary' } }
    },
    label: { base: { className: 'button-label' } }
  }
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

If neither the instance nor `config` selects a variant value, Button uses the first declared value. For each slot, Button applies `base`, then matching rules in variant declaration order. It joins class names and merges inline properties. Later inline properties win. A slot rule can read other selected variants to express a [compound style](./docs/proposed-api.md#define-the-choices-defaults-and-styles).

The existing `button` and `label` factory defaults still work. Their `className` and `style` replace the corresponding recipe output. Instance props take precedence over factory defaults, including the whole `style` object. See [`ButtonOptions`](./pkgs/react/src/components/button/button.tsx) for the available defaults.
