# Proposed `defineComponent` API

**Status:** [React Button](../README.md#react-button) implements this pattern using the shared Button contract in core. `defineComponent` describes the pattern, not a public factory. This document does not specify a Solid Button implementation.

## Define the choices, defaults, and styles

A developer declares each custom variant as a **top-level property** beside `config` and `styles`. The property name becomes a component prop. Its list of values defines the allowed choices. There is no `variants` wrapper.

`config` selects defaults for the variants and for built-in options such as `disabled`. A prop on one instance overrides its default without changing other instances. A slot is a named part of the component, such as the button root or its label. The first level of `styles` names the slots. Inside a slot, `base` defines styles for every state. Its siblings name the variants that affect that slot. Under each variant, the keys are declared values of that variant. Reserve `base` as a style key: reject a custom variant named `base` when defining the component.

```tsx
const { Button, ButtonLabel } = defineButton({
  kind: ['ghost', 'primary', 'tertiary'],
  colour: ['blue', 'red', 'primary'],

  config: { kind: 'ghost', colour: 'blue', disabled: false },

  styles: {
    root: {
      base: ({ disabled }) => ({
        className: 'button',
        style: { opacity: disabled ? 0.5 : 1 }
      }),
      kind: {
        ghost: { className: 'button-ghost' },
        primary: { className: 'button-primary' }
      }
    },
    label: {
      base: { className: 'button-label' },
      colour: {
        red: ({ kind }) => ({
          className: kind === 'ghost' ? 'label-danger' : 'label-red'
        })
      }
    }
  }
})
```

```tsx
<Button colour="red" disabled>
  <ButtonLabel>Delete</ButtonLabel>
</Button>
```

For each slot, apply `base` first. Then apply only the entries that match the selected variant values. Each entry, including `base`, accepts a style object or a function that returns one. Use the object when the style is constant. Each function receives the same current state, including all selected variants and built-in state, not just the variant that selected the entry.

In this example, `kind` defaults to `'ghost'`. The props override `colour` and `disabled`. The root gets `button button-ghost` and opacity `0.5`. The label gets `button-label label-danger`. If `kind` changes to `'tertiary'`, the root keeps `button` without a kind-specific class, and the label gets `button-label label-red`. A missing style entry does not invalidate a declared prop value. The consumer supplies the CSS for these classes.

TypeScript should infer the choices once from the declaration. For example, `config.kind`, the `kind` prop, and `kind` inside `styles` should all use `'ghost' | 'primary' | 'tertiary'`. Both `config: { kind: 'outline' }` and `<Button kind="outline" />` should fail type checking.

## Design context

[Vanilla Extract recipes](https://vanilla-extract.style/documentation/packages/recipes/) inspired the use of defaults and compound styles. A compound style applies only when a combination of values matches. The label's `red` callback expresses one directly by checking `kind`. A separate slot-level `compoundVariants` rule could apply after individual variants if conflicts become common. Neither that rule nor a `slotRecipe` helper is required by this proposal.

Grouping by slot keeps all label styles together. The trade-off is that reviewing one variant, such as `ghost`, requires checking each slot that uses it. Combining class names does not define which CSS declaration wins; the [CSS cascade](https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_cascade/Cascade/Introduction) determines that.

The [workspace layout](../README.md#source-and-test-layout) separates the shared contract in `pkgs/core` from React and Solid rendering. Core should define the variant choices and state contract using only `@ui-sdk/core` as a runtime dependency. Each renderer should apply the result to its own elements. The `className` and `style` fields above illustrate React usage; they do not require React types in core.

## How to verify the proposal

Use the [colocated test convention](../README.md#source-and-test-layout). Specify shared rules in core. Verify observable results through each renderer:

| Category            | Example acceptance case                                                                                                                                                                  |
| ------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| API usage           | Set `colour="red"` on one button. Only that button runs the label's `red` callback. Accept `kind="tertiary"` without a matching style entry. Reject `kind="outline"` at type-check time. |
| Browser behaviour   | Activate the enabled button with the keyboard. It invokes the consumer's click handler. After setting `disabled`, the same action must not invoke it.                                    |
| Styling application | Supply a CSS rule for `label-danger`. In a browser, check the label’s computed style when both conditions match and after changing `kind`. Check the root’s inline opacity separately.   |

For Button's fallback value, reserved names, and precedence rules, see the [React Button contract](../README.md#react-button).
