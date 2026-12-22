import { useRef } from 'react'
import { Autocomplete as UpstreamAutocomplete } from '@base-ui/react/autocomplete'
import type * as Upstream from '@base-ui/react/autocomplete'
import { Autocomplete } from '@cullenlabs/ui/autocomplete'
import type * as Public from '@cullenlabs/ui/autocomplete'
import { Button } from '@cullenlabs/ui/button'

type Assert<T extends true> = T
type Equal<A, B> =
  (<T>() => T extends A ? 1 : 2) extends <T>() => T extends B ? 1 : 2 ? true : false
type IsAny<T> = 0 extends 1 & T ? true : false

export type AutocompleteContract = [
  Assert<Equal<keyof typeof Public, keyof typeof Upstream>>,
  Assert<Equal<keyof typeof Autocomplete, keyof typeof UpstreamAutocomplete>>,
  Assert<Equal<typeof Autocomplete.Root, typeof UpstreamAutocomplete.Root>>,
  Assert<
    Equal<
      Autocomplete.Root.Props<{ id: number; name: string }>,
      UpstreamAutocomplete.Root.Props<{ id: number; name: string }>
    >
  >,
  Assert<Equal<Autocomplete.Root.State, UpstreamAutocomplete.Root.State>>,
  Assert<Equal<Autocomplete.Root.Actions, UpstreamAutocomplete.Root.Actions>>,
  Assert<Equal<Autocomplete.Root.ChangeEventReason, UpstreamAutocomplete.Root.ChangeEventReason>>,
  Assert<Equal<Autocomplete.Root.ChangeEventDetails, UpstreamAutocomplete.Root.ChangeEventDetails>>,
  Assert<
    Equal<Autocomplete.Root.HighlightEventReason, UpstreamAutocomplete.Root.HighlightEventReason>
  >,
  Assert<
    Equal<Autocomplete.Root.HighlightEventDetails, UpstreamAutocomplete.Root.HighlightEventDetails>
  >,
  Assert<Equal<typeof Autocomplete.Value, typeof UpstreamAutocomplete.Value>>,
  Assert<Equal<Autocomplete.Value.Props, UpstreamAutocomplete.Value.Props>>,
  Assert<Equal<Autocomplete.Value.State, UpstreamAutocomplete.Value.State>>,
  Assert<Equal<typeof Autocomplete.Trigger, typeof UpstreamAutocomplete.Trigger>>,
  Assert<Equal<Autocomplete.Trigger.Props, UpstreamAutocomplete.Trigger.Props>>,
  Assert<Equal<Autocomplete.Trigger.State, UpstreamAutocomplete.Trigger.State>>,
  Assert<Equal<typeof Autocomplete.Input, typeof UpstreamAutocomplete.Input>>,
  Assert<Equal<Autocomplete.Input.Props, UpstreamAutocomplete.Input.Props>>,
  Assert<Equal<Autocomplete.Input.State, UpstreamAutocomplete.Input.State>>,
  Assert<Equal<typeof Autocomplete.InputGroup, typeof UpstreamAutocomplete.InputGroup>>,
  Assert<Equal<Autocomplete.InputGroup.Props, UpstreamAutocomplete.InputGroup.Props>>,
  Assert<Equal<Autocomplete.InputGroup.State, UpstreamAutocomplete.InputGroup.State>>,
  Assert<Equal<typeof Autocomplete.Icon, typeof UpstreamAutocomplete.Icon>>,
  Assert<Equal<Autocomplete.Icon.Props, UpstreamAutocomplete.Icon.Props>>,
  Assert<Equal<Autocomplete.Icon.State, UpstreamAutocomplete.Icon.State>>,
  Assert<Equal<typeof Autocomplete.Clear, typeof UpstreamAutocomplete.Clear>>,
  Assert<Equal<Autocomplete.Clear.Props, UpstreamAutocomplete.Clear.Props>>,
  Assert<Equal<Autocomplete.Clear.State, UpstreamAutocomplete.Clear.State>>,
  Assert<Equal<typeof Autocomplete.List, typeof UpstreamAutocomplete.List>>,
  Assert<Equal<Autocomplete.List.Props, UpstreamAutocomplete.List.Props>>,
  Assert<Equal<Autocomplete.List.State, UpstreamAutocomplete.List.State>>,
  Assert<Equal<typeof Autocomplete.Status, typeof UpstreamAutocomplete.Status>>,
  Assert<Equal<Autocomplete.Status.Props, UpstreamAutocomplete.Status.Props>>,
  Assert<Equal<Autocomplete.Status.State, UpstreamAutocomplete.Status.State>>,
  Assert<Equal<typeof Autocomplete.Portal, typeof UpstreamAutocomplete.Portal>>,
  Assert<Equal<Autocomplete.Portal.Props, UpstreamAutocomplete.Portal.Props>>,
  Assert<Equal<Autocomplete.Portal.State, UpstreamAutocomplete.Portal.State>>,
  Assert<Equal<typeof Autocomplete.Backdrop, typeof UpstreamAutocomplete.Backdrop>>,
  Assert<Equal<Autocomplete.Backdrop.Props, UpstreamAutocomplete.Backdrop.Props>>,
  Assert<Equal<Autocomplete.Backdrop.State, UpstreamAutocomplete.Backdrop.State>>,
  Assert<Equal<typeof Autocomplete.Positioner, typeof UpstreamAutocomplete.Positioner>>,
  Assert<Equal<Autocomplete.Positioner.Props, UpstreamAutocomplete.Positioner.Props>>,
  Assert<Equal<Autocomplete.Positioner.State, UpstreamAutocomplete.Positioner.State>>,
  Assert<Equal<typeof Autocomplete.Popup, typeof UpstreamAutocomplete.Popup>>,
  Assert<Equal<Autocomplete.Popup.Props, UpstreamAutocomplete.Popup.Props>>,
  Assert<Equal<Autocomplete.Popup.State, UpstreamAutocomplete.Popup.State>>,
  Assert<Equal<typeof Autocomplete.Arrow, typeof UpstreamAutocomplete.Arrow>>,
  Assert<Equal<Autocomplete.Arrow.Props, UpstreamAutocomplete.Arrow.Props>>,
  Assert<Equal<Autocomplete.Arrow.State, UpstreamAutocomplete.Arrow.State>>,
  Assert<Equal<typeof Autocomplete.Group, typeof UpstreamAutocomplete.Group>>,
  Assert<Equal<Autocomplete.Group.Props, UpstreamAutocomplete.Group.Props>>,
  Assert<Equal<Autocomplete.Group.State, UpstreamAutocomplete.Group.State>>,
  Assert<Equal<typeof Autocomplete.GroupLabel, typeof UpstreamAutocomplete.GroupLabel>>,
  Assert<Equal<Autocomplete.GroupLabel.Props, UpstreamAutocomplete.GroupLabel.Props>>,
  Assert<Equal<Autocomplete.GroupLabel.State, UpstreamAutocomplete.GroupLabel.State>>,
  Assert<Equal<typeof Autocomplete.Item, typeof UpstreamAutocomplete.Item>>,
  Assert<Equal<Autocomplete.Item.Props, UpstreamAutocomplete.Item.Props>>,
  Assert<Equal<Autocomplete.Item.State, UpstreamAutocomplete.Item.State>>,
  Assert<Equal<typeof Autocomplete.Row, typeof UpstreamAutocomplete.Row>>,
  Assert<Equal<Autocomplete.Row.Props, UpstreamAutocomplete.Row.Props>>,
  Assert<Equal<Autocomplete.Row.State, UpstreamAutocomplete.Row.State>>,
  Assert<Equal<typeof Autocomplete.Collection, typeof UpstreamAutocomplete.Collection>>,
  Assert<Equal<Autocomplete.Collection.Props, UpstreamAutocomplete.Collection.Props>>,
  Assert<Equal<Autocomplete.Collection.State, UpstreamAutocomplete.Collection.State>>,
  Assert<Equal<typeof Autocomplete.Empty, typeof UpstreamAutocomplete.Empty>>,
  Assert<Equal<Autocomplete.Empty.Props, UpstreamAutocomplete.Empty.Props>>,
  Assert<Equal<Autocomplete.Empty.State, UpstreamAutocomplete.Empty.State>>,
  Assert<Equal<typeof Autocomplete.Separator, typeof UpstreamAutocomplete.Separator>>,
  Assert<Equal<Autocomplete.Separator.Props, UpstreamAutocomplete.Separator.Props>>,
  Assert<Equal<Autocomplete.Separator.State, UpstreamAutocomplete.Separator.State>>,
  Assert<Equal<Public.AutocompleteTriggerProps, Upstream.AutocompleteTriggerProps>>,
  Assert<Equal<Public.AutocompleteTriggerState, Upstream.AutocompleteTriggerState>>,
  Assert<Equal<Public.AutocompleteInputProps, Upstream.AutocompleteInputProps>>,
  Assert<Equal<Public.AutocompleteInputState, Upstream.AutocompleteInputState>>,
  Assert<Equal<Public.AutocompleteInputGroupProps, Upstream.AutocompleteInputGroupProps>>,
  Assert<Equal<Public.AutocompleteInputGroupState, Upstream.AutocompleteInputGroupState>>,
  Assert<Equal<Public.AutocompletePopupProps, Upstream.AutocompletePopupProps>>,
  Assert<Equal<Public.AutocompletePopupState, Upstream.AutocompletePopupState>>,
  Assert<Equal<Public.AutocompletePositionerProps, Upstream.AutocompletePositionerProps>>,
  Assert<Equal<Public.AutocompletePositionerState, Upstream.AutocompletePositionerState>>,
  Assert<Equal<Public.AutocompleteListProps, Upstream.AutocompleteListProps>>,
  Assert<Equal<Public.AutocompleteListState, Upstream.AutocompleteListState>>,
  Assert<Equal<Public.AutocompleteItemProps, Upstream.AutocompleteItemProps>>,
  Assert<Equal<Public.AutocompleteItemState, Upstream.AutocompleteItemState>>,
  Assert<Equal<Public.AutocompleteArrowProps, Upstream.AutocompleteArrowProps>>,
  Assert<Equal<Public.AutocompleteArrowState, Upstream.AutocompleteArrowState>>,
  Assert<Equal<Public.AutocompleteBackdropProps, Upstream.AutocompleteBackdropProps>>,
  Assert<Equal<Public.AutocompleteBackdropState, Upstream.AutocompleteBackdropState>>,
  Assert<Equal<Public.AutocompletePortalProps, Upstream.AutocompletePortalProps>>,
  Assert<Equal<Public.AutocompleteGroupProps, Upstream.AutocompleteGroupProps>>,
  Assert<Equal<Public.AutocompleteGroupState, Upstream.AutocompleteGroupState>>,
  Assert<Equal<Public.AutocompleteGroupLabelProps, Upstream.AutocompleteGroupLabelProps>>,
  Assert<Equal<Public.AutocompleteGroupLabelState, Upstream.AutocompleteGroupLabelState>>,
  Assert<Equal<Public.AutocompleteEmptyProps, Upstream.AutocompleteEmptyProps>>,
  Assert<Equal<Public.AutocompleteEmptyState, Upstream.AutocompleteEmptyState>>,
  Assert<Equal<Public.AutocompleteStatusProps, Upstream.AutocompleteStatusProps>>,
  Assert<Equal<Public.AutocompleteStatusState, Upstream.AutocompleteStatusState>>,
  Assert<Equal<Public.AutocompleteCollectionProps, Upstream.AutocompleteCollectionProps>>,
  Assert<Equal<Public.AutocompleteFilter, Upstream.AutocompleteFilter>>,
  Assert<Equal<Public.AutocompleteFilterOptions, Upstream.AutocompleteFilterOptions>>,
  Assert<Equal<Public.AutocompleteRootState, Upstream.AutocompleteRootState>>,
  Assert<Equal<Public.AutocompleteRootActions, Upstream.AutocompleteRootActions>>,
  Assert<
    Equal<Public.AutocompleteRootChangeEventReason, Upstream.AutocompleteRootChangeEventReason>
  >,
  Assert<
    Equal<Public.AutocompleteRootChangeEventDetails, Upstream.AutocompleteRootChangeEventDetails>
  >,
  Assert<
    Equal<
      Public.AutocompleteRootHighlightEventReason,
      Upstream.AutocompleteRootHighlightEventReason
    >
  >,
  Assert<
    Equal<
      Public.AutocompleteRootHighlightEventDetails,
      Upstream.AutocompleteRootHighlightEventDetails
    >
  >,
  Assert<
    Equal<
      Public.AutocompleteRootProps<{ id: number; name: string }>,
      Upstream.AutocompleteRootProps<{ id: number; name: string }>
    >
  >,
  Assert<Equal<Public.AutocompleteValueState, Upstream.AutocompleteValueState>>,
  Assert<Equal<Public.AutocompleteValueProps, Upstream.AutocompleteValueProps>>,
  Assert<Equal<typeof Public.AutocompleteRoot, typeof Upstream.AutocompleteRoot>>,
  Assert<Equal<Public.AutocompleteRoot.Props<string>, Upstream.AutocompleteRoot.Props<string>>>,
  Assert<Equal<Public.AutocompleteRoot.State, Upstream.AutocompleteRoot.State>>,
  Assert<Equal<typeof Public.AutocompleteValue, typeof Upstream.AutocompleteValue>>,
  Assert<Equal<Public.AutocompleteValue.Props, Upstream.AutocompleteValue.Props>>,
  Assert<Equal<Public.AutocompleteValue.State, Upstream.AutocompleteValue.State>>,
  Assert<Equal<typeof Autocomplete.useFilter, typeof UpstreamAutocomplete.useFilter>>,
  Assert<Equal<typeof Autocomplete.useFilteredItems, typeof UpstreamAutocomplete.useFilteredItems>>,
  Assert<IsAny<Parameters<Autocomplete.Collection.Props['children']>[0]>>,
  Assert<
    IsAny<
      Parameters<Extract<Autocomplete.List.Props['children'], (...args: never[]) => unknown>>[0]
    >
  >,
  Assert<
    Equal<
      Parameters<Extract<Autocomplete.Value.Props['children'], (...args: never[]) => unknown>>[0],
      string
    >
  >
]

type City = { id: number; name: string }
const cities: City[] = [
  { id: 1, name: 'Paris' },
  { id: 2, name: 'Perth' }
]
const groups = [{ label: 'Cities', items: cities }]

export function AutocompleteInferenceExample() {
  const filter = Autocomplete.useFilter({ locale: ['en'], sensitivity: 'base' })
  return (
    <>
      <Autocomplete.Root
        items={cities}
        itemToStringValue={(city) => city.name}
        filter={(city, query, toString) => filter.contains(city, query, toString)}
        onItemHighlighted={(city) => {
          const inferred: City | undefined = city
          void inferred
        }}
        onValueChange={(value) => {
          const text: string = value
          void text
        }}
      />
      <Autocomplete.Root
        items={groups}
        itemToStringValue={(city) => city.name}
        onItemHighlighted={(city) => {
          const inferred: City | undefined = city
          void inferred
        }}
      />
      <Autocomplete.Root<City> items={cities} />
    </>
  )
}

function FilteredCount() {
  const items = Autocomplete.useFilteredItems<(typeof groups)[number]>()
  return (
    <Autocomplete.Status>
      {items.reduce((count, group) => count + group.items.length, 0)} cities
    </Autocomplete.Status>
  )
}

export function AutocompleteContractExample() {
  const input = useRef<HTMLInputElement>(null)
  const popup = useRef<HTMLDivElement>(null)
  return (
    <section aria-label="Autocomplete fixture" style={{ maxWidth: 320 }}>
      <h2>Autocomplete public composition</h2>
      <Autocomplete.Root items={groups} itemToStringValue={(city) => city.name}>
        <Autocomplete.InputGroup
          className="autocomplete-group-override"
          data-testid="fixture-autocomplete-group"
        >
          <Autocomplete.Input
            ref={input}
            aria-label="Fixture city"
            className={(s) => (s.open ? 'autocomplete-input-override' : undefined)}
            style={(s) => ({ letterSpacing: s.open ? '2px' : undefined })}
            render={<input />}
          />
          <Autocomplete.Trigger
            aria-label="Show cities"
            render={<Button variant="ghost" size="icon-xs" />}
          >
            <Autocomplete.Icon className="autocomplete-icon-override">↓</Autocomplete.Icon>
          </Autocomplete.Trigger>
          <Autocomplete.Clear
            aria-label="Clear city"
            render={<Button variant="ghost" size="icon-xs" />}
          >
            ×
          </Autocomplete.Clear>
        </Autocomplete.InputGroup>
        <Autocomplete.Value>{(text) => <output>City: {text}</output>}</Autocomplete.Value>
        <Autocomplete.Portal>
          <Autocomplete.Positioner
            align="start"
            sideOffset={6}
            className="autocomplete-positioner-override"
          >
            <Autocomplete.Popup
              ref={popup}
              className="autocomplete-popup-override"
              data-testid="fixture-autocomplete-popup"
            >
              <Autocomplete.Empty className="autocomplete-empty-override">
                No cities
              </Autocomplete.Empty>
              <FilteredCount />
              <Autocomplete.List className="autocomplete-list-override">
                {(group: (typeof groups)[number]) => (
                  <Autocomplete.Group key={group.label} items={group.items}>
                    <Autocomplete.GroupLabel className="autocomplete-label-override">
                      {group.label}
                    </Autocomplete.GroupLabel>
                    <Autocomplete.Collection>
                      {(city: City) => (
                        <Autocomplete.Item
                          key={city.id}
                          value={city}
                          className="autocomplete-item-override"
                        >
                          {city.name}
                        </Autocomplete.Item>
                      )}
                    </Autocomplete.Collection>
                  </Autocomplete.Group>
                )}
              </Autocomplete.List>
              <Autocomplete.Separator className="autocomplete-separator-override" />
            </Autocomplete.Popup>
          </Autocomplete.Positioner>
        </Autocomplete.Portal>
      </Autocomplete.Root>
      <Autocomplete.Root>
        <Autocomplete.Input
          aria-label="Fixture standalone"
          className="autocomplete-input-override"
        />
      </Autocomplete.Root>
    </section>
  )
}

function UnsupportedAutocompleteContracts() {
  // @ts-expect-error Autocomplete has no multiple-selection model.
  const multiple = <Autocomplete.Root multiple />
  // @ts-expect-error Selection mode is intentionally absent from Autocomplete.
  const selection = <Autocomplete.Root selectionMode="single" />
  // @ts-expect-error Object suggestions are not the input value.
  const selected = <Autocomplete.Root items={cities} value={cities[0]} />
  // @ts-expect-error No invented Root styling options.
  const size = <Autocomplete.Root size="sm" />
  // @ts-expect-error Installed List is not generic.
  const list = <Autocomplete.List<City> />
  // @ts-expect-error Installed Collection is not generic.
  const collection = <Autocomplete.Collection<City>>{() => null}</Autocomplete.Collection>
  // @ts-expect-error Installed Value renders a string and is not generic.
  const value = <Autocomplete.Value<City> />
  // @ts-expect-error No selection indicators in this family.
  const indicator = Autocomplete.ItemIndicator
  // @ts-expect-error No chips in this family.
  const chips = Autocomplete.Chips
  // @ts-expect-error Autocomplete uses the core filter, not Combobox multiple options.
  Autocomplete.useFilter({ multiple: true })
  return [multiple, selection, selected, size, list, collection, value, indicator, chips]
}
void UnsupportedAutocompleteContracts
