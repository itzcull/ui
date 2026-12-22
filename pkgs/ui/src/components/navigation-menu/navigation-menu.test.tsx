import '../../../fixtures/consumer/src/navigation-menu-consumer.css'
import { createRef, useState, type CSSProperties, type ReactElement } from 'react'
import { DirectionProvider } from '@base-ui/react/direction-provider'
import * as Public from '@cullenlabs/ui/navigation-menu'
import {
  NavigationMenuContractExample,
  navigationMenuDestinations
} from '../../../fixtures/consumer/src/navigation-menu-example'
import { NavigationMenu as RawNavigationMenu } from '@base-ui/react/navigation-menu'
import { NavigationMenu } from '@cullenlabs/ui/navigation-menu'
import '@cullenlabs/ui/styles.css'
import { render, renderHook } from 'vitest-browser-react'
import { userEvent } from 'vitest/browser'

function selectRender<Props, State>(
  mode: 'default' | 'element' | 'callback',
  element: ReactElement,
  callback: (props: Props, state: State) => ReactElement
) {
  if (mode === 'default') return undefined
  return mode === 'element' ? element : callback
}

// Consumers depend on actual navigation, native mounting and the CSS cascade, not wrapper internals.
it('applies the navigation trigger presentation without injecting content or a popup', async () => {
  const screen = await render(
    <NavigationMenu.Root aria-label="Bare navigation">
      <NavigationMenu.List>
        <NavigationMenu.Item>
          <NavigationMenu.Trigger>Products</NavigationMenu.Trigger>
        </NavigationMenu.Item>
      </NavigationMenu.List>
    </NavigationMenu.Root>
  )
  const trigger = screen.getByRole('button', { name: 'Products' }).element()
  expect(getComputedStyle(trigger).height).toBe('36px')
  expect(getComputedStyle(trigger).fontSize).toBe('14px')
  expect(trigger.children).toHaveLength(0)
  expect(screen.getByRole('navigation').element().querySelector('[data-slot]')).toBeNull()
  expect(document.querySelector('[data-base-ui-portal]')).toBeNull()
})

it.each([
  ['raw', RawNavigationMenu],
  ['public', NavigationMenu]
] as const)(
  '%s retains a closed popup until the caller releases manual mounting',
  async (_name, Parts) => {
    const actions = createRef<NavigationMenu.Root.Actions>()
    const completed: boolean[] = []
    const popup = createRef<HTMLElement>()
    const screen = await render(
      <Parts.Root
        defaultValue="products"
        actionsRef={actions}
        onOpenChangeComplete={(open) => completed.push(open)}
      >
        <Parts.List>
          <Parts.Item value="products">
            <Parts.Trigger>Products</Parts.Trigger>
            <Parts.Content>
              <Parts.Link href="#product">Product</Parts.Link>
            </Parts.Content>
          </Parts.Item>
        </Parts.List>
        <Parts.Portal>
          <Parts.Positioner>
            <Parts.Popup ref={popup}>
              <Parts.Viewport />
            </Parts.Popup>
          </Parts.Positioner>
        </Parts.Portal>
      </Parts.Root>
    )
    await expect.element(screen.getByRole('link', { name: 'Product', exact: true })).toBeVisible()
    expect(actions.current?.unmount).toBeTypeOf('function')
    screen.getByRole('button', { name: 'Products' }).element().focus()
    await userEvent.keyboard('{Escape}')
    await expect
      .element(screen.getByRole('button', { name: 'Products' }))
      .toHaveAttribute('aria-expanded', 'false')
    await expect.poll(() => popup.current?.hasAttribute('data-closed')).toBe(true)
    await Promise.all(
      popup.current!.getAnimations({ subtree: true }).map((animation) => animation.finished)
    )
    expect(popup.current?.isConnected).toBe(true)
    expect(completed).toEqual([])
    const { act } = await renderHook(() => null)
    await act(() => actions.current?.unmount())
    await expect.poll(() => popup.current).toBeNull()
    expect(completed).toEqual([false])
  }
)

it('automatically unmounts and reports closure without actionsRef', async () => {
  const completed: boolean[] = []
  const screen = await render(
    <NavigationMenu.Root
      defaultValue="products"
      onOpenChangeComplete={(open) => completed.push(open)}
    >
      <NavigationMenu.List>
        <NavigationMenu.Item value="products">
          <NavigationMenu.Trigger>Products</NavigationMenu.Trigger>
          <NavigationMenu.Content>
            <NavigationMenu.Link href="#product">Product</NavigationMenu.Link>
          </NavigationMenu.Content>
        </NavigationMenu.Item>
      </NavigationMenu.List>
      <NavigationMenu.Portal>
        <NavigationMenu.Positioner>
          <NavigationMenu.Popup>
            <NavigationMenu.Viewport />
          </NavigationMenu.Popup>
        </NavigationMenu.Positioner>
      </NavigationMenu.Portal>
    </NavigationMenu.Root>
  )
  await expect.element(screen.getByRole('link', { name: 'Product', exact: true })).toBeVisible()
  screen.getByRole('button', { name: 'Products' }).element().focus()
  await userEvent.keyboard('{Escape}')
  await expect
    .element(screen.getByRole('link', { name: 'Product', exact: true }))
    .not.toBeInTheDocument()
  await expect.poll(() => completed).toContain(false)
  expect(completed).not.toContain(true)
})

interface ExampleProps {
  root?: NavigationMenu.Root.Props
  trigger?: NavigationMenu.Trigger.Props
  keepMounted?: boolean
  vertical?: boolean
}
function Example({ root, trigger, keepMounted, vertical }: ExampleProps) {
  return (
    <>
      <NavigationMenu.Root aria-label="Main" {...root}>
        <NavigationMenu.List style={vertical ? { flexDirection: 'column' } : undefined}>
          <NavigationMenu.Item value="products">
            <NavigationMenu.Trigger {...trigger}>
              Products<NavigationMenu.Icon>⌄</NavigationMenu.Icon>
            </NavigationMenu.Trigger>
            <NavigationMenu.Content keepMounted={keepMounted}>
              <div style={{ width: 220 }}>
                <NavigationMenu.Link active href="#navigation-start">
                  Start
                </NavigationMenu.Link>
                <NavigationMenu.Link href="#navigation-end" closeOnClick>
                  End
                </NavigationMenu.Link>
                <input data-testid="draft" aria-label="Draft" defaultValue="original" />
              </div>
            </NavigationMenu.Content>
          </NavigationMenu.Item>
          <NavigationMenu.Item value="resources">
            <NavigationMenu.Trigger>Resources</NavigationMenu.Trigger>
            <NavigationMenu.Content>
              <div style={{ width: 300 }}>
                <NavigationMenu.Link href="#navigation-reference">Reference</NavigationMenu.Link>
              </div>
            </NavigationMenu.Content>
          </NavigationMenu.Item>
          <NavigationMenu.Item value="disabled">
            <NavigationMenu.Trigger disabled>Unavailable</NavigationMenu.Trigger>
          </NavigationMenu.Item>
        </NavigationMenu.List>
        <NavigationMenu.Portal keepMounted={keepMounted}>
          <NavigationMenu.Positioner sideOffset={8}>
            <NavigationMenu.Popup data-testid="popup">
              <NavigationMenu.Viewport data-testid="viewport" />
            </NavigationMenu.Popup>
          </NavigationMenu.Positioner>
        </NavigationMenu.Portal>
      </NavigationMenu.Root>
      <button type="button" style={{ display: 'block', marginBlockStart: 220 }}>
        Outside
      </button>
    </>
  )
}

async function settle(element: Element) {
  await expect.poll(() => element.hasAttribute('data-starting-style')).toBe(false)
  await expect
    .poll(
      () =>
        element
          .getAnimations({ subtree: true })
          .filter((animation) => animation.playState === 'running').length
    )
    .toBe(0)
}

it('exports exactly thirteen installed parts with unstyled aliases', () => {
  expect(Object.keys(Public)).toEqual(['NavigationMenu'])
  expect(Object.keys(NavigationMenu).sort()).toEqual([
    'Arrow',
    'Backdrop',
    'Content',
    'Icon',
    'Item',
    'Link',
    'List',
    'Popup',
    'Portal',
    'Positioner',
    'Root',
    'Trigger',
    'Viewport'
  ])
  expect(NavigationMenu.Portal).toBe(RawNavigationMenu.Portal)
  expect(NavigationMenu.Backdrop).toBe(RawNavigationMenu.Backdrop)
  expect(NavigationMenu.Arrow).toBe(RawNavigationMenu.Arrow)
})

it('opens by pointer, follows real links with independent close policies and repeats uncontrolled transitions', async () => {
  const screen = await render(<Example root={{ delay: 10000 }} />)
  for (let cycle = 0; cycle < 2; cycle++) {
    await screen.getByRole('button', { name: 'Products' }).click()
    await expect.element(screen.getByRole('link', { name: 'Start', exact: true })).toBeVisible()
    await settle(screen.getByTestId('popup').element())
    await expect
      .element(screen.getByRole('link', { name: 'Start', exact: true }))
      .toHaveAttribute('aria-current', 'page')
    await screen.getByRole('link', { name: 'Start', exact: true }).click()
    expect(location.hash).toBe('#navigation-start')
    await expect
      .element(screen.getByRole('button', { name: 'Products' }))
      .toHaveAttribute('aria-expanded', 'true')
    await screen.getByRole('link', { name: 'End', exact: true }).click()
    expect(location.hash).toBe('#navigation-end')
    await expect.element(screen.getByTestId('popup')).not.toBeInTheDocument()
    await expect.element(screen.getByRole('button', { name: 'Products' })).toHaveFocus()
  }
})

it('opens and switches on real hover, then closes on pointer leave', async () => {
  const reasons: string[] = []
  const screen = await render(
    <Example root={{ onValueChange: (_value, details) => reasons.push(details.reason) }} />
  )
  await userEvent.hover(screen.getByRole('button', { name: 'Products' }))
  await expect.element(screen.getByRole('link', { name: 'Start', exact: true })).toBeVisible()
  await settle(screen.getByTestId('popup').element())
  await userEvent.hover(screen.getByRole('button', { name: 'Resources' }))
  await expect.element(screen.getByRole('link', { name: 'Reference', exact: true })).toBeVisible()
  await settle(screen.getByTestId('popup').element())
  await userEvent.hover(screen.getByRole('button', { name: 'Outside' }))
  await expect.element(screen.getByTestId('popup')).not.toBeInTheDocument()
  expect(reasons).toContain('trigger-hover')
})

it.each(['ltr', 'rtl'] as const)(
  'supports %s keyboard navigation, Escape and outside press',
  async (direction) => {
    const screen = await render(
      <DirectionProvider direction={direction}>
        <div dir={direction}>
          <Example root={{ delay: 10000 }} />
        </div>
      </DirectionProvider>
    )
    const products = screen.getByRole('button', { name: 'Products' })
    products.element().focus()
    await userEvent.keyboard(direction === 'ltr' ? '{ArrowRight}' : '{ArrowLeft}')
    await expect.element(screen.getByRole('button', { name: 'Resources' })).toHaveFocus()
    await userEvent.keyboard(direction === 'ltr' ? '{ArrowLeft}' : '{ArrowRight}')
    await expect.element(products).toHaveFocus()
    await userEvent.keyboard('{ArrowDown}')
    await expect.element(screen.getByRole('link', { name: 'Start', exact: true })).toHaveFocus()
    expect(
      getComputedStyle(screen.getByRole('link', { name: 'Start', exact: true }).element())
        .outlineStyle
    ).toBe('solid')
    await userEvent.keyboard('{ArrowDown}')
    await expect.element(screen.getByRole('link', { name: 'End', exact: true })).toHaveFocus()
    await userEvent.keyboard('{Escape}')
    await expect.element(screen.getByTestId('popup')).not.toBeInTheDocument()
    await expect.element(products).toHaveFocus()
    await products.click()
    await expect.element(screen.getByTestId('popup')).toBeVisible()
    await settle(screen.getByTestId('popup').element())
    const outside = screen.getByRole('button', { name: 'Outside' }).element()
    const outsideRect = outside.getBoundingClientRect()
    expect(
      outside.contains(
        document.elementFromPoint(
          outsideRect.left + outsideRect.width / 2,
          outsideRect.top + outsideRect.height / 2
        )
      )
    ).toBe(true)
    await screen.getByRole('button', { name: 'Outside' }).click()
    await expect.element(screen.getByTestId('popup')).not.toBeInTheDocument()
    await expect.element(screen.getByRole('button', { name: 'Outside' })).toHaveFocus()
  }
)

it('supports vertical caller layout and focus-out without introducing orientation attributes', async () => {
  const reasons: string[] = []
  const screen = await render(
    <Example
      vertical
      root={{
        orientation: 'vertical',
        onValueChange: (_value, details) => reasons.push(details.reason)
      }}
    />
  )
  const products = screen.getByRole('button', { name: 'Products' })
  products.element().focus()
  await userEvent.keyboard('{ArrowDown}')
  await expect.element(screen.getByRole('button', { name: 'Resources' })).toHaveFocus()
  await userEvent.keyboard('{ArrowUp}{ArrowRight}')
  await expect.element(screen.getByRole('link', { name: 'Start', exact: true })).toHaveFocus()
  products.element().focus()
  await expect.element(products).toHaveFocus()
  screen.getByRole('button', { name: 'Outside' }).element().focus()
  await expect.element(screen.getByTestId('popup')).not.toBeInTheDocument()
  expect(reasons).toContain('focus-out')
  expect(
    screen.getByRole('navigation', { name: 'Main' }).element().hasAttribute('data-orientation')
  ).toBe(false)
})

it('retains drafts through kept mounting and discards ordinary unmounted drafts', async () => {
  const screen = await render(<Example keepMounted root={{ delay: 10000 }} />)
  await expect.element(screen.getByTestId('draft')).not.toBeVisible()
  await screen.getByRole('button', { name: 'Products' }).click()
  await screen.getByRole('textbox', { name: 'Draft' }).fill('kept draft')
  await userEvent.keyboard('{Escape}')
  await expect.element(screen.getByTestId('popup')).not.toBeVisible()
  await screen.getByRole('button', { name: 'Products' }).click()
  await expect.element(screen.getByRole('textbox', { name: 'Draft' })).toHaveValue('kept draft')
  // While mounted, mouse entry switches items before a click could toggle them closed.
  await userEvent.hover(screen.getByRole('button', { name: 'Resources' }))
  await expect.element(screen.getByRole('link', { name: 'Reference', exact: true })).toBeVisible()
  await settle(screen.getByTestId('popup').element())
  await userEvent.hover(screen.getByRole('button', { name: 'Products' }))
  await expect.element(screen.getByRole('textbox', { name: 'Draft' })).toBeVisible()
  await settle(screen.getByTestId('popup').element())
  await expect.element(screen.getByRole('textbox', { name: 'Draft' })).toHaveValue('kept draft')
  await screen.unmount()
  const ordinary = await render(<Example root={{ delay: 10000 }} />)
  await ordinary.getByRole('button', { name: 'Products' }).click()
  await ordinary.getByRole('textbox', { name: 'Draft' }).fill('discarded')
  await userEvent.keyboard('{Escape}')
  await expect.element(ordinary.getByTestId('popup')).not.toBeInTheDocument()
  await ordinary.getByRole('button', { name: 'Products' }).click()
  await expect.element(ordinary.getByRole('textbox', { name: 'Draft' })).toHaveValue('original')
})

it('lets uncontrolled value changes be vetoed independently of successful opening', async () => {
  let cancel = true
  const screen = await render(
    <Example
      root={{
        delay: 10000,
        onValueChange: (_value, details) => {
          if (cancel) details.cancel()
        }
      }}
    />
  )
  await screen.getByRole('button', { name: 'Products' }).click()
  await expect
    .element(screen.getByRole('button', { name: 'Products' }))
    .toHaveAttribute('aria-expanded', 'false')
  cancel = false
  await screen.getByRole('button', { name: 'Products' }).click()
  await expect.element(screen.getByRole('link', { name: 'Start', exact: true })).toBeVisible()
})

it('lets a native keyboard handler prevent opening independently of successful opening', async () => {
  let prevent = true
  const screen = await render(
    <Example
      trigger={{
        onKeyDown: (event) => {
          if (prevent) event.preventBaseUIHandler()
        }
      }}
    />
  )
  screen.getByRole('button', { name: 'Products' }).element().focus()
  await userEvent.keyboard('{ArrowDown}')
  await expect
    .element(screen.getByRole('button', { name: 'Products' }))
    .toHaveAttribute('aria-expanded', 'false')
  prevent = false
  await userEvent.keyboard('{ArrowDown}')
  await expect.element(screen.getByRole('link', { name: 'Start', exact: true })).toHaveFocus()
})

it('keeps disabled triggers nonactivating while native anchors remain ordinary links', async () => {
  const screen = await render(<Example />)
  const disabled = screen.getByRole('button', { name: 'Unavailable' })
  await expect.element(disabled).toHaveAttribute('aria-disabled', 'true')
  disabled.element().focus()
  await userEvent.keyboard('{Enter}{Space}')
  await expect.element(disabled).toHaveAttribute('aria-expanded', 'false')
  await expect.element(screen.getByTestId('popup')).not.toBeInTheDocument()
})

it('keeps caller-controlled updates live across repeated opening and dismissal', async () => {
  function Controlled() {
    const [value, setValue] = useState<string | null>('products')
    return (
      <>
        <output>{value ?? 'closed'}</output>
        <Example root={{ value, onValueChange: setValue, delay: 10000 }} />
      </>
    )
  }
  const screen = await render(<Controlled />)
  for (let cycle = 0; cycle < 2; cycle++) {
    await expect.element(screen.getByRole('link', { name: 'Start', exact: true })).toBeVisible()
    await settle(screen.getByTestId('popup').element())
    await userEvent.hover(screen.getByRole('button', { name: 'Resources' }))
    await expect.element(screen.getByRole('status')).toHaveTextContent('resources')
    await expect.element(screen.getByRole('link', { name: 'Reference', exact: true })).toBeVisible()
    await settle(screen.getByTestId('popup').element())
    await screen.getByRole('button', { name: 'Resources' }).click()
    await expect.element(screen.getByTestId('popup')).not.toBeInTheDocument()
    await expect.element(screen.getByRole('status')).toHaveTextContent('closed')
    await screen.getByRole('button', { name: 'Products' }).click()
  }
})

it.each(['default', 'element', 'callback'] as const)(
  'preserves all thirteen refs, states, native events and %s rendering without owned decoration',
  async (mode) => {
    const events: string[] = []
    const states: Record<string, object> = {}
    const root = createRef<HTMLElement>()
    const rootStyle = (state: NavigationMenu.Root.State): CSSProperties => {
      states['Root'] = state
      return { color: 'rgb(11, 22, 33)' }
    }
    const rootRender: NavigationMenu.Root.Props['render'] = selectRender(
      mode,
      <nav data-render="element" />,
      (props, state) => {
        states['Root'] = state
        expect(props.style).toMatchObject({ color: 'rgb(11, 22, 33)' })
        return <nav {...props} data-render="callback" />
      }
    )
    const list = createRef<HTMLUListElement>()
    const listStyle = (state: NavigationMenu.List.State): CSSProperties => {
      states['List'] = state
      return { color: 'rgb(11, 22, 33)' }
    }
    const listRender: NavigationMenu.List.Props['render'] = selectRender(
      mode,
      <ul data-render="element" />,
      (props, state) => {
        states['List'] = state
        expect(props.style).toMatchObject({ color: 'rgb(11, 22, 33)' })
        return <ul {...props} data-render="callback" />
      }
    )
    const item = createRef<HTMLLIElement>()
    const itemStyle = (state: NavigationMenu.Item.State): CSSProperties => {
      states['Item'] = state
      return { color: 'rgb(11, 22, 33)' }
    }
    const itemRender: NavigationMenu.Item.Props['render'] = selectRender(
      mode,
      <li data-render="element" />,
      (props, state) => {
        states['Item'] = state
        expect(props.style).toMatchObject({ color: 'rgb(11, 22, 33)' })
        return <li {...props} data-render="callback" />
      }
    )
    const content = createRef<HTMLDivElement>()
    const contentStyle = (state: NavigationMenu.Content.State): CSSProperties => {
      states['Content'] = state
      return { color: 'rgb(11, 22, 33)' }
    }
    const contentRender: NavigationMenu.Content.Props['render'] = selectRender(
      mode,
      <div data-render="element" />,
      (props, state) => {
        states['Content'] = state
        expect(props.style).toMatchObject({ color: 'rgb(11, 22, 33)' })
        return <div {...props} data-render="callback" />
      }
    )
    const trigger = createRef<HTMLButtonElement>()
    const triggerStyle = (state: NavigationMenu.Trigger.State): CSSProperties => {
      states['Trigger'] = state
      return { color: 'rgb(11, 22, 33)' }
    }
    const triggerRender: NavigationMenu.Trigger.Props['render'] = selectRender(
      mode,
      <button data-render="element" />,
      (props, state) => {
        states['Trigger'] = state
        expect(props.style).toMatchObject({ color: 'rgb(11, 22, 33)' })
        return <button {...props} data-render="callback" />
      }
    )
    const portal = createRef<HTMLDivElement>()
    const portalStyle = (state: NavigationMenu.Portal.State): CSSProperties => {
      states['Portal'] = state
      return { color: 'rgb(11, 22, 33)' }
    }
    const portalRender: NavigationMenu.Portal.Props['render'] = selectRender(
      mode,
      <div data-render="element" />,
      (props, state) => {
        states['Portal'] = state
        expect(props.style).toMatchObject({ color: 'rgb(11, 22, 33)' })
        return <div {...props} data-render="callback" />
      }
    )
    const positioner = createRef<HTMLDivElement>()
    const positionerStyle = (state: NavigationMenu.Positioner.State): CSSProperties => {
      states['Positioner'] = state
      return { color: 'rgb(11, 22, 33)' }
    }
    const positionerRender: NavigationMenu.Positioner.Props['render'] = selectRender(
      mode,
      <div data-render="element" />,
      (props, state) => {
        states['Positioner'] = state
        expect(props.style).toMatchObject({ color: 'rgb(11, 22, 33)' })
        return <div {...props} data-render="callback" />
      }
    )
    const viewport = createRef<HTMLDivElement>()
    const viewportStyle = (state: NavigationMenu.Viewport.State): CSSProperties => {
      states['Viewport'] = state
      return { color: 'rgb(11, 22, 33)' }
    }
    const viewportRender: NavigationMenu.Viewport.Props['render'] = selectRender(
      mode,
      <div data-render="element" />,
      (props, state) => {
        states['Viewport'] = state
        expect(props.style).toMatchObject({ color: 'rgb(11, 22, 33)' })
        return <div {...props} data-render="callback" />
      }
    )
    const backdrop = createRef<HTMLDivElement>()
    const backdropStyle = (state: NavigationMenu.Backdrop.State): CSSProperties => {
      states['Backdrop'] = state
      return { color: 'rgb(11, 22, 33)' }
    }
    const backdropRender: NavigationMenu.Backdrop.Props['render'] = selectRender(
      mode,
      <div data-render="element" />,
      (props, state) => {
        states['Backdrop'] = state
        expect(props.style).toMatchObject({ color: 'rgb(11, 22, 33)' })
        return <div {...props} data-render="callback" />
      }
    )
    const popup = createRef<HTMLElement>()
    const popupStyle = (state: NavigationMenu.Popup.State): CSSProperties => {
      states['Popup'] = state
      return { color: 'rgb(11, 22, 33)' }
    }
    const popupRender: NavigationMenu.Popup.Props['render'] = selectRender(
      mode,
      <nav data-render="element" />,
      (props, state) => {
        states['Popup'] = state
        expect(props.style).toMatchObject({ color: 'rgb(11, 22, 33)' })
        return <nav {...props} data-render="callback" />
      }
    )
    const arrow = createRef<HTMLDivElement>()
    const arrowStyle = (state: NavigationMenu.Arrow.State): CSSProperties => {
      states['Arrow'] = state
      return { color: 'rgb(11, 22, 33)' }
    }
    const arrowRender: NavigationMenu.Arrow.Props['render'] = selectRender(
      mode,
      <div data-render="element" />,
      (props, state) => {
        states['Arrow'] = state
        expect(props.style).toMatchObject({ color: 'rgb(11, 22, 33)' })
        return <div {...props} data-render="callback" />
      }
    )
    const link = createRef<HTMLAnchorElement>()
    const linkStyle = (state: NavigationMenu.Link.State): CSSProperties => {
      states['Link'] = state
      return { color: 'rgb(11, 22, 33)' }
    }
    const linkRender: NavigationMenu.Link.Props['render'] = selectRender(
      mode,
      <a data-render="element" />,
      (props, state) => {
        states['Link'] = state
        expect(props.style).toMatchObject({ color: 'rgb(11, 22, 33)' })
        return <a {...props} data-render="callback" />
      }
    )
    const icon = createRef<HTMLSpanElement>()
    const iconStyle = (state: NavigationMenu.Icon.State): CSSProperties => {
      states['Icon'] = state
      return { color: 'rgb(11, 22, 33)' }
    }
    const iconRender: NavigationMenu.Icon.Props['render'] = selectRender(
      mode,
      <span data-render="element" />,
      (props, state) => {
        states['Icon'] = state
        expect(props.style).toMatchObject({ color: 'rgb(11, 22, 33)' })
        return <span {...props} data-render="callback" />
      }
    )
    const screen = await render(
      <NavigationMenu.Root
        ref={root}
        title="Root"
        render={rootRender}
        className={(state) => {
          states['Root'] = state
          return 'caller-root'
        }}
        style={rootStyle}
        onClick={(event) => {
          event.preventDefault()
          event.stopPropagation()
          events.push('Root')
        }}
        defaultValue="products"
      >
        <NavigationMenu.List
          ref={list}
          title="List"
          render={listRender}
          className={(state) => {
            states['List'] = state
            return 'caller-list'
          }}
          style={listStyle}
          onClick={(event) => {
            event.preventDefault()
            event.stopPropagation()
            events.push('List')
          }}
        >
          <NavigationMenu.Item
            ref={item}
            title="Item"
            render={itemRender}
            className={(state) => {
              states['Item'] = state
              return 'caller-item'
            }}
            style={itemStyle}
            onClick={(event) => {
              event.preventDefault()
              event.stopPropagation()
              events.push('Item')
            }}
            value="products"
          >
            <NavigationMenu.Trigger
              ref={trigger}
              title="Trigger"
              render={triggerRender}
              className={(state) => {
                states['Trigger'] = state
                return 'caller-trigger'
              }}
              style={triggerStyle}
              onClick={(event) => {
                event.preventDefault()
                event.stopPropagation()
                event.preventBaseUIHandler()
                events.push('Trigger')
              }}
            >
              Products
              <NavigationMenu.Icon
                ref={icon}
                title="Icon"
                render={iconRender}
                className={(state) => {
                  states['Icon'] = state
                  return 'caller-icon'
                }}
                style={iconStyle}
                onClick={(event) => {
                  event.preventDefault()
                  event.stopPropagation()
                  events.push('Icon')
                }}
              >
                Caller icon
              </NavigationMenu.Icon>
            </NavigationMenu.Trigger>
            <NavigationMenu.Content
              ref={content}
              title="Content"
              render={contentRender}
              className={(state) => {
                states['Content'] = state
                return 'caller-content'
              }}
              style={contentStyle}
              onClick={(event) => {
                event.preventDefault()
                event.stopPropagation()
                events.push('Content')
              }}
            >
              <NavigationMenu.Link
                ref={link}
                title="Link"
                render={linkRender}
                className={(state) => {
                  states['Link'] = state
                  return 'caller-link'
                }}
                style={linkStyle}
                onClick={(event) => {
                  event.preventDefault()
                  event.stopPropagation()
                  events.push('Link')
                }}
                active
                href="#rendered"
              >
                Rendered link
              </NavigationMenu.Link>
            </NavigationMenu.Content>
          </NavigationMenu.Item>
        </NavigationMenu.List>
        <NavigationMenu.Portal
          ref={portal}
          title="Portal"
          render={portalRender}
          className={(state) => {
            states['Portal'] = state
            return 'caller-portal'
          }}
          style={portalStyle}
          onClick={(event) => {
            event.preventDefault()
            event.stopPropagation()
            events.push('Portal')
          }}
        >
          <NavigationMenu.Backdrop
            ref={backdrop}
            title="Backdrop"
            render={backdropRender}
            className={(state) => {
              states['Backdrop'] = state
              return 'caller-backdrop'
            }}
            style={backdropStyle}
            onClick={(event) => {
              event.preventDefault()
              event.stopPropagation()
              events.push('Backdrop')
            }}
          />
          <NavigationMenu.Positioner
            ref={positioner}
            title="Positioner"
            render={positionerRender}
            className={(state) => {
              states['Positioner'] = state
              return 'caller-positioner'
            }}
            style={positionerStyle}
            onClick={(event) => {
              event.preventDefault()
              event.stopPropagation()
              events.push('Positioner')
            }}
          >
            <NavigationMenu.Popup
              ref={popup}
              title="Popup"
              render={popupRender}
              className={(state) => {
                states['Popup'] = state
                return 'caller-popup'
              }}
              style={popupStyle}
              onClick={(event) => {
                event.preventDefault()
                event.stopPropagation()
                events.push('Popup')
              }}
            >
              <NavigationMenu.Arrow
                ref={arrow}
                title="Arrow"
                render={arrowRender}
                className={(state) => {
                  states['Arrow'] = state
                  return 'caller-arrow'
                }}
                style={arrowStyle}
                onClick={(event) => {
                  event.preventDefault()
                  event.stopPropagation()
                  events.push('Arrow')
                }}
              >
                Caller arrow
              </NavigationMenu.Arrow>
              <NavigationMenu.Viewport
                ref={viewport}
                title="Viewport"
                render={viewportRender}
                className={(state) => {
                  states['Viewport'] = state
                  return 'caller-viewport'
                }}
                style={viewportStyle}
                onClick={(event) => {
                  event.preventDefault()
                  event.stopPropagation()
                  events.push('Viewport')
                }}
              />
            </NavigationMenu.Popup>
          </NavigationMenu.Positioner>
        </NavigationMenu.Portal>
      </NavigationMenu.Root>
    )
    await expect.element(screen.getByRole('link', { name: 'Rendered link' })).toBeVisible()
    await settle(popup.current!)
    for (const [ref, name, tag] of [
      [root, 'Root', 'NAV'],
      [list, 'List', 'UL'],
      [item, 'Item', 'LI'],
      [content, 'Content', 'DIV'],
      [trigger, 'Trigger', 'BUTTON'],
      [portal, 'Portal', 'DIV'],
      [positioner, 'Positioner', 'DIV'],
      [viewport, 'Viewport', 'DIV'],
      [backdrop, 'Backdrop', 'DIV'],
      [popup, 'Popup', 'NAV'],
      [arrow, 'Arrow', 'DIV'],
      [link, 'Link', 'A'],
      [icon, 'Icon', 'SPAN']
    ] as const) {
      expect(ref.current?.tagName, name).toBe(tag)
      expect(ref.current?.title, name).toBe(name)
      expect(ref.current?.classList.contains(`caller-${name.toLowerCase()}`), name).toBe(true)
      expect(getComputedStyle(ref.current!).color, name).toBe('rgb(11, 22, 33)')
      if (mode !== 'default') expect(ref.current?.getAttribute('data-render')).toBe(mode)
      ref.current!.click()
      expect(events.at(-1), name).toBe(name)
    }
    expect(states.Root).toEqual({ open: true, nested: false })
    expect(states.List).toEqual({ open: true })
    expect(states.Trigger).toEqual({ open: true })
    expect(states.Icon).toEqual({ open: true })
    expect(states.Link).toEqual({ active: true })
    expect(states.Content).toMatchObject({ open: true, activationDirection: null })
    expect(states.Arrow).toMatchObject({
      open: true,
      side: 'bottom',
      align: 'center',
      uncentered: false
    })
    for (const part of ['Item', 'Portal', 'Viewport']) expect(states[part]).toEqual({})
    expect(icon.current?.textContent).toBe('Caller icon')
    expect(arrow.current?.textContent).toBe('Caller arrow')
    expect(icon.current?.querySelector('svg')).toBeNull()
    expect(root.current?.querySelector('[data-slot]')).toBeNull()
  }
)

for (const [name, Parts] of [
  ['raw', RawNavigationMenu],
  ['public', NavigationMenu]
] as const) {
  for (const mode of ['default', 'element', 'callback'] as const) {
    it(`${name} resolves composite style callbacks with live state using ${mode} rendering`, async (context) => {
      const listStyle = (state: NavigationMenu.List.State) => ({
        color: state.open ? 'rgb(1, 2, 3)' : 'rgb(4, 5, 6)'
      })
      const triggerStyle = (state: NavigationMenu.Trigger.State) => ({
        color: state.open ? 'rgb(1, 2, 3)' : 'rgb(4, 5, 6)'
      })
      const contentStyle = (state: NavigationMenu.Content.State) => ({
        color: state.open ? 'rgb(1, 2, 3)' : 'rgb(4, 5, 6)'
      })
      const linkStyle = (state: NavigationMenu.Link.State) => ({
        color: state.active ? 'rgb(1, 2, 3)' : 'rgb(4, 5, 6)'
      })
      function Custom({ open }: { open: boolean }) {
        return (
          <>
            <Parts.Root value={open ? 'products' : null}>
              <Parts.List
                data-testid="list"
                style={listStyle}
                render={selectRender(mode, <section />, (props, state) => {
                  expect(props.style).toMatchObject(listStyle(state))
                  return <ul {...props} />
                })}
              >
                <Parts.Item value="products">
                  <Parts.Trigger
                    data-testid="trigger"
                    style={triggerStyle}
                    render={selectRender(mode, <section />, (props, state) => {
                      expect(props.style).toMatchObject(triggerStyle(state))
                      return <button {...props} />
                    })}
                  >
                    Products
                  </Parts.Trigger>
                  <Parts.Content
                    keepMounted
                    data-testid="content"
                    style={contentStyle}
                    render={selectRender(mode, <section />, (props, state) => {
                      expect(props.style).toMatchObject(contentStyle(state))
                      return <div {...props} />
                    })}
                  >
                    <Parts.Link
                      active={open}
                      href="#styled"
                      data-testid="link"
                      style={linkStyle}
                      render={selectRender(mode, <section />, (props, state) => {
                        expect(props.style).toMatchObject(linkStyle(state))
                        return <a {...props} />
                      })}
                    >
                      Styled
                    </Parts.Link>
                  </Parts.Content>
                </Parts.Item>
              </Parts.List>
              <Parts.Portal keepMounted>
                <Parts.Positioner>
                  <Parts.Popup>
                    <Parts.Viewport />
                  </Parts.Popup>
                </Parts.Positioner>
              </Parts.Portal>
            </Parts.Root>
          </>
        )
      }
      const observations: {
        color: string
        parts: { name: string; tag: string; color: string }[]
      }[] = []
      const screen = await render(<Custom open />)
      for (const color of ['rgb(1, 2, 3)', 'rgb(4, 5, 6)', 'rgb(1, 2, 3)']) {
        for (const part of ['list', 'trigger', 'content', 'link'])
          await expect
            .poll(() => getComputedStyle(screen.getByTestId(part).element()).color)
            .toBe(color)
        observations.push({
          color,
          parts: ['list', 'trigger', 'content', 'link'].map((name) => {
            const element = screen.getByTestId(name).element()
            return { name, tag: element.tagName, color: getComputedStyle(element).color }
          })
        })
        await screen.rerender(<Custom open={color === 'rgb(4, 5, 6)'} />)
      }
      Object.assign(context.task.meta, { navigationMenuParity: { name, mode, observations } })
    })
  }
}

it.each(['light', 'dark'])(
  'allows earlier Vanilla Extract styles and scoped typography in %s',
  async (theme) => {
    document.documentElement.classList.toggle('dark', theme === 'dark')
    try {
      const screen = await render(<NavigationMenuContractExample />)
      const trigger = screen.getByRole('button', { name: 'Fixture guides' })
      expect(getComputedStyle(trigger.element()).height).toBe('40px')
      expect(getComputedStyle(trigger.element()).fontFamily).toBe('monospace')
      expect(getComputedStyle(screen.getByRole('list').element()).gap).toBe('8px')
      await trigger.click()
      await expect.element(screen.getByRole('link', { name: 'Fixture start' })).toBeVisible()
      await settle(screen.getByTestId('fixture-navigation-popup').element())
      expect(
        getComputedStyle(screen.getByTestId('fixture-navigation-positioner').element()).zIndex
      ).toBe('70')
      expect(
        getComputedStyle(screen.getByTestId('fixture-navigation-popup').element()).borderRadius
      ).toBe('6px')
      expect(
        getComputedStyle(screen.getByTestId('fixture-navigation-viewport').element())
          .overscrollBehavior
      ).toBe('none')
      const link = screen.getByRole('link', { name: 'Fixture start' }).element()
      expect(getComputedStyle(link).color).toBe(
        theme === 'dark' ? 'rgb(170, 210, 240)' : 'rgb(20, 60, 90)'
      )
      expect(getComputedStyle(link).borderRadius).toBe('3px')
      expect(getComputedStyle(link.parentElement!.parentElement!).padding).toBe('16px')
      await screen.getByRole('link', { name: 'Fixture end' }).click()
      await expect.element(screen.getByTestId('fixture-navigation-popup')).not.toBeInTheDocument()
    } finally {
      document.documentElement.classList.remove('dark')
    }
  }
)

it.each(['light', 'dark'])(
  'keeps variable-sized content and its last links reachable inside available bounds in %s',
  async (theme) => {
    document.documentElement.classList.toggle('dark', theme === 'dark')
    try {
      const screen = await render(<NavigationMenuContractExample />)
      await screen.getByRole('button', { name: 'Fixture guides' }).click()
      const popup = screen.getByTestId('fixture-navigation-popup')
      await expect.element(popup).toBeVisible()
      await settle(popup.element())
      const shortHeight = popup.element().getBoundingClientRect().height
      await userEvent.hover(screen.getByRole('button', { name: 'Fixture reference' }))
      const first = screen.getByRole('link', { name: 'Root', exact: true })
      await expect.element(first).toBeVisible()
      await settle(popup.element())
      expect(popup.element().getBoundingClientRect().height).toBeGreaterThan(shortHeight)
      const viewport = screen.getByTestId('fixture-navigation-viewport').element()
      await first.wheel({ delta: { y: 5000 } })
      await expect
        .poll(
          () =>
            viewport.scrollTop > 0 &&
            Math.abs(viewport.scrollHeight - viewport.clientHeight - viewport.scrollTop) <= 1
        )
        .toBe(true)
      const last = screen.getByRole('link', { name: 'Icon', exact: true })
      const p = popup.element().getBoundingClientRect(),
        l = last.element().getBoundingClientRect()
      expect(p.left).toBeGreaterThanOrEqual(0)
      expect(p.right).toBeLessThanOrEqual(innerWidth)
      expect(p.bottom).toBeLessThanOrEqual(innerHeight)
      expect(l.top).toBeGreaterThanOrEqual(p.top)
      expect(l.bottom).toBeLessThanOrEqual(p.bottom + 1)
      expect(
        last
          .element()
          .contains(document.elementFromPoint(l.left + l.width / 2, l.top + l.height / 2))
      ).toBe(true)
      expect(popup.element().scrollTop).toBe(0)
      await last.click()
      expect(location.hash).toBe('#fixture-reference-icon')
      await expect
        .poll(() => {
          const target = document.getElementById('fixture-reference-icon')!
          const rect = target.getBoundingClientRect()
          return target.textContent === 'Icon' && rect.top >= 0 && rect.bottom <= innerHeight
        })
        .toBe(true)
      await expect.element(popup).not.toBeInTheDocument()
      await expect.element(screen.getByRole('button', { name: 'Fixture reference' })).toHaveFocus()
      await userEvent.keyboard('{ArrowDown}')
      await expect.element(first).toHaveFocus()
      await settle(popup.element())
      for (const [name] of navigationMenuDestinations.slice(1)) {
        await userEvent.keyboard('{ArrowDown}')
        await expect.element(screen.getByRole('link', { name, exact: true })).toHaveFocus()
      }
      const keyboardViewport = screen.getByTestId('fixture-navigation-viewport').element()
      await expect.poll(() => keyboardViewport.scrollTop > 0).toBe(true)
      const keyboardPopup = popup.element().getBoundingClientRect()
      const keyboardLast = last.element().getBoundingClientRect()
      expect(keyboardLast.top).toBeGreaterThanOrEqual(keyboardPopup.top)
      expect(keyboardLast.bottom).toBeLessThanOrEqual(keyboardPopup.bottom + 1)
      expect(popup.element().scrollTop).toBe(0)
      expect(
        last
          .element()
          .contains(
            document.elementFromPoint(
              keyboardLast.left + keyboardLast.width / 2,
              keyboardLast.top + keyboardLast.height / 2
            )
          )
      ).toBe(true)
      await userEvent.keyboard('{Enter}')
      expect(location.hash).toBe('#fixture-reference-icon')
      await expect
        .poll(() => {
          const target = document.getElementById('fixture-reference-icon')!
          const rect = target.getBoundingClientRect()
          return target.textContent === 'Icon' && rect.top >= 0 && rect.bottom <= innerHeight
        })
        .toBe(true)
      await expect.element(popup).not.toBeInTheDocument()
      await screen.getByRole('button', { name: 'Fixture guides' }).click()
      await expect.element(screen.getByRole('link', { name: 'Fixture start' })).toBeVisible()
      await settle(popup.element())
      expect(popup.element().getBoundingClientRect().height).toBeCloseTo(shortHeight, 0)
      screen.getByRole('link', { name: 'Fixture start' }).element().focus()
      await userEvent.keyboard('{ArrowDown}')
      await expect.element(screen.getByRole('link', { name: 'Fixture end' })).toHaveFocus()
      await userEvent.keyboard('{Enter}')
      expect(location.hash).toBe('#fixture-end')
      await expect.element(popup).not.toBeInTheDocument()
    } finally {
      document.documentElement.classList.remove('dark')
    }
  }
)

it('supports an explicit nested inline viewport and closes the parent through a nested link', async () => {
  const nested = createRef<HTMLElement>()
  const screen = await render(
    <NavigationMenu.Root defaultValue="docs">
      <NavigationMenu.List>
        <NavigationMenu.Item value="docs">
          <NavigationMenu.Trigger>Documentation</NavigationMenu.Trigger>
          <NavigationMenu.Content>
            <NavigationMenu.Root
              ref={nested}
              defaultValue="api"
              orientation="vertical"
              style={{ flexDirection: 'column' }}
            >
              <NavigationMenu.List style={{ flexDirection: 'column' }}>
                <NavigationMenu.Item value="api">
                  <NavigationMenu.Trigger>API</NavigationMenu.Trigger>
                  <NavigationMenu.Content>
                    <NavigationMenu.Link href="#nested-api" closeOnClick>
                      API reference
                    </NavigationMenu.Link>
                  </NavigationMenu.Content>
                </NavigationMenu.Item>
              </NavigationMenu.List>
              <NavigationMenu.Viewport />
            </NavigationMenu.Root>
          </NavigationMenu.Content>
        </NavigationMenu.Item>
      </NavigationMenu.List>
      <NavigationMenu.Portal>
        <NavigationMenu.Positioner>
          <NavigationMenu.Popup data-testid="nested-popup">
            <NavigationMenu.Viewport />
          </NavigationMenu.Popup>
        </NavigationMenu.Positioner>
      </NavigationMenu.Portal>
    </NavigationMenu.Root>
  )
  await expect.element(screen.getByRole('link', { name: 'API reference' })).toBeVisible()
  await settle(screen.getByTestId('nested-popup').element())
  expect(nested.current?.tagName).toBe('DIV')
  expect(nested.current?.hasAttribute('data-nested')).toBe(true)
  await screen.getByRole('link', { name: 'API reference' }).click()
  expect(location.hash).toBe('#nested-api')
  await expect.element(screen.getByTestId('nested-popup')).not.toBeInTheDocument()
})

it.each(['light', 'dark'])(
  'inherits scoped popup tokens and respects caller hidden in %s',
  async (theme) => {
    document.documentElement.classList.toggle('dark', theme === 'dark')
    const scope: CSSProperties & { '--popover': string; '--popover-foreground': string } = {
      '--popover': 'rgb(220, 230, 240)',
      '--popover-foreground': 'rgb(20, 30, 40)',
      fontFamily: 'monospace'
    }
    const screen = await render(
      <NavigationMenu.Root defaultValue="one">
        <NavigationMenu.List>
          <NavigationMenu.Item value="one">
            <NavigationMenu.Trigger>
              One
              <NavigationMenu.Icon hidden data-testid="hidden-icon" />
            </NavigationMenu.Trigger>
            <NavigationMenu.Content>
              <NavigationMenu.Link href="#scope">Scoped link</NavigationMenu.Link>
              <NavigationMenu.Link hidden href="#hidden" data-testid="hidden-link">
                Hidden link
              </NavigationMenu.Link>
            </NavigationMenu.Content>
          </NavigationMenu.Item>
        </NavigationMenu.List>
        <NavigationMenu.Portal style={scope}>
          <NavigationMenu.Positioner>
            <NavigationMenu.Popup data-testid="scoped-popup">
              <NavigationMenu.Viewport />
            </NavigationMenu.Popup>
          </NavigationMenu.Positioner>
        </NavigationMenu.Portal>
      </NavigationMenu.Root>
    )
    const popup = screen.getByTestId('scoped-popup')
    await expect.element(popup).toBeVisible()
    expect(getComputedStyle(popup.element()).backgroundColor).toBe('rgb(220, 230, 240)')
    const link = screen.getByRole('link', { name: 'Scoped link' })
    expect(getComputedStyle(link.element()).color).toBe('rgb(20, 30, 40)')
    expect(getComputedStyle(link.element()).fontFamily).toBe('monospace')
    await expect.element(screen.getByTestId('hidden-link')).not.toBeVisible()
    await expect.element(screen.getByTestId('hidden-icon')).not.toBeVisible()
  }
)
