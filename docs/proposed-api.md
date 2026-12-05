# Proposed `defineComponent` API

**Status: proposal, not implemented.** `defineComponent` describes a pattern for component factories such as `defineButton`. For the API available today, see the [React button documentation](../README.md#react-button).

## Define the choices, defaults, and styles

A developer declares each custom variant as a **top-level property** beside `config` and `styles`. The property name becomes a component prop. Its list of values defines the allowed choices. There is no `variants` wrapper.

`config` selects defaults for the variants and for built-in options such as `disabled`. A prop on one instance overrides its default without changing other instances. `styles(state)` receives the selected variants and the current built-in state. It returns class names or inline styles for each slot. A slot is a named part of the component, such as the button root or its label.

```tsx
const { Button, ButtonLabel } = defineButton({
  kind: ['ghost', 'primary', 'tertiary'],
  colour: ['blue', 'red', 'primary'],

  config: { kind: 'ghost', colour: 'blue', disabled: false },

  styles: ({ kind, colour, disabled }) => ({
    root: {
      className: `button button-${kind} colour-${colour}`,
      style: { opacity: disabled ? 0.5 : 1 },
    },
    label: {
      className: kind === 'ghost' && colour === 'red'
        ? 'label-danger'
        : 'label',
    },
  }),
})
```

```tsx
<Button colour="red" disabled>
  <ButtonLabel>Delete</ButtonLabel>
</Button>
```

Here `kind` keeps its default, `'ghost'`. The two props override `colour` and `disabled`. The root gets `button button-ghost colour-red` and opacity `0.5`. The label gets `label-danger` because both variant conditions match. Changing only `kind` to `'tertiary'` removes the danger class. The consumer supplies the CSS for these classes.

TypeScript should infer the choices once from the declaration. For example, `config.kind`, the `kind` prop, and `kind` inside `styles` should all use `'ghost' | 'primary' | 'tertiary'`. Both `config: { kind: 'outline' }` and `<Button kind="outline" />` should fail type checking.

## Design context

[Vanilla Extract recipes](https://vanilla-extract.style/documentation/packages/recipes/) inspired the use of defaults and compound styles. A compound style applies only when a combination of values matches. The callback above expresses one directly. We also discussed an optional `slotRecipe` helper with base styles and `compoundVariants`. That helper is not an existing export or a requirement for defining variants.

The [workspace layout](../README.md#source-and-test-layout) separates the shared contract in `pkgs/core` from React and Solid rendering. Core should define the variant choices and state contract using only `@ui-sdk/core` as a runtime dependency. Each renderer should apply the result to its own elements. The `className` and `style` fields above illustrate React usage; they do not require React types in core.

## How to verify the proposal

Use the [colocated test convention](../README.md#source-and-test-layout). Specify shared rules in core. Verify observable results through each renderer:

| Category | Example acceptance case |
| --- | --- |
| API usage | Set `colour="red"` on one button. Its style callback receives `'red'`; a second button without the prop still uses `'blue'`. Reject an undeclared value at type-check time. |
| Browser behaviour | Activate the enabled button with the keyboard. It invokes the consumer's click handler. After setting `disabled`, the same action must not invoke it. |
| Styling application | Supply a CSS rule for `label-danger`. In a browser, check the label’s computed style when both conditions match and after changing `kind`. Check the root’s inline opacity separately. |

Before implementation, decide what happens when a variant has no default and no instance value, and how to handle a variant name that conflicts with a built-in prop. Also specify how instance classes and inline styles interact with the slot values returned by `styles`.
