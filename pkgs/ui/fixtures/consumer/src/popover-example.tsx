import { useId, useState } from 'react'
import { Popover } from '@cullenlabs/ui/popover'
import { DirectionProvider } from '@cullenlabs/ui/direction-provider'

export function PopoverContractExample() {
  const [open, setOpen] = useState(false)
  const [saved, setSaved] = useState('Draft')
  const id = useId()
  return (
    <section aria-label="Popover contract" style={{ padding: 16, display: 'grid', gap: 16 }}>
      <h2>Popover contract</h2>
      <Popover.Root open={open} onOpenChange={setOpen}>
        <Popover.Trigger>Fixture edit project</Popover.Trigger>
        <Popover.Portal>
          <Popover.Positioner sideOffset={4}>
            <Popover.Popup>
              <Popover.Title>Fixture project settings</Popover.Title>
              <Popover.Description>Save an editable project name.</Popover.Description>
              <form
                onSubmit={(event) => {
                  event.preventDefault()
                  setSaved(String(new FormData(event.currentTarget).get('project')))
                  setOpen(false)
                }}
              >
                <label htmlFor={id}>Fixture project name</label>
                <input id={id} name="project" defaultValue={saved} style={{ maxWidth: '100%' }} />
                <button type="submit">Fixture save</button>
              </form>
              <Popover.Close>Fixture cancel</Popover.Close>
            </Popover.Popup>
          </Popover.Positioner>
        </Popover.Portal>
      </Popover.Root>
      <output aria-label="Fixture saved project">{saved}</output>
      <DirectionProvider direction="rtl">
        <div dir="rtl">
          <Popover.Root>
            <Popover.Trigger>Fixture custom RTL</Popover.Trigger>
            <Popover.Portal dir="rtl" className="consumer-popover-scope">
              <Popover.Positioner
                align="start"
                sideOffset={4}
                className="consumer-popover-positioner"
              >
                <Popover.Popup
                  className={(state) => (state.open ? 'consumer-popover-popup' : undefined)}
                  style={{ borderRadius: 3 }}
                  render={<section />}
                >
                  <Popover.Title className="consumer-popover-title">
                    Fixture custom settings
                  </Popover.Title>
                  <Popover.Description className="consumer-popover-description">
                    Caller-owned presentation.
                  </Popover.Description>
                  <Popover.Close>Fixture custom done</Popover.Close>
                </Popover.Popup>
              </Popover.Positioner>
            </Popover.Portal>
          </Popover.Root>
        </div>
      </DirectionProvider>
    </section>
  )
}
