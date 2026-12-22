import { useState } from 'react'
import { Button } from '@cullenlabs/ui/button'
import { ToggleGroup } from '@cullenlabs/ui/toggle-group'
import { Toggle } from '@cullenlabs/ui/toggle'
import { DirectionProvider } from '@cullenlabs/ui/direction-provider'

export function ToggleGroupContractExample() {
  const [value, setValue] = useState<string[]>(['bold'])
  const [alignment, setAlignment] = useState<string[]>(['left'])
  return (
    <section aria-label="ToggleGroup contract" className="consumer-toggle-group-examples">
      <h2>Explicit ToggleGroup composition</h2>
      <ToggleGroup
        aria-label="Fixture formatting"
        value={value}
        onValueChange={setValue}
        multiple
        className="consumer-toggle-group"
      >
        <Toggle value="bold" variant="outline">
          Fixture bold
        </Toggle>
        <Toggle value="italic" variant="outline">
          Fixture italic
        </Toggle>
      </ToggleGroup>
      <output aria-label="Fixture formatting value">{value.join(',') || 'none'}</output>
      <Button
        style={{ justifySelf: 'start' }}
        onClick={() => {
          setAlignment(['left'])
          setValue(['bold'])
        }}
      >
        Restore fixture choices
      </Button>
      <ToggleGroup
        aria-label="Fixture controlled single"
        value={alignment}
        onValueChange={setAlignment}
      >
        <Toggle value="left">Left</Toggle>
        <Toggle value="right">Right</Toggle>
      </ToggleGroup>
      <output aria-label="Fixture alignment value">{alignment.join(',') || 'none'}</output>
      <ToggleGroup
        aria-label="Fixture uncontrolled multiple"
        multiple
        defaultValue={['one']}
        className="consumer-toggle-group-joined"
      >
        <Toggle value="one" variant="outline">
          One
        </Toggle>
        <Toggle value="two" variant="outline">
          Two
        </Toggle>
        <Toggle value="three" variant="outline" disabled>
          Three
        </Toggle>
      </ToggleGroup>
      <ToggleGroup aria-label="Fixture single" defaultValue={['left']} style={{ gap: 8 }}>
        <Toggle value="left">Left</Toggle>
        <Toggle value="center">Center</Toggle>
        <Toggle value="right">Right</Toggle>
      </ToggleGroup>
      <ToggleGroup aria-label="Fixture disabled" disabled>
        <Toggle value="disabled">Fixture unavailable</Toggle>
      </ToggleGroup>
      <p>Joined edges below are caller CSS, not a library Item part.</p>
      <div className="consumer-toggle-group-scope">
        <ToggleGroup
          aria-label="Fixture vertical"
          orientation="vertical"
          className="consumer-toggle-group-joined"
        >
          <Toggle value="top" variant="outline" size="sm">
            Fixture top
          </Toggle>
          <Toggle value="middle" variant="outline" size="sm">
            Fixture middle
          </Toggle>
          <Toggle value="bottom" variant="outline" size="sm">
            Fixture bottom
          </Toggle>
        </ToggleGroup>
      </div>
      <DirectionProvider direction="rtl">
        <ToggleGroup dir="rtl" aria-label="Fixture RTL" className="consumer-toggle-group-joined">
          <Toggle value="start" variant="outline">
            Start
          </Toggle>
          <Toggle value="middle" variant="outline">
            Middle
          </Toggle>
          <Toggle value="end" variant="outline">
            End
          </Toggle>
        </ToggleGroup>
      </DirectionProvider>
      <ToggleGroup
        aria-label="Fixture inline group"
        style={{ gap: 20, padding: 7 }}
        render={(props) => <div {...props} />}
      >
        <Toggle value="custom">Custom</Toggle>
        <Toggle value="other">Other</Toggle>
      </ToggleGroup>
      <ToggleGroup hidden data-testid="fixture-hidden-group">
        <Toggle value="hidden">Hidden child</Toggle>
      </ToggleGroup>
    </section>
  )
}
