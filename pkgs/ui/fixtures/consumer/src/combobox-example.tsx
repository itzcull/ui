import { useRef, useState } from 'react'
import { Combobox } from '@cullenlabs/ui/combobox'
import { Button } from '@cullenlabs/ui/button'
import type { ComboboxFilter } from '@cullenlabs/ui/combobox'

const fruits = ['Apple', 'Apricot', 'Pear']
function Count() {
  const items = Combobox.useFilteredItems<string>()
  return <Combobox.Status>{items.length} choices</Combobox.Status>
}
export function ComboboxContractExample() {
  const anchor = useRef<HTMLDivElement>(null)
  const [value, setValue] = useState<string[]>([])
  const filter: ComboboxFilter = Combobox.useFilter({ multiple: true, value, sensitivity: 'base' })
  return (
    <section aria-label="Combobox fixture" style={{ maxWidth: 320 }}>
      <h2>Selected fruits</h2>
      <Combobox.Root
        multiple
        items={fruits}
        value={value}
        onValueChange={setValue}
        filter={filter.contains}
      >
        <Combobox.Chips
          ref={anchor}
          className="combobox-chips-override"
          data-testid="fixture-chips"
        >
          <Combobox.Value>
            {(selected: string[]) =>
              selected.map((fruit) => (
                <Combobox.Chip key={fruit} className="combobox-chip-override">
                  {fruit}
                  <Combobox.ChipRemove
                    aria-label={`Remove ${fruit}`}
                    render={<Button variant="ghost" size="icon-xs" />}
                    className="combobox-remove-override"
                  >
                    ×
                  </Combobox.ChipRemove>
                </Combobox.Chip>
              ))
            }
          </Combobox.Value>
          <Combobox.Input
            aria-label="Fixture fruits"
            className={(s) => (s.open ? 'combobox-input-override' : undefined)}
            style={() => ({ letterSpacing: '2px' })}
          />
          <Combobox.Trigger
            aria-label="Show fixture fruits"
            render={<Button variant="ghost" size="icon-xs" />}
          >
            <Combobox.Icon>↓</Combobox.Icon>
          </Combobox.Trigger>
          <Combobox.Clear aria-label="Clear fixture fruits">×</Combobox.Clear>
        </Combobox.Chips>
        <output data-testid="fixture-selection">{value.join(', ') || 'None'}</output>
        <Combobox.Portal>
          <Combobox.Positioner anchor={anchor} sideOffset={6} align="start">
            <Combobox.Popup
              className="combobox-popup-override"
              data-testid="fixture-combobox-popup"
            >
              <Combobox.Empty>No fruits</Combobox.Empty>
              <Count />
              <Combobox.List>
                {(fruit: string) => (
                  <Combobox.Item key={fruit} value={fruit} className="combobox-item-override">
                    {fruit}
                    <Combobox.ItemIndicator>✓</Combobox.ItemIndicator>
                  </Combobox.Item>
                )}
              </Combobox.List>
            </Combobox.Popup>
          </Combobox.Positioner>
        </Combobox.Portal>
      </Combobox.Root>
    </section>
  )
}

const projects = Array.from(
  { length: 40 },
  (_, index) => `Project ${String(index + 1).padStart(2, '0')}`
)

// A caller-owned collision boundary constrains the popup without changing the viewport.
export function ComboboxScrollableExample({ grouped = false }: { grouped?: boolean }) {
  const [boundary, setBoundary] = useState<HTMLDivElement | null>(null)
  return (
    <section aria-label="Scrollable Combobox fixture">
      <h2>Search a long project list</h2>
      <div ref={setBoundary} className="combobox-scroll-boundary" data-testid="scroll-boundary">
        <Combobox.Root items={projects}>
          <Combobox.Label>Project</Combobox.Label>
          <Combobox.Trigger render={<Button variant="outline" />}>
            <Combobox.Value placeholder="Choose a project" />
          </Combobox.Trigger>
          <Combobox.Portal>
            <Combobox.Positioner
              collisionBoundary={boundary ?? undefined}
              sideOffset={6}
              align="start"
            >
              <Combobox.Popup data-testid="scroll-popup" className="combobox-scroll-popup">
                {grouped ? (
                  <Combobox.InputGroup data-testid="scroll-search-control">
                    <Combobox.Input aria-label="Search projects" />
                  </Combobox.InputGroup>
                ) : (
                  <Combobox.Input
                    aria-label="Search projects"
                    data-testid="scroll-search-control"
                  />
                )}
                <Combobox.List data-testid="scroll-list">
                  {(project: string) => (
                    <Combobox.Item key={project} value={project}>
                      {project}
                    </Combobox.Item>
                  )}
                </Combobox.List>
                <Combobox.Status data-testid="scroll-footer">Choose one project</Combobox.Status>
              </Combobox.Popup>
            </Combobox.Positioner>
          </Combobox.Portal>
        </Combobox.Root>
      </div>
    </section>
  )
}
