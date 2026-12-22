import { useState } from 'react'
import { Select } from '@cullenlabs/ui/select'
import { DirectionProvider } from '@cullenlabs/ui/direction-provider'

const fruits = ['Apple', 'Pear', 'Plum']
const entries = Array.from(
  { length: 40 },
  (_, index) => `Choice ${String(index + 1).padStart(2, '0')}`
)

function FruitOptions() {
  return (
    <Select.List>
      <Select.Group>
        <Select.GroupLabel>Fruit choices</Select.GroupLabel>
        {fruits.map((fruit) => (
          <Select.Item key={fruit} value={fruit}>
            <Select.ItemText>{fruit}</Select.ItemText>
            <Select.ItemIndicator>
              <span aria-hidden="true">✓</span>
            </Select.ItemIndicator>
          </Select.Item>
        ))}
      </Select.Group>
      <Select.Separator />
      <Select.Group>
        <Select.Item value="Unavailable" disabled>
          <Select.ItemText>Unavailable</Select.ItemText>
        </Select.Item>
      </Select.Group>
    </Select.List>
  )
}

export function SelectConsumerExample() {
  const [fruit, setFruit] = useState<string | null>(null)
  const [selected, setSelected] = useState<string[]>([])
  const [open, setOpen] = useState(false)
  const [submitted, setSubmitted] = useState('Not submitted')
  return (
    <section aria-label="Select consumer" className="select-consumer">
      <h2>Ordinary Select choices</h2>
      <p>Explicit parts and caller-owned state. No imperative mount ownership.</p>
      <form
        onSubmit={(event) => {
          event.preventDefault()
          const data = new FormData(event.currentTarget)
          setSubmitted(
            JSON.stringify({
              fruit: data.get('fruit'),
              basket: data.getAll('basket'),
              fixed: data.get('fixed'),
              disabled: data.get('disabled')
            })
          )
        }}
      >
        <Select.Root
          name="fruit"
          value={fruit}
          onValueChange={setFruit}
          open={open}
          onOpenChange={setOpen}
          required
        >
          <Select.Label>Required fruit</Select.Label>
          <Select.Trigger data-testid="single-trigger">
            <Select.Value placeholder="Choose a fruit" />
            <Select.Icon>
              <span aria-hidden="true">⌄</span>
            </Select.Icon>
          </Select.Trigger>
          <Select.Portal>
            <Select.Positioner alignItemWithTrigger={false} align="start" sideOffset={6}>
              <Select.Popup data-testid="single-popup">
                <FruitOptions />
              </Select.Popup>
            </Select.Positioner>
          </Select.Portal>
        </Select.Root>
        <output aria-label="Selected fruit">{fruit ?? 'None'}</output>
        <div className="select-actions">
          <button type="button" onClick={() => setFruit('Plum')}>
            Choose Plum externally
          </button>
          <button type="button" onClick={() => setFruit(null)}>
            Clear fruit
          </button>
          <button type="button" onClick={() => setOpen(true)}>
            Open fruit externally
          </button>
        </div>
        <Select.Root multiple name="basket" value={selected} onValueChange={setSelected}>
          <Select.Label>Fruit basket</Select.Label>
          <Select.Trigger size="sm" data-testid="multiple-trigger">
            <Select.Value placeholder="Choose several" />
            <Select.Icon>
              <span aria-hidden="true">⌄</span>
            </Select.Icon>
          </Select.Trigger>
          <Select.Portal>
            <Select.Positioner alignItemWithTrigger={false} align="start" sideOffset={6}>
              <Select.Popup data-testid="multiple-popup">
                <FruitOptions />
              </Select.Popup>
            </Select.Positioner>
          </Select.Portal>
        </Select.Root>
        <output aria-label="Selected basket">{selected.join(', ') || 'None'}</output>
        <button type="button" onClick={() => setSelected(['Plum'])}>
          Replace basket externally
        </button>
        <Select.Root name="fixed" defaultValue="Pear" readOnly>
          <Select.Label>Read-only fruit</Select.Label>
          <Select.Trigger>
            <Select.Value />
          </Select.Trigger>
          <Select.Portal>
            <Select.Positioner>
              <Select.Popup>
                <FruitOptions />
              </Select.Popup>
            </Select.Positioner>
          </Select.Portal>
        </Select.Root>
        <Select.Root name="disabled" defaultValue="Apple" disabled>
          <Select.Label>Disabled fruit</Select.Label>
          <Select.Trigger>
            <Select.Value />
          </Select.Trigger>
          <Select.Portal>
            <Select.Positioner>
              <Select.Popup>
                <FruitOptions />
              </Select.Popup>
            </Select.Positioner>
          </Select.Portal>
        </Select.Root>
        <button type="submit">Submit choices</button>
        <output aria-label="Submitted choices">{submitted}</output>
      </form>
      <section aria-label="Aligned selection">
        <h3>Native mouse alignment</h3>
        <Select.Root defaultValue="Pear">
          <Select.Label>Aligned fruit</Select.Label>
          <Select.Trigger data-testid="aligned-trigger">
            <Select.Value />
            <Select.Icon>
              <span aria-hidden="true">⌄</span>
            </Select.Icon>
          </Select.Trigger>
          <Select.Portal>
            <Select.Positioner>
              <Select.Popup data-testid="aligned-popup">
                <FruitOptions />
              </Select.Popup>
            </Select.Positioner>
          </Select.Portal>
        </Select.Root>
      </section>
      <section aria-label="Long selection">
        <h3>Forty choices</h3>
        <Select.Root defaultValue="Choice 01">
          <Select.Label>Long list</Select.Label>
          <Select.Trigger data-testid="long-trigger">
            <Select.Value />
            <Select.Icon>
              <span aria-hidden="true">⌄</span>
            </Select.Icon>
          </Select.Trigger>
          <Select.Portal>
            <Select.Positioner alignItemWithTrigger={false} align="start" sideOffset={6}>
              <Select.Popup data-testid="long-popup">
                <Select.ScrollUpArrow data-testid="scroll-up">
                  <span aria-hidden="true">▲</span>
                </Select.ScrollUpArrow>
                <Select.List className="select-long-list" data-testid="long-list">
                  {entries.map((entry) => (
                    <Select.Item key={entry} value={entry}>
                      <Select.ItemText>{entry}</Select.ItemText>
                      <Select.ItemIndicator>
                        <span aria-hidden="true">✓</span>
                      </Select.ItemIndicator>
                    </Select.Item>
                  ))}
                </Select.List>
                <Select.ScrollDownArrow data-testid="scroll-down">
                  <span aria-hidden="true">▼</span>
                </Select.ScrollDownArrow>
              </Select.Popup>
            </Select.Positioner>
          </Select.Portal>
        </Select.Root>
      </section>
      <DirectionProvider direction="rtl">
        <section dir="rtl" aria-label="Right-to-left selection">
          <h3>Right-to-left</h3>
          <Select.Root defaultValue="Pear">
            <Select.Label>RTL fruit</Select.Label>
            <Select.Trigger data-testid="rtl-trigger">
              <Select.Value />
              <Select.Icon>
                <span aria-hidden="true">⌄</span>
              </Select.Icon>
            </Select.Trigger>
            <Select.Portal>
              <Select.Positioner
                dir="rtl"
                alignItemWithTrigger={false}
                align="start"
                sideOffset={6}
              >
                <Select.Popup data-testid="rtl-popup">
                  <FruitOptions />
                </Select.Popup>
              </Select.Positioner>
            </Select.Portal>
          </Select.Root>
        </section>
      </DirectionProvider>
      <section aria-label="Consumer presentation">
        <h3>Caller CSS, callbacks and tokens</h3>
        <Select.Root defaultValue="Apple">
          <Select.Label>Custom fruit</Select.Label>
          <Select.Trigger
            data-testid="custom-trigger"
            render={<button />}
            className={() => 'select-custom-trigger'}
            style={() => ({ letterSpacing: '2px' })}
          >
            <Select.Value />
            <Select.Icon>
              <span aria-hidden="true">⌄</span>
            </Select.Icon>
          </Select.Trigger>
          <Select.Portal>
            <Select.Positioner
              alignItemWithTrigger={false}
              align="start"
              sideOffset={6}
              className="select-token-scope"
            >
              <Select.Popup data-testid="custom-popup" className="select-custom-popup">
                <FruitOptions />
              </Select.Popup>
            </Select.Positioner>
          </Select.Portal>
        </Select.Root>
        <Select.Root defaultValue="Pear">
          <Select.Label>Inline fruit</Select.Label>
          <Select.Trigger data-testid="inline-trigger" style={{ height: 44, borderRadius: 3 }}>
            <Select.Value />
          </Select.Trigger>
          <Select.Portal>
            <Select.Positioner alignItemWithTrigger={false}>
              <Select.Popup>
                <FruitOptions />
              </Select.Popup>
            </Select.Positioner>
          </Select.Portal>
        </Select.Root>
        <Select.Root>
          <Select.Trigger hidden data-testid="hidden-trigger">
            Hidden choice
          </Select.Trigger>
        </Select.Root>
      </section>
    </section>
  )
}
