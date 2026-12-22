import { useState } from 'react'
import { Drawer } from '@cullenlabs/ui/drawer'
import { Button } from '@cullenlabs/ui/button'

export function DrawerContractExample() {
  const [snap, setSnap] = useState<Drawer.Root.SnapPoint | null>(0.5)
  const [cancelSnap, setCancelSnap] = useState(false)
  return (
    <section aria-label="Drawer fixture">
      <Drawer.Provider>
        <Drawer.IndentBackground data-testid="drawer-indent-background" />
        <Drawer.Indent data-testid="drawer-indent">
          {(['down', 'up', 'left', 'right'] as const).map((direction) => (
            <Drawer.Root key={direction} swipeDirection={direction}>
              <Drawer.Trigger render={<Button variant="outline" />}>
                Open {direction} drawer
              </Drawer.Trigger>
              <Drawer.SwipeArea
                aria-label={`Swipe to open ${direction}`}
                style={{ width: 180, height: 50, border: '1px dashed' }}
              />
              <Drawer.Portal>
                <Drawer.Backdrop />
                <Drawer.Viewport>
                  <Drawer.Popup data-testid={`drawer-${direction}`}>
                    <div
                      aria-hidden="true"
                      style={{ height: 32, flexShrink: 0 }}
                      data-testid="drawer-grip"
                    >
                      ━━━━
                    </div>
                    <Drawer.Title>{direction} drawer</Drawer.Title>
                    <Drawer.Description>Explicit parts and a caller-owned grip.</Drawer.Description>
                    <Drawer.Content data-testid="drawer-scroll">
                      {Array.from({ length: 25 }, (_, index) => (
                        <p key={index}>Drawer note {index + 1}</p>
                      ))}
                      <button>Last drawer action</button>
                    </Drawer.Content>
                    <Drawer.Close render={<Button />}>Close direction drawer</Drawer.Close>
                  </Drawer.Popup>
                </Drawer.Viewport>
              </Drawer.Portal>
            </Drawer.Root>
          ))}
        </Drawer.Indent>
      </Drawer.Provider>
      <Drawer.Root
        snapPoints={[0.5, 1]}
        snapPoint={snap}
        onSnapPointChange={setSnap}
        snapToSequentialPoints
      >
        <Drawer.Trigger>Open snap drawer</Drawer.Trigger>
        <Drawer.Portal>
          <Drawer.Backdrop />
          <Drawer.Viewport>
            <Drawer.Popup style={{ height: '100dvh', maxHeight: '100dvh', bottom: 0 }}>
              <div aria-hidden="true" style={{ height: 32, flexShrink: 0 }} data-testid="snap-grip">
                ━━━━
              </div>
              <Drawer.Title>Snap drawer</Drawer.Title>
              <Drawer.Description>
                The caller supplies full-height CSS for viewport snap points.
              </Drawer.Description>
              <output aria-label="Snap point">{snap}</output>
              <button onClick={() => setSnap(snap === 1 ? 0.5 : 1)}>Change snap</button>
              <Drawer.Close>Close snap drawer</Drawer.Close>
            </Drawer.Popup>
          </Drawer.Viewport>
        </Drawer.Portal>
      </Drawer.Root>
      <label>
        <input
          type="checkbox"
          checked={cancelSnap}
          onChange={(event) => setCancelSnap(event.target.checked)}
        />
        Cancel snap changes
      </label>
      <Drawer.Root
        snapPoints={[0.5, 1]}
        defaultSnapPoint={0.5}
        snapToSequentialPoints
        onSnapPointChange={(_, details) => {
          if (cancelSnap) details.cancel()
        }}
      >
        <Drawer.Trigger>Open uncontrolled snaps</Drawer.Trigger>
        <Drawer.Portal>
          <Drawer.Backdrop />
          <Drawer.Viewport>
            <Drawer.Popup style={{ height: '100dvh', maxHeight: '100dvh', bottom: 0 }}>
              <div aria-hidden="true" style={{ height: 32 }} data-testid="snap-grip">
                ━━━━
              </div>
              <Drawer.Title>Uncontrolled snaps</Drawer.Title>
              <Drawer.Close>Close uncontrolled snaps</Drawer.Close>
            </Drawer.Popup>
          </Drawer.Viewport>
        </Drawer.Portal>
      </Drawer.Root>
      <Drawer.Root>
        <Drawer.Trigger>Open styled drawer</Drawer.Trigger>
        <Drawer.Portal style={{ '--muted-foreground': 'rgb(100, 20, 30)' } as React.CSSProperties}>
          <Drawer.Backdrop className="consumer-drawer-backdrop" />
          <Drawer.Viewport className="consumer-drawer-viewport">
            <Drawer.Popup
              className={(state) => (state.open ? 'consumer-drawer-popup' : undefined)}
              style={{ borderRadius: 9 }}
            >
              <Drawer.Title className="consumer-drawer-title">Styled drawer</Drawer.Title>
              <Drawer.Description>Scoped drawer token</Drawer.Description>
              <Drawer.Content className="consumer-drawer-content">
                Earlier CSS overrides
              </Drawer.Content>
              <Drawer.Close>Close styled drawer</Drawer.Close>
            </Drawer.Popup>
          </Drawer.Viewport>
        </Drawer.Portal>
      </Drawer.Root>
    </section>
  )
}
