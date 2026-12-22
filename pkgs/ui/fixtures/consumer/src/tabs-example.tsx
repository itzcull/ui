import { useState } from 'react'
import { Tabs } from '@cullenlabs/ui/tabs'
import { Button } from '@cullenlabs/ui/button'

export function TabsContractExample() {
  const [value, setValue] = useState<unknown>('draft')
  const [wide, setWide] = useState(false)
  return (
    <section aria-label="Tabs contract" className="consumer-tabs">
      <h2>Tabs contract</h2>
      <Button type="button">Before workspace</Button>
      <Tabs.Root defaultValue="notes" data-testid="workspace-root">
        <Tabs.List
          aria-label="Workspace"
          className="consumer-tabs-list"
          style={{ width: wide ? 280 : 240 }}
        >
          <Tabs.Tab value="notes">{wide ? 'Project notes' : 'Notes'}</Tabs.Tab>
          <Tabs.Tab value="locked" disabled>
            Locked
          </Tabs.Tab>
          <Tabs.Tab value="history">History</Tabs.Tab>
          <Tabs.Indicator
            renderBeforeHydration
            className="consumer-tabs-indicator"
            data-testid="workspace-indicator"
          />
        </Tabs.List>
        <Tabs.Panel value="notes">
          <label>
            Working note
            <input defaultValue="Initial note" />
          </label>
        </Tabs.Panel>
        <Tabs.Panel value="locked">Restricted content</Tabs.Panel>
        <Tabs.Panel value="history">Three revisions are available.</Tabs.Panel>
      </Tabs.Root>
      <Button type="button" onClick={() => setWide((current) => !current)}>
        Resize and relabel tabs
      </Button>
      <Tabs.Root value={value} onValueChange={setValue} data-testid="retained-root">
        <Tabs.List aria-label="Draft workspace" variant="line" activateOnFocus>
          <Tabs.Tab value="draft">Draft</Tabs.Tab>
          <Tabs.Tab value="preview">Preview</Tabs.Tab>
        </Tabs.List>
        <Tabs.Panel value="draft" keepMounted data-testid="retained-panel">
          <label>
            Retained draft
            <input defaultValue="Saved draft" />
          </label>
        </Tabs.Panel>
        <Tabs.Panel value="preview">Preview your retained draft before publishing.</Tabs.Panel>
      </Tabs.Root>
      <output aria-label="Selected workspace">
        {value === 'draft' ? 'Draft selected' : 'Preview selected'}
      </output>
      <div className="consumer-tabs-tokens">
        <Tabs.Root defaultValue="details" orientation="vertical">
          <Tabs.List aria-label="Details" variant="line" render={<div />} style={{ gap: 12 }}>
            <Tabs.Tab
              value="details"
              className={(state) => (state.active ? 'consumer-tabs-custom' : undefined)}
            >
              Details
            </Tabs.Tab>
            <Tabs.Tab value="activity" style={{ borderRadius: 3 }}>
              Activity
            </Tabs.Tab>
          </Tabs.List>
          <Tabs.Panel value="details">
            <Tabs.Root defaultValue="summary">
              <Tabs.List aria-label="Nested details">
                <Tabs.Tab value="summary">Summary</Tabs.Tab>
                <Tabs.Tab value="files">Files</Tabs.Tab>
              </Tabs.List>
              <Tabs.Panel value="summary">A nested horizontal default list.</Tabs.Panel>
              <Tabs.Panel value="files">Two project files.</Tabs.Panel>
            </Tabs.Root>
          </Tabs.Panel>
          <Tabs.Panel value="activity">Recent project activity.</Tabs.Panel>
        </Tabs.Root>
      </div>
      <Tabs.Root hidden data-testid="hidden-tabs">
        <Tabs.List aria-label="Hidden">
          <Tabs.Tab value={0}>Hidden tab</Tabs.Tab>
        </Tabs.List>
      </Tabs.Root>
    </section>
  )
}
