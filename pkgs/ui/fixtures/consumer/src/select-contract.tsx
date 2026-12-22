import { createRef } from 'react'
import { Select as Native } from '@base-ui/react/select'
import type * as Upstream from '@base-ui/react/select'
import { Select } from '@cullenlabs/ui/select'
import type * as Public from '@cullenlabs/ui/select'

type Assert<T extends true> = T
type Equal<A, B> =
  (<T>() => T extends A ? 1 : 2) extends <T>() => T extends B ? 1 : 2 ? true : false
export type SelectContract = [
  Assert<Equal<keyof typeof Public, keyof typeof Upstream>>,
  Assert<Equal<keyof typeof Select, keyof typeof Native>>,
  Assert<Equal<typeof Select.Root, typeof Native.Root>>,
  Assert<Equal<Select.Root.Props<string>, Native.Root.Props<string>>>,
  Assert<Equal<Select.Root.Props<string, true>, Native.Root.Props<string, true>>>,
  Assert<Equal<Select.Root.Props<string, boolean>, Native.Root.Props<string, boolean>>>,
  Assert<Equal<Public.SelectRootProps<string>, Upstream.SelectRootProps<string>>>,
  Assert<Equal<Select.Root.State, Native.Root.State>>,
  Assert<Equal<Select.Root.Actions, Native.Root.Actions>>,
  Assert<Equal<Select.Root.ChangeEventReason, Native.Root.ChangeEventReason>>,
  Assert<Equal<Select.Root.ChangeEventDetails, Native.Root.ChangeEventDetails>>,
  Assert<Equal<Public.SelectRootActions, Upstream.SelectRootActions>>,
  Assert<Equal<Public.SelectRootChangeEventReason, Upstream.SelectRootChangeEventReason>>,
  Assert<Equal<Public.SelectRootChangeEventDetails, Upstream.SelectRootChangeEventDetails>>,
  Assert<Equal<Public.SelectTriggerProps, Select.Trigger.Props>>,
  Assert<Equal<Omit<Select.Trigger.Props, 'size'>, Native.Trigger.Props>>,
  Assert<Equal<Select.Trigger.Props['size'], 'default' | 'sm' | undefined>>,
  Assert<Equal<Select.Trigger.State, Native.Trigger.State>>,
  Assert<Equal<typeof Select.Label, typeof Native.Label>>,
  Assert<Equal<typeof Select.Value, typeof Native.Value>>,
  Assert<Equal<typeof Select.Icon, typeof Native.Icon>>,
  Assert<Equal<typeof Select.Portal, typeof Native.Portal>>,
  Assert<Equal<typeof Select.Backdrop, typeof Native.Backdrop>>,
  Assert<Equal<typeof Select.Positioner, typeof Native.Positioner>>,
  Assert<Equal<typeof Select.Popup, typeof Native.Popup>>,
  Assert<Equal<typeof Select.List, typeof Native.List>>,
  Assert<Equal<typeof Select.Item, typeof Native.Item>>,
  Assert<Equal<typeof Select.ItemText, typeof Native.ItemText>>,
  Assert<Equal<typeof Select.ItemIndicator, typeof Native.ItemIndicator>>,
  Assert<Equal<typeof Select.Arrow, typeof Native.Arrow>>,
  Assert<Equal<typeof Select.ScrollUpArrow, typeof Native.ScrollUpArrow>>,
  Assert<Equal<typeof Select.ScrollDownArrow, typeof Native.ScrollDownArrow>>,
  Assert<Equal<typeof Select.Group, typeof Native.Group>>,
  Assert<Equal<typeof Select.GroupLabel, typeof Native.GroupLabel>>,
  Assert<Equal<typeof Select.Separator, typeof Native.Separator>>,
  Assert<Equal<Select.Label.Props, Public.SelectLabelProps>>,
  Assert<Equal<Select.Label.State, Public.SelectLabelState>>,
  Assert<Equal<Select.Value.Props, Public.SelectValueProps>>,
  Assert<Equal<Select.Value.State, Public.SelectValueState>>,
  Assert<Equal<Select.Icon.Props, Public.SelectIconProps>>,
  Assert<Equal<Select.Icon.State, Public.SelectIconState>>,
  Assert<Equal<Select.Portal.Props, Public.SelectPortalProps>>,
  Assert<Equal<Select.Portal.State, Public.SelectPortalState>>,
  Assert<Equal<Select.Backdrop.Props, Public.SelectBackdropProps>>,
  Assert<Equal<Select.Backdrop.State, Public.SelectBackdropState>>,
  Assert<Equal<Select.Positioner.Props, Public.SelectPositionerProps>>,
  Assert<Equal<Select.Positioner.State, Public.SelectPositionerState>>,
  Assert<Equal<Select.Popup.Props, Public.SelectPopupProps>>,
  Assert<Equal<Select.Popup.State, Public.SelectPopupState>>,
  Assert<Equal<Select.List.Props, Public.SelectListProps>>,
  Assert<Equal<Select.List.State, Public.SelectListState>>,
  Assert<Equal<Select.Item.Props, Public.SelectItemProps>>,
  Assert<Equal<Select.Item.State, Public.SelectItemState>>,
  Assert<Equal<Select.ItemText.Props, Public.SelectItemTextProps>>,
  Assert<Equal<Select.ItemText.State, Public.SelectItemTextState>>,
  Assert<Equal<Select.ItemIndicator.Props, Public.SelectItemIndicatorProps>>,
  Assert<Equal<Select.ItemIndicator.State, Public.SelectItemIndicatorState>>,
  Assert<Equal<Select.Arrow.Props, Public.SelectArrowProps>>,
  Assert<Equal<Select.Arrow.State, Public.SelectArrowState>>,
  Assert<Equal<Select.ScrollUpArrow.Props, Public.SelectScrollUpArrowProps>>,
  Assert<Equal<Select.ScrollUpArrow.State, Public.SelectScrollUpArrowState>>,
  Assert<Equal<Select.ScrollDownArrow.Props, Public.SelectScrollDownArrowProps>>,
  Assert<Equal<Select.ScrollDownArrow.State, Public.SelectScrollDownArrowState>>,
  Assert<Equal<Select.Group.Props, Public.SelectGroupProps>>,
  Assert<Equal<Select.Group.State, Public.SelectGroupState>>,
  Assert<Equal<Select.GroupLabel.Props, Public.SelectGroupLabelProps>>,
  Assert<Equal<Select.GroupLabel.State, Public.SelectGroupLabelState>>,
  Assert<Equal<Select.Separator.Props, Native.Separator.Props>>,
  Assert<Equal<Select.Separator.State, Native.Separator.State>>
]

export function SelectTypeExamples() {
  const inputRef = createRef<HTMLInputElement>()
  const triggerRef = createRef<HTMLButtonElement>()
  const actionsRef = createRef<Select.Root.Actions>()
  return (
    <>
      <Select.Root<{ id: number; name: string }>
        defaultValue={{ id: 1, name: 'One' }}
        inputRef={inputRef}
        actionsRef={actionsRef}
        itemToStringLabel={(item) => item.name}
        itemToStringValue={(item) => String(item.id)}
        isItemEqualToValue={(item, value) => item.id === value.id}
        onValueChange={(value, details) => {
          value?.id.toFixed()
          details.cancel()
        }}
      >
        <Select.Trigger
          ref={triggerRef}
          size="sm"
          className={(state) => (state.open ? 'open' : 'closed')}
          style={(state) => ({ opacity: state.disabled ? 0.5 : 1 })}
        >
          <Select.Value>{(value: { name: string } | null) => value?.name}</Select.Value>
        </Select.Trigger>
      </Select.Root>
      <Select.Root<string, true>
        multiple
        defaultValue={null}
        onValueChange={(values) => values.map((value) => value.toUpperCase())}
      />
      <Select.Root<string>
        value={null}
        items={[
          {
            label: 'Group',
            items: [
              { value: null, label: 'None' },
              { value: 'a', label: 'A' }
            ]
          }
        ]}
      />
      {/* @ts-expect-error Root has no presentation size */}
      <Select.Root size="sm" />
      {/* @ts-expect-error unsupported Trigger size */}
      <Select.Trigger size="lg" />
      {/* @ts-expect-error Value is nongeneric */}
      <Select.Value<string> />
      {/* @ts-expect-error List has no render-child collection API */}
      <Select.List>{(value: string) => value}</Select.List>
      {/* @ts-expect-error multiple callback receives an array */}
      <Select.Root<string, true> multiple onValueChange={(value: string) => value} />
      {/* @ts-expect-error Root has no element ref */}
      <Select.Root ref={triggerRef} />
      {/* @ts-expect-error Popup does not own positioning */}
      <Select.Popup sideOffset={4} />
      {/* @ts-expect-error only Trigger has a size option */}
      <Select.Item size="sm" />
    </>
  )
}
// @ts-expect-error Root Props requires a value type
export type MissingValue = Select.Root.Props
// @ts-expect-error no synthetic close action
export type CloseAction = Select.Root.Actions['close']
// @ts-expect-error style choices are not native callback state
export type SizeState = Select.Trigger.State['size']
// @ts-expect-error Separator is not a named type export from installed Select
export type NamedSeparator = Public.SeparatorProps
// @ts-expect-error there is no Content facade
export const NoContent = Select.Content
