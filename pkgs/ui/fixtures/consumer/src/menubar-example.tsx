import { useState } from 'react'
import { Menubar } from '@cullenlabs/ui/menubar'
import { Menu } from '@cullenlabs/ui/menu'
import { Button } from '@cullenlabs/ui/button'
import { DirectionProvider } from '@cullenlabs/ui/direction-provider'

export function MenubarContractExample() {
  const [action, setAction] = useState('Waiting')
  const [toolbar, setToolbar] = useState(true)
  return (
    <section aria-label="Menubar contract" className="consumer-menubar-fixture">
      <h2>Editor menus</h2>
      <Menubar aria-label="Fixture editor" className="consumer-menubar">
        <Menu.Root>
          <Menu.Trigger className="consumer-menubar-trigger">File</Menu.Trigger>
          <Menu.Portal>
            <Menu.Positioner sideOffset={8} align="start">
              <Menu.Popup>
                <Menu.Item onClick={() => setAction('Created')}>Fixture new</Menu.Item>
                <Menu.Item onClick={() => setAction('Saved')}>Fixture save</Menu.Item>
              </Menu.Popup>
            </Menu.Positioner>
          </Menu.Portal>
        </Menu.Root>
        <Menu.Root>
          <Menu.Trigger className="consumer-menubar-trigger">View</Menu.Trigger>
          <Menu.Portal>
            <Menu.Positioner sideOffset={8} align="start">
              <Menu.Popup>
                <Menu.CheckboxItem checked={toolbar} onCheckedChange={setToolbar}>
                  Fixture toolbar
                  <Menu.CheckboxItemIndicator aria-hidden="true">✓</Menu.CheckboxItemIndicator>
                </Menu.CheckboxItem>
              </Menu.Popup>
            </Menu.Positioner>
          </Menu.Portal>
        </Menu.Root>
        <Menu.Root>
          <Menu.Trigger className="consumer-menubar-trigger" disabled>
            Unavailable
          </Menu.Trigger>
        </Menu.Root>
      </Menubar>
      <output aria-label="Fixture action">{action}</output>
      <output aria-label="Fixture toolbar value">{toolbar ? 'Shown' : 'Hidden'}</output>
      <Button
        onClick={() => {
          setAction('Waiting')
          setToolbar(true)
        }}
      >
        Restore fixture menus
      </Button>
      <DirectionProvider direction="rtl">
        <Menubar aria-label="Fixture RTL" dir="rtl" modal={false}>
          {['Start', 'End'].map((name) => (
            <Menu.Root key={name}>
              <Menu.Trigger className="consumer-menubar-trigger">{name}</Menu.Trigger>
              <Menu.Portal>
                <Menu.Positioner sideOffset={8}>
                  <Menu.Popup>
                    <Menu.Item onClick={() => setAction(name)}>Choose {name}</Menu.Item>
                  </Menu.Popup>
                </Menu.Positioner>
              </Menu.Portal>
            </Menu.Root>
          ))}
        </Menubar>
      </DirectionProvider>
      <Menubar aria-label="Fixture vertical" orientation="vertical" loopFocus={false} modal={false}>
        {['Top', 'Bottom'].map((name) => (
          <Menu.Root key={name}>
            <Menu.Trigger className="consumer-menubar-trigger">{name}</Menu.Trigger>
            <Menu.Portal>
              <Menu.Positioner side="right" sideOffset={8}>
                <Menu.Popup>
                  <Menu.Item onClick={() => setAction(name)}>Choose {name}</Menu.Item>
                </Menu.Popup>
              </Menu.Positioner>
            </Menu.Portal>
          </Menu.Root>
        ))}
      </Menubar>
      <Menubar aria-label="Fixture inline" style={{ height: 52, padding: 8, borderRadius: 4 }}>
        <span>Caller content</span>
      </Menubar>
      <Menubar aria-label="Fixture disabled" disabled>
        <Menu.Root>
          <Menu.Trigger className="consumer-menubar-trigger">Disabled action</Menu.Trigger>
        </Menu.Root>
      </Menubar>
      <Menubar hidden data-testid="fixture-hidden-menubar" />
    </section>
  )
}
