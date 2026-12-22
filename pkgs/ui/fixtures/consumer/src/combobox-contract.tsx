import { Combobox as UpstreamCombobox } from '@base-ui/react/combobox'
import type * as Upstream from '@base-ui/react/combobox'
import { Combobox } from '@cullenlabs/ui/combobox'
import type * as Public from '@cullenlabs/ui/combobox'
type Assert<T extends true> = T
type Equal<A, B> =
  (<T>() => T extends A ? 1 : 2) extends <T>() => T extends B ? 1 : 2 ? true : false
type IsAny<T> = 0 extends 1 & T ? true : false
export type ComboboxContract = [
  Assert<Equal<keyof typeof Public, keyof typeof Upstream>>,
  Assert<Equal<keyof typeof Combobox, keyof typeof UpstreamCombobox>>,
  Assert<Equal<typeof Combobox.Root, typeof UpstreamCombobox.Root>>,
  Assert<Equal<Combobox.Root.Props<string, true>, UpstreamCombobox.Root.Props<string, true>>>,
  Assert<Equal<Public.ComboboxRootProps<string, true>, Upstream.ComboboxRootProps<string, true>>>,
  Assert<Equal<Combobox.Root.State, UpstreamCombobox.Root.State>>,
  Assert<Equal<Public.ComboboxRootState, Upstream.ComboboxRootState>>,
  Assert<Equal<typeof Combobox.Label, typeof UpstreamCombobox.Label>>,
  Assert<Equal<Combobox.Label.Props, UpstreamCombobox.Label.Props>>,
  Assert<Equal<Public.ComboboxLabelProps, Upstream.ComboboxLabelProps>>,
  Assert<Equal<Combobox.Label.State, UpstreamCombobox.Label.State>>,
  Assert<Equal<Public.ComboboxLabelState, Upstream.ComboboxLabelState>>,
  Assert<Equal<typeof Combobox.Value, typeof UpstreamCombobox.Value>>,
  Assert<Equal<Combobox.Value.Props, UpstreamCombobox.Value.Props>>,
  Assert<Equal<Public.ComboboxValueProps, Upstream.ComboboxValueProps>>,
  Assert<Equal<Combobox.Value.State, UpstreamCombobox.Value.State>>,
  Assert<Equal<Public.ComboboxValueState, Upstream.ComboboxValueState>>,
  Assert<Equal<typeof Combobox.Input, typeof UpstreamCombobox.Input>>,
  Assert<Equal<Combobox.Input.Props, UpstreamCombobox.Input.Props>>,
  Assert<Equal<Public.ComboboxInputProps, Upstream.ComboboxInputProps>>,
  Assert<Equal<Combobox.Input.State, UpstreamCombobox.Input.State>>,
  Assert<Equal<Public.ComboboxInputState, Upstream.ComboboxInputState>>,
  Assert<Equal<typeof Combobox.InputGroup, typeof UpstreamCombobox.InputGroup>>,
  Assert<Equal<Combobox.InputGroup.Props, UpstreamCombobox.InputGroup.Props>>,
  Assert<Equal<Public.ComboboxInputGroupProps, Upstream.ComboboxInputGroupProps>>,
  Assert<Equal<Combobox.InputGroup.State, UpstreamCombobox.InputGroup.State>>,
  Assert<Equal<Public.ComboboxInputGroupState, Upstream.ComboboxInputGroupState>>,
  Assert<Equal<typeof Combobox.Trigger, typeof UpstreamCombobox.Trigger>>,
  Assert<Equal<Combobox.Trigger.Props, UpstreamCombobox.Trigger.Props>>,
  Assert<Equal<Public.ComboboxTriggerProps, Upstream.ComboboxTriggerProps>>,
  Assert<Equal<Combobox.Trigger.State, UpstreamCombobox.Trigger.State>>,
  Assert<Equal<Public.ComboboxTriggerState, Upstream.ComboboxTriggerState>>,
  Assert<Equal<typeof Combobox.List, typeof UpstreamCombobox.List>>,
  Assert<Equal<Combobox.List.Props, UpstreamCombobox.List.Props>>,
  Assert<Equal<Public.ComboboxListProps, Upstream.ComboboxListProps>>,
  Assert<Equal<Combobox.List.State, UpstreamCombobox.List.State>>,
  Assert<Equal<Public.ComboboxListState, Upstream.ComboboxListState>>,
  Assert<Equal<typeof Combobox.Status, typeof UpstreamCombobox.Status>>,
  Assert<Equal<Combobox.Status.Props, UpstreamCombobox.Status.Props>>,
  Assert<Equal<Public.ComboboxStatusProps, Upstream.ComboboxStatusProps>>,
  Assert<Equal<Combobox.Status.State, UpstreamCombobox.Status.State>>,
  Assert<Equal<Public.ComboboxStatusState, Upstream.ComboboxStatusState>>,
  Assert<Equal<typeof Combobox.Portal, typeof UpstreamCombobox.Portal>>,
  Assert<Equal<Combobox.Portal.Props, UpstreamCombobox.Portal.Props>>,
  Assert<Equal<Public.ComboboxPortalProps, Upstream.ComboboxPortalProps>>,
  Assert<Equal<Combobox.Portal.State, UpstreamCombobox.Portal.State>>,
  Assert<Equal<Public.ComboboxPortalState, Upstream.ComboboxPortalState>>,
  Assert<Equal<typeof Combobox.Backdrop, typeof UpstreamCombobox.Backdrop>>,
  Assert<Equal<Combobox.Backdrop.Props, UpstreamCombobox.Backdrop.Props>>,
  Assert<Equal<Public.ComboboxBackdropProps, Upstream.ComboboxBackdropProps>>,
  Assert<Equal<Combobox.Backdrop.State, UpstreamCombobox.Backdrop.State>>,
  Assert<Equal<Public.ComboboxBackdropState, Upstream.ComboboxBackdropState>>,
  Assert<Equal<typeof Combobox.Positioner, typeof UpstreamCombobox.Positioner>>,
  Assert<Equal<Combobox.Positioner.Props, UpstreamCombobox.Positioner.Props>>,
  Assert<Equal<Public.ComboboxPositionerProps, Upstream.ComboboxPositionerProps>>,
  Assert<Equal<Combobox.Positioner.State, UpstreamCombobox.Positioner.State>>,
  Assert<Equal<Public.ComboboxPositionerState, Upstream.ComboboxPositionerState>>,
  Assert<Equal<typeof Combobox.Popup, typeof UpstreamCombobox.Popup>>,
  Assert<Equal<Combobox.Popup.Props, UpstreamCombobox.Popup.Props>>,
  Assert<Equal<Public.ComboboxPopupProps, Upstream.ComboboxPopupProps>>,
  Assert<Equal<Combobox.Popup.State, UpstreamCombobox.Popup.State>>,
  Assert<Equal<Public.ComboboxPopupState, Upstream.ComboboxPopupState>>,
  Assert<Equal<typeof Combobox.Arrow, typeof UpstreamCombobox.Arrow>>,
  Assert<Equal<Combobox.Arrow.Props, UpstreamCombobox.Arrow.Props>>,
  Assert<Equal<Public.ComboboxArrowProps, Upstream.ComboboxArrowProps>>,
  Assert<Equal<Combobox.Arrow.State, UpstreamCombobox.Arrow.State>>,
  Assert<Equal<Public.ComboboxArrowState, Upstream.ComboboxArrowState>>,
  Assert<Equal<typeof Combobox.Icon, typeof UpstreamCombobox.Icon>>,
  Assert<Equal<Combobox.Icon.Props, UpstreamCombobox.Icon.Props>>,
  Assert<Equal<Public.ComboboxIconProps, Upstream.ComboboxIconProps>>,
  Assert<Equal<Combobox.Icon.State, UpstreamCombobox.Icon.State>>,
  Assert<Equal<Public.ComboboxIconState, Upstream.ComboboxIconState>>,
  Assert<Equal<typeof Combobox.Group, typeof UpstreamCombobox.Group>>,
  Assert<Equal<Combobox.Group.Props, UpstreamCombobox.Group.Props>>,
  Assert<Equal<Public.ComboboxGroupProps, Upstream.ComboboxGroupProps>>,
  Assert<Equal<Combobox.Group.State, UpstreamCombobox.Group.State>>,
  Assert<Equal<Public.ComboboxGroupState, Upstream.ComboboxGroupState>>,
  Assert<Equal<typeof Combobox.GroupLabel, typeof UpstreamCombobox.GroupLabel>>,
  Assert<Equal<Combobox.GroupLabel.Props, UpstreamCombobox.GroupLabel.Props>>,
  Assert<Equal<Public.ComboboxGroupLabelProps, Upstream.ComboboxGroupLabelProps>>,
  Assert<Equal<Combobox.GroupLabel.State, UpstreamCombobox.GroupLabel.State>>,
  Assert<Equal<Public.ComboboxGroupLabelState, Upstream.ComboboxGroupLabelState>>,
  Assert<Equal<typeof Combobox.Item, typeof UpstreamCombobox.Item>>,
  Assert<Equal<Combobox.Item.Props, UpstreamCombobox.Item.Props>>,
  Assert<Equal<Public.ComboboxItemProps, Upstream.ComboboxItemProps>>,
  Assert<Equal<Combobox.Item.State, UpstreamCombobox.Item.State>>,
  Assert<Equal<Public.ComboboxItemState, Upstream.ComboboxItemState>>,
  Assert<Equal<typeof Combobox.ItemIndicator, typeof UpstreamCombobox.ItemIndicator>>,
  Assert<Equal<Combobox.ItemIndicator.Props, UpstreamCombobox.ItemIndicator.Props>>,
  Assert<Equal<Public.ComboboxItemIndicatorProps, Upstream.ComboboxItemIndicatorProps>>,
  Assert<Equal<Combobox.ItemIndicator.State, UpstreamCombobox.ItemIndicator.State>>,
  Assert<Equal<Public.ComboboxItemIndicatorState, Upstream.ComboboxItemIndicatorState>>,
  Assert<Equal<typeof Combobox.Chips, typeof UpstreamCombobox.Chips>>,
  Assert<Equal<Combobox.Chips.Props, UpstreamCombobox.Chips.Props>>,
  Assert<Equal<Public.ComboboxChipsProps, Upstream.ComboboxChipsProps>>,
  Assert<Equal<Combobox.Chips.State, UpstreamCombobox.Chips.State>>,
  Assert<Equal<Public.ComboboxChipsState, Upstream.ComboboxChipsState>>,
  Assert<Equal<typeof Combobox.Chip, typeof UpstreamCombobox.Chip>>,
  Assert<Equal<Combobox.Chip.Props, UpstreamCombobox.Chip.Props>>,
  Assert<Equal<Public.ComboboxChipProps, Upstream.ComboboxChipProps>>,
  Assert<Equal<Combobox.Chip.State, UpstreamCombobox.Chip.State>>,
  Assert<Equal<Public.ComboboxChipState, Upstream.ComboboxChipState>>,
  Assert<Equal<typeof Combobox.ChipRemove, typeof UpstreamCombobox.ChipRemove>>,
  Assert<Equal<Combobox.ChipRemove.Props, UpstreamCombobox.ChipRemove.Props>>,
  Assert<Equal<Public.ComboboxChipRemoveProps, Upstream.ComboboxChipRemoveProps>>,
  Assert<Equal<Combobox.ChipRemove.State, UpstreamCombobox.ChipRemove.State>>,
  Assert<Equal<Public.ComboboxChipRemoveState, Upstream.ComboboxChipRemoveState>>,
  Assert<Equal<typeof Combobox.Row, typeof UpstreamCombobox.Row>>,
  Assert<Equal<Combobox.Row.Props, UpstreamCombobox.Row.Props>>,
  Assert<Equal<Public.ComboboxRowProps, Upstream.ComboboxRowProps>>,
  Assert<Equal<Combobox.Row.State, UpstreamCombobox.Row.State>>,
  Assert<Equal<Public.ComboboxRowState, Upstream.ComboboxRowState>>,
  Assert<Equal<typeof Combobox.Collection, typeof UpstreamCombobox.Collection>>,
  Assert<Equal<Combobox.Collection.Props, UpstreamCombobox.Collection.Props>>,
  Assert<Equal<Public.ComboboxCollectionProps, Upstream.ComboboxCollectionProps>>,
  Assert<Equal<Combobox.Collection.State, UpstreamCombobox.Collection.State>>,
  Assert<Equal<Public.ComboboxCollectionState, Upstream.ComboboxCollectionState>>,
  Assert<Equal<typeof Combobox.Empty, typeof UpstreamCombobox.Empty>>,
  Assert<Equal<Combobox.Empty.Props, UpstreamCombobox.Empty.Props>>,
  Assert<Equal<Public.ComboboxEmptyProps, Upstream.ComboboxEmptyProps>>,
  Assert<Equal<Combobox.Empty.State, UpstreamCombobox.Empty.State>>,
  Assert<Equal<Public.ComboboxEmptyState, Upstream.ComboboxEmptyState>>,
  Assert<Equal<typeof Combobox.Clear, typeof UpstreamCombobox.Clear>>,
  Assert<Equal<Combobox.Clear.Props, UpstreamCombobox.Clear.Props>>,
  Assert<Equal<Public.ComboboxClearProps, Upstream.ComboboxClearProps>>,
  Assert<Equal<Combobox.Clear.State, UpstreamCombobox.Clear.State>>,
  Assert<Equal<Public.ComboboxClearState, Upstream.ComboboxClearState>>,
  Assert<Equal<typeof Combobox.Separator, typeof UpstreamCombobox.Separator>>,
  Assert<Equal<Combobox.Separator.Props, UpstreamCombobox.Separator.Props>>,
  Assert<Equal<Combobox.Separator.State, UpstreamCombobox.Separator.State>>,
  Assert<Equal<Combobox.Root.Actions, UpstreamCombobox.Root.Actions>>,
  Assert<Equal<Public.ComboboxRootActions, Upstream.ComboboxRootActions>>,
  Assert<Equal<Combobox.Root.ChangeEventReason, UpstreamCombobox.Root.ChangeEventReason>>,
  Assert<Equal<Public.ComboboxRootChangeEventReason, Upstream.ComboboxRootChangeEventReason>>,
  Assert<Equal<Combobox.Root.ChangeEventDetails, UpstreamCombobox.Root.ChangeEventDetails>>,
  Assert<Equal<Public.ComboboxRootChangeEventDetails, Upstream.ComboboxRootChangeEventDetails>>,
  Assert<Equal<Combobox.Root.HighlightEventReason, UpstreamCombobox.Root.HighlightEventReason>>,
  Assert<Equal<Public.ComboboxRootHighlightEventReason, Upstream.ComboboxRootHighlightEventReason>>,
  Assert<Equal<Combobox.Root.HighlightEventDetails, UpstreamCombobox.Root.HighlightEventDetails>>,
  Assert<
    Equal<Public.ComboboxRootHighlightEventDetails, Upstream.ComboboxRootHighlightEventDetails>
  >,
  Assert<Equal<Public.ComboboxFilter, Upstream.ComboboxFilter>>,
  Assert<Equal<Public.ComboboxFilterOptions, Upstream.ComboboxFilterOptions>>,
  Assert<Equal<typeof Combobox.useFilter, typeof UpstreamCombobox.useFilter>>,
  Assert<Equal<typeof Combobox.useFilteredItems, typeof UpstreamCombobox.useFilteredItems>>,
  Assert<
    IsAny<Parameters<Extract<Combobox.List.Props['children'], (...args: never[]) => unknown>>[0]>
  >,
  Assert<
    IsAny<Parameters<Extract<Combobox.Value.Props['children'], (...args: never[]) => unknown>>[0]>
  >,
  Assert<
    IsAny<
      Parameters<Extract<Combobox.Collection.Props['children'], (...args: never[]) => unknown>>[0]
    >
  >,
  Assert<IsAny<Combobox.Item.Props['value']>>
]

type City = { id: number; name: string }
const cities: City[] = [
  { id: 1, name: 'Paris' },
  { id: 2, name: 'Perth' }
]

export function ComboboxInferenceExample() {
  return (
    <>
      <Combobox.Root
        defaultValue={cities[0]}
        itemToStringLabel={(city) => city.name}
        onValueChange={(value) => {
          const inferred: City | null = value
          void inferred
        }}
        onInputValueChange={(value) => {
          const text: string = value
          void text
        }}
        onItemHighlighted={(value) => {
          const inferred: City | undefined = value
          void inferred
        }}
      />
      <Combobox.Root
        multiple
        defaultValue={cities}
        itemToStringValue={(city) => String(city.id)}
        isItemEqualToValue={(a, b) => a.id === b.id}
        onValueChange={(value) => {
          const inferred: City[] = value
          void inferred
        }}
      />
      <Combobox.Root<City, true>
        multiple
        items={[{ label: 'Cities', items: cities }]}
        value={null}
      />
      <Combobox.Root<City> items={cities} value={null} />
    </>
  )
}

function UnsupportedComboboxContracts() {
  // @ts-expect-error Only Root is generic.
  const list = <Combobox.List<City> />
  // @ts-expect-error Collection callback uses installed any, not invented generics.
  const collection = <Combobox.Collection<City>>{() => null}</Combobox.Collection>
  // @ts-expect-error Value callback uses installed any.
  const value = <Combobox.Value<City> />
  // @ts-expect-error Chip uses index/context, not a value prop.
  const chip = <Combobox.Chip value="Paris" />
  // @ts-expect-error No injected removers.
  const remove = <Combobox.Chip showRemove />
  // @ts-expect-error No injected trigger.
  const trigger = <Combobox.Input showTrigger />
  // @ts-expect-error No injected clear.
  const clear = <Combobox.Input showClear />
  // @ts-expect-error No behavioral content convenience.
  const content = Combobox.Content
  // @ts-expect-error No chips input convenience.
  const input = Combobox.ChipsInput
  // @ts-expect-error Anchors belong to callers.
  const anchor = Combobox.useComboboxAnchor
  // @ts-expect-error No invented style option.
  const variant = <Combobox.Root variant="chips" />
  const multiple = (
    // @ts-expect-error Multiple callback always receives an array, not a nullable scalar.
    <Combobox.Root<string, true> multiple onValueChange={(_value: string | null) => {}} />
  )
  // @ts-expect-error Single callback receives nullable value, not an array.
  const single = <Combobox.Root<string> onValueChange={(_value: string[]) => {}} />
  return [
    list,
    collection,
    value,
    chip,
    remove,
    trigger,
    clear,
    content,
    input,
    anchor,
    variant,
    multiple,
    single
  ]
}
void UnsupportedComboboxContracts
