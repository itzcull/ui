import { createRef, useState } from 'react'
import { userEvent } from 'vitest/browser'
import { render } from 'vitest-browser-react'
import * as Public from '@cullenlabs/ui/scroll-area'
import { ScrollArea } from '@cullenlabs/ui/scroll-area'
import { DirectionProvider } from '@cullenlabs/ui/direction-provider'
import '@cullenlabs/ui/styles.css'

// Public compositions exercise the contract readers use: native input, geometry and presentation.
it('provides a visible vertical track for overflowing caller content without inserting parts', async () => {
  expect(Object.keys(Public)).toEqual(['ScrollArea'])
  expect(Object.keys(ScrollArea).sort()).toEqual([
    'Content',
    'Corner',
    'Root',
    'Scrollbar',
    'Thumb',
    'Viewport'
  ])
  const viewport = createRef<HTMLDivElement>()
  const track = createRef<HTMLDivElement>()
  const thumb = createRef<HTMLDivElement>()
  const screen = await render(
    <ScrollArea.Root data-testid="root" style={{ width: 240, height: 160 }}>
      <ScrollArea.Viewport ref={viewport}>
        <ScrollArea.Content style={{ height: 640 }}>Long document</ScrollArea.Content>
      </ScrollArea.Viewport>
      <ScrollArea.Scrollbar ref={track}>
        <ScrollArea.Thumb ref={thumb} />
      </ScrollArea.Scrollbar>
    </ScrollArea.Root>
  )
  await expect.poll(() => track.current?.getBoundingClientRect().width).toBeGreaterThanOrEqual(10)
  expect(viewport.current?.clientHeight).toBe(160)
  expect(track.current?.getBoundingClientRect().height).toBe(160)
  expect(thumb.current?.getBoundingClientRect().height).toBeGreaterThan(0)
  expect(track.current?.getAttribute('data-orientation')).toBe('vertical')
  expect(screen.getByTestId('root').element().children).toHaveLength(2)
  expect(screen.getByTestId('root').element().hasAttribute('data-slot')).toBe(false)
})

it.each(['ltr', 'rtl'] as const)(
  'reserves the native corner without overlapping either track in %s',
  async (direction) => {
    const screen = await render(
      <DirectionProvider direction={direction}>
        <ScrollArea.Root dir={direction} style={{ width: 240, height: 160 }}>
          <ScrollArea.Viewport>
            <ScrollArea.Content style={{ width: 720, height: 640 }}>
              Two-axis document
            </ScrollArea.Content>
          </ScrollArea.Viewport>
          <ScrollArea.Scrollbar data-testid="vertical" style={{ boxSizing: 'border-box' }}>
            <ScrollArea.Thumb />
          </ScrollArea.Scrollbar>
          <ScrollArea.Scrollbar
            orientation="horizontal"
            data-testid="horizontal"
            style={{ boxSizing: 'border-box' }}
          >
            <ScrollArea.Thumb />
          </ScrollArea.Scrollbar>
          <ScrollArea.Corner data-testid="corner" />
        </ScrollArea.Root>
      </DirectionProvider>
    )
    await expect.element(screen.getByTestId('corner')).toBeVisible()
    const corner = screen.getByTestId('corner').element().getBoundingClientRect()
    await expect
      .poll(() => screen.getByTestId('vertical').element().getBoundingClientRect().bottom)
      .toBe(corner.top)
    expect(screen.getByTestId('vertical').element().getBoundingClientRect().height).toBe(150)
    const horizontal = screen.getByTestId('horizontal').element().getBoundingClientRect()
    expect(horizontal.width).toBe(230)
    expect(direction === 'ltr' ? horizontal.right : horizontal.left).toBe(
      direction === 'ltr' ? corner.left : corner.right
    )
    expect([corner.width, corner.height]).toEqual([10, 10])
  }
)

it('preserves refs, custom rendering, state classes and style callbacks on all six parts', async () => {
  const root = createRef<HTMLDivElement>(),
    viewport = createRef<HTMLDivElement>()
  const content = createRef<HTMLDivElement>(),
    track = createRef<HTMLDivElement>()
  const thumb = createRef<HTMLDivElement>(),
    corner = createRef<HTMLDivElement>()
  let scrollEvents = 0
  const screen = await render(
    <>
      <button>Before document</button>
      <ScrollArea.Root
        ref={root}
        render={<section />}
        overflowEdgeThreshold={{ xStart: 60 }}
        className={(state) => (state.hasOverflowX ? 'root-overflow' : 'root-fitting')}
        style={(state) => ({ width: 240, height: 160, borderRadius: state.hasOverflowX ? 12 : 0 })}
      >
        <ScrollArea.Viewport
          ref={viewport}
          render={(props, state) => <div {...props} data-overflow={state.hasOverflowX} />}
          onScroll={() => scrollEvents++}
          className={(state) => (state.hasOverflowY ? 'viewport-overflow' : '')}
          style={(state) => ({ color: state.hasOverflowY ? 'rgb(20, 40, 60)' : 'black' })}
        >
          <ScrollArea.Content
            ref={content}
            render={<article />}
            className={(state) => (state.hasOverflowX ? 'content-overflow' : '')}
            style={(state) => ({ width: 720, height: 640, padding: state.hasOverflowX ? 20 : 0 })}
          >
            Long document
          </ScrollArea.Content>
        </ScrollArea.Viewport>
        <ScrollArea.Scrollbar
          ref={track}
          className={(state) => `track-${state.orientation}`}
          style={(state) => ({
            backgroundColor: state.orientation === 'vertical' ? 'rgb(80, 90, 100)' : 'black'
          })}
          render={<aside />}
        >
          <ScrollArea.Thumb
            ref={thumb}
            render={<span />}
            className={(state) => `thumb-${state.orientation}`}
            style={(state) => ({ borderRadius: state.orientation === 'vertical' ? 3 : 0 })}
          />
        </ScrollArea.Scrollbar>
        <ScrollArea.Scrollbar orientation="horizontal">
          <ScrollArea.Thumb />
        </ScrollArea.Scrollbar>
        <ScrollArea.Corner
          ref={corner}
          render={(props) => <footer {...props} />}
          className={() => 'caller-corner'}
          style={() => ({ backgroundColor: 'rgb(30, 60, 90)' })}
        />
      </ScrollArea.Root>
    </>
  )
  await expect.poll(() => root.current?.classList.contains('root-overflow')).toBe(true)
  expect(root.current?.tagName).toBe('SECTION')
  expect(getComputedStyle(root.current!).position).toBe('relative')
  expect(getComputedStyle(root.current!).borderRadius).toBe('12px')
  expect(viewport.current?.classList.contains('viewport-overflow')).toBe(true)
  expect(viewport.current?.getAttribute('data-overflow')).toBe('true')
  await expect.poll(() => getComputedStyle(viewport.current!).color).toBe('rgb(20, 40, 60)')
  expect(content.current?.tagName).toBe('ARTICLE')
  expect(content.current?.classList.contains('content-overflow')).toBe(true)
  expect(getComputedStyle(content.current!).padding).toBe('20px')
  expect(track.current?.tagName).toBe('ASIDE')
  expect(track.current?.classList.contains('track-vertical')).toBe(true)
  await expect.poll(() => getComputedStyle(track.current!).backgroundColor).toBe('rgb(80, 90, 100)')
  expect(thumb.current?.tagName).toBe('SPAN')
  expect(thumb.current?.classList.contains('thumb-vertical')).toBe(true)
  expect(getComputedStyle(thumb.current!).borderRadius).toBe('3px')
  expect(corner.current?.tagName).toBe('FOOTER')
  expect(corner.current?.className).toBe('caller-corner')
  expect(getComputedStyle(corner.current!).backgroundColor).toBe('rgb(30, 60, 90)')
  await screen.getByRole('button').click()
  await userEvent.tab()
  const firstScroll = new Promise<void>((resolve) =>
    viewport.current!.addEventListener('scrollend', () => resolve(), { once: true })
  )
  await userEvent.keyboard('{ArrowRight}')
  await firstScroll
  expect(viewport.current!.scrollLeft).toBeGreaterThan(0)
  expect(scrollEvents).toBeGreaterThan(0)
  expect(root.current!.hasAttribute('data-overflow-x-start')).toBe(false)
  const secondScroll = new Promise<void>((resolve) =>
    viewport.current!.addEventListener('scrollend', () => resolve(), { once: true })
  )
  await userEvent.keyboard('{ArrowRight}')
  await secondScroll
  await expect.poll(() => root.current!.hasAttribute('data-overflow-x-start')).toBe(true)
})

it('remeasures arriving content and resized viewports while retaining only caller-selected tracks', async () => {
  function Document() {
    const [long, setLong] = useState(false),
      [tall, setTall] = useState(false)
    return (
      <>
        <button onClick={() => setLong(!long)}>Change content</button>
        <button onClick={() => setTall(!tall)}>Resize viewport</button>
        <ScrollArea.Root style={{ width: 240, height: tall ? 800 : 160 }}>
          <ScrollArea.Viewport data-testid="viewport">
            <ScrollArea.Content style={{ height: long ? 640 : 80 }}>
              Arriving document
            </ScrollArea.Content>
          </ScrollArea.Viewport>
          <ScrollArea.Scrollbar data-testid="track">
            <ScrollArea.Thumb />
          </ScrollArea.Scrollbar>
          <ScrollArea.Scrollbar orientation="horizontal" keepMounted data-testid="retained">
            <ScrollArea.Thumb />
          </ScrollArea.Scrollbar>
          <ScrollArea.Corner data-testid="corner" />
        </ScrollArea.Root>
      </>
    )
  }
  const screen = await render(<Document />)
  const viewport = screen.getByTestId('viewport').element()
  await expect.poll(() => viewport.tabIndex).toBe(-1)
  expect(document.querySelector('[data-testid="track"]')).toBeNull()
  expect(screen.getByTestId('retained').element().isConnected).toBe(true)
  expect(document.querySelector('[data-testid="corner"]')).toBeNull()
  await screen.getByRole('button', { name: 'Change content' }).click()
  await expect.poll(() => viewport.tabIndex).toBe(0)
  await expect.element(screen.getByTestId('track')).toBeVisible()
  expect(viewport.scrollHeight).toBe(640)
  await screen.getByRole('button', { name: 'Resize viewport' }).click()
  await expect.poll(() => viewport.clientHeight).toBe(800)
  await expect.poll(() => viewport.tabIndex).toBe(-1)
  await expect.poll(() => document.querySelector('[data-testid="track"]')).toBeNull()
  expect(screen.getByTestId('retained').element().isConnected).toBe(true)
})
