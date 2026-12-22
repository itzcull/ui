import { useRef, useState } from 'react'
import { ScrollArea } from '@cullenlabs/ui/scroll-area'
import { DirectionProvider } from '@cullenlabs/ui/direction-provider'

export function ScrollAreaContractExample() {
  const [actions, setActions] = useState(0)
  const [expanded, setExpanded] = useState(false)
  const [largeViewport, setLargeViewport] = useState(false)
  const viewport = useRef<HTMLDivElement>(null)
  const documents = [
    {
      axis: 'vertical',
      direction: 'ltr',
      width: '100%',
      height: 720,
      vertical: true,
      horizontal: false,
      viewportRef: viewport,
      threshold: 8
    },
    {
      axis: 'horizontal',
      direction: 'ltr',
      width: 780,
      height: '100%',
      vertical: false,
      horizontal: true,
      viewportRef: undefined,
      threshold: 8
    },
    {
      axis: 'both',
      direction: 'ltr',
      width: 780,
      height: 720,
      vertical: true,
      horizontal: true,
      viewportRef: undefined,
      threshold: { xStart: 12, yEnd: 20 }
    },
    {
      axis: 'rtl',
      direction: 'rtl',
      width: 780,
      height: '100%',
      vertical: false,
      horizontal: true,
      viewportRef: undefined,
      threshold: 8
    }
  ] as const
  return (
    <section aria-label="ScrollArea contract" className="scroll-area-example">
      <h2>Explicit scroll areas</h2>
      <p>
        Callers bound the Root dimensions and choose content geometry. These examples use border-box
        sizing; the library does not add a reset or infer parent height.
      </p>
      {documents.map(
        ({ axis, direction, width, height, vertical, horizontal, viewportRef, threshold }) => (
          <DirectionProvider key={axis} direction={direction}>
            <div dir={direction}>
              <button type="button">Before {axis}</button>
              <ScrollArea.Root
                data-testid={`${axis}-root`}
                className="scroll-area-frame"
                overflowEdgeThreshold={threshold}
              >
                <ScrollArea.Viewport
                  data-testid={`${axis}-viewport`}
                  aria-label={`${axis} document`}
                  role="region"
                  ref={viewportRef}
                >
                  <ScrollArea.Content
                    data-testid={`${axis}-content`}
                    className="scroll-area-document"
                    style={{ width, height }}
                  >
                    <span>Start of {axis} document</span>
                    <button
                      type="button"
                      style={{ alignSelf: 'flex-end' }}
                      onClick={() => setActions((count) => count + 1)}
                    >
                      Finish {axis}
                    </button>
                  </ScrollArea.Content>
                </ScrollArea.Viewport>
                {vertical && (
                  <ScrollArea.Scrollbar data-testid={`${axis}-vertical-track`}>
                    <ScrollArea.Thumb data-testid={`${axis}-vertical-thumb`} />
                  </ScrollArea.Scrollbar>
                )}
                {horizontal && (
                  <ScrollArea.Scrollbar
                    data-testid={`${axis}-horizontal-track`}
                    orientation="horizontal"
                  >
                    <ScrollArea.Thumb data-testid={`${axis}-horizontal-thumb`} />
                  </ScrollArea.Scrollbar>
                )}
                <ScrollArea.Corner data-testid={`${axis}-corner`} />
              </ScrollArea.Root>
            </div>
          </DirectionProvider>
        )
      )}
      <output aria-label="ScrollArea actions">Actions: {actions}</output>
      <button type="button" onClick={() => viewport.current?.scrollTo({ top: 0 })}>
        Return vertical to start using ref
      </button>
      <h3>Caller content and viewport resizing</h3>
      <button type="button" onClick={() => setExpanded((value) => !value)}>
        Toggle content length
      </button>
      <button type="button" onClick={() => setLargeViewport((value) => !value)}>
        Toggle viewport size
      </button>
      <ScrollArea.Root
        data-testid="dynamic-root"
        className="scroll-area-frame"
        style={{ height: largeViewport ? 800 : 180 }}
      >
        <ScrollArea.Viewport data-testid="dynamic-viewport">
          <ScrollArea.Content data-testid="dynamic-content" style={{ height: expanded ? 720 : 80 }}>
            Changing document
          </ScrollArea.Content>
        </ScrollArea.Viewport>
        <ScrollArea.Scrollbar data-testid="dynamic-track">
          <ScrollArea.Thumb />
        </ScrollArea.Scrollbar>
        <ScrollArea.Scrollbar orientation="horizontal" keepMounted data-testid="retained-track">
          <ScrollArea.Thumb />
        </ScrollArea.Scrollbar>
        <ScrollArea.Corner data-testid="dynamic-corner" />
      </ScrollArea.Root>
      <h3>Consumer presentation</h3>
      <div className="scroll-area-consumer-scope">
        <ScrollArea.Root className="scroll-area-frame" data-testid="custom-root">
          <ScrollArea.Viewport
            className="scroll-area-consumer-viewport"
            data-testid="custom-viewport"
          >
            <ScrollArea.Content style={{ height: 540 }}>Inherited consumer font</ScrollArea.Content>
          </ScrollArea.Viewport>
          <ScrollArea.Scrollbar>
            <ScrollArea.Thumb className="scroll-area-consumer-thumb" data-testid="custom-thumb" />
          </ScrollArea.Scrollbar>
        </ScrollArea.Root>
        <ScrollArea.Root
          className="scroll-area-frame"
          style={{ height: 140 }}
          data-testid="inline-root"
        >
          <ScrollArea.Viewport style={{ borderRadius: 12 }} data-testid="inline-viewport">
            <ScrollArea.Content style={{ height: 540 }}>Scoped border token</ScrollArea.Content>
          </ScrollArea.Viewport>
          <ScrollArea.Scrollbar>
            <ScrollArea.Thumb data-testid="token-thumb" />
          </ScrollArea.Scrollbar>
        </ScrollArea.Root>
      </div>
    </section>
  )
}
