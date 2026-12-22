import '../../../fixtures/consumer/src/menu-consumer.css'
import { createRef, useState, type ReactNode } from 'react'
import { render } from 'vitest-browser-react'
import { page, userEvent } from 'vitest/browser'
import { Menu } from '@cullenlabs/ui/menu'
import { Menu as Upstream } from '@base-ui/react/menu'
import { DirectionProvider } from '@base-ui/react/direction-provider'
import { MenuContractExample } from '../../../fixtures/consumer/src/menu-contract'
import '@cullenlabs/ui/styles.css'

// Public compositions are the boundary: real Base UI/Chromium verify caller DOM
// ownership, interaction, layout and cascade, not private recipes or SDK mocks.
function Actions({
  children,
  ...props
}: Omit<Menu.Root.Props, 'children'> & { children?: ReactNode }) {
  return (
    <Menu.Root {...props}>
      <Menu.Trigger>Actions</Menu.Trigger>
      <Menu.Portal>
        <Menu.Positioner side="bottom" align="start" sideOffset={8}>
          <Menu.Popup data-testid="popup">{children ?? <Menu.Item>Rename</Menu.Item>}</Menu.Popup>
        </Menu.Positioner>
      </Menu.Portal>
    </Menu.Root>
  )
}

describe('Menu public composition', () => {
  it('exports only the complete installed namespace with unstyled parts unchanged', async () => {
    expect(Object.keys(await import('@cullenlabs/ui/menu'))).toEqual(['Menu'])
    expect(Object.keys(Menu).sort()).toEqual(Object.keys(Upstream).sort())
    for (const part of [
      'Root',
      'Trigger',
      'Portal',
      'Group',
      'RadioGroup',
      'SubmenuRoot',
      'Arrow',
      'Backdrop',
      'Viewport',
      'Handle',
      'createHandle'
    ] as const)
      expect(Menu[part]).toBe(Upstream[part])
  })

  it('renders no implicit positioner, portal, indicators, spans or chevrons', async () => {
    const container = document.createElement('section')
    document.body.append(container)
    const screen = await render(
      <Menu.Root defaultOpen>
        <Menu.Trigger>Actions</Menu.Trigger>
        <Menu.Portal container={container}>
          <Menu.Positioner data-testid="positioner">
            <Menu.Popup data-testid="popup">
              <Menu.Item>Rename</Menu.Item>
              <Menu.CheckboxItem defaultChecked>Check</Menu.CheckboxItem>
              <Menu.RadioGroup defaultValue="one">
                <Menu.RadioItem value="one">One</Menu.RadioItem>
              </Menu.RadioGroup>
              <Menu.SubmenuRoot>
                <Menu.SubmenuTrigger>More</Menu.SubmenuTrigger>
              </Menu.SubmenuRoot>
            </Menu.Popup>
          </Menu.Positioner>
        </Menu.Portal>
      </Menu.Root>
    )
    const popup = page.getByTestId('popup').element()
    expect(container.querySelectorAll('[data-base-ui-portal]')).toHaveLength(1)
    expect(
      page
        .getByTestId('positioner')
        .element()
        .querySelectorAll(':scope > :not([data-base-ui-focus-guard])')
    ).toHaveLength(1)
    expect(
      popup.querySelectorAll('span, svg, [data-slot], [data-inset], [data-variant]')
    ).toHaveLength(0)
    expect(popup.children).toHaveLength(4)
    expect(page.getByRole('menuitem', { name: 'Rename' }).element().children).toHaveLength(0)
    expect(popup.hasAttribute('data-slot')).toBe(false)
    await screen.unmount()
    container.remove()
  })

  it('preserves keyboard navigation, typeahead, disabled actions, selection and focus return', async () => {
    let selected = ''
    await render(
      <Actions>
        <Menu.Item onClick={() => (selected = 'alpha')}>Alpha</Menu.Item>
        <Menu.Item disabled onClick={() => (selected = 'disabled')}>
          Unavailable
        </Menu.Item>
        <Menu.Item onClick={() => (selected = 'beta')}>Beta</Menu.Item>
      </Actions>
    )
    const trigger = page.getByRole('button', { name: 'Actions' })
    await trigger.click()
    await userEvent.keyboard('{Home}')
    await expect.element(page.getByRole('menuitem', { name: 'Alpha' })).toHaveFocus()
    await userEvent.keyboard('{ArrowDown}')
    await expect.element(page.getByRole('menuitem', { name: 'Unavailable' })).toHaveFocus()
    await userEvent.keyboard('{Enter}')
    expect(selected).toBe('')
    await userEvent.keyboard('{ArrowDown}')
    await expect.element(page.getByRole('menuitem', { name: 'Beta' })).toHaveFocus()
    await userEvent.keyboard('{ArrowDown}')
    await expect.element(page.getByRole('menuitem', { name: 'Alpha' })).toHaveFocus()
    await userEvent.keyboard('b')
    await expect.element(page.getByRole('menuitem', { name: 'Beta' })).toHaveFocus()
    await userEvent.keyboard('{Enter}')
    expect(selected).toBe('beta')
    await expect.element(page.getByTestId('popup')).not.toBeInTheDocument()
    await expect.element(trigger).toHaveFocus()
  })

  it('keeps check, radio and link selection open by default while ordinary actions dismiss', async () => {
    await render(
      <Actions>
        <Menu.CheckboxItem>
          Notify<Menu.CheckboxItemIndicator data-testid="check">✓</Menu.CheckboxItemIndicator>
        </Menu.CheckboxItem>
        <Menu.RadioGroup defaultValue={1}>
          <Menu.RadioItem value={1}>
            Small<Menu.RadioItemIndicator>•</Menu.RadioItemIndicator>
          </Menu.RadioItem>
          <Menu.RadioItem value={2}>
            Large<Menu.RadioItemIndicator data-testid="radio">•</Menu.RadioItemIndicator>
          </Menu.RadioItem>
        </Menu.RadioGroup>
        <Menu.LinkItem href="#menu-selection">Reference</Menu.LinkItem>
        <Menu.Item>Finish</Menu.Item>
      </Actions>
    )
    await page.getByRole('button', { name: 'Actions' }).click()
    await page.getByRole('menuitemcheckbox', { name: 'Notify' }).click()
    await expect.element(page.getByTestId('check')).toBeVisible()
    await page.getByRole('menuitemradio', { name: 'Large' }).click()
    await expect
      .element(page.getByRole('menuitemradio', { name: 'Large' }))
      .toHaveAttribute('aria-checked', 'true')
    await expect
      .element(page.getByRole('menuitemradio', { name: 'Small' }))
      .toHaveAttribute('aria-checked', 'false')
    await expect.element(page.getByTestId('radio')).toBeVisible()
    await page.getByRole('menuitem', { name: 'Reference' }).click()
    expect(location.hash).toBe('#menu-selection')
    await expect.element(page.getByTestId('popup')).toBeVisible()
    await page.getByRole('menuitem', { name: 'Finish' }).click()
    await expect.element(page.getByTestId('popup')).not.toBeInTheDocument()
    history.replaceState(null, '', location.pathname)
  })

  it('honors explicit closeOnClick policy for links, checks and ordinary items', async () => {
    await render(
      <Actions>
        <Menu.Item closeOnClick={false}>Stay</Menu.Item>
        <Menu.LinkItem href="#menu-close" closeOnClick>
          Link closes
        </Menu.LinkItem>
        <Menu.CheckboxItem closeOnClick>Check closes</Menu.CheckboxItem>
      </Actions>
    )
    const trigger = page.getByRole('button', { name: 'Actions' })
    await trigger.click()
    await page.getByRole('menuitem', { name: 'Stay' }).click()
    await expect.element(page.getByTestId('popup')).toBeVisible()
    await page.getByRole('menuitem', { name: 'Link closes' }).click()
    await expect.element(page.getByTestId('popup')).not.toBeInTheDocument()
    await trigger.click()
    await page.getByRole('menuitemcheckbox', { name: 'Check closes' }).click()
    await expect.element(page.getByTestId('popup')).not.toBeInTheDocument()
    history.replaceState(null, '', location.pathname)
  })

  it('cancels Escape independently in an uncontrolled Root while item dismissal succeeds', async () => {
    await render(
      <Actions
        onOpenChange={(_, details) => {
          if (details.reason === 'escape-key') details.cancel()
        }}
      />
    )
    const trigger = page.getByRole('button', { name: 'Actions' }).element()
    await userEvent.click(trigger)
    await userEvent.keyboard('{Escape}')
    await expect.element(trigger).toHaveAttribute('aria-expanded', 'true')
    await expect.element(page.getByTestId('popup')).toBeVisible()
    await page.getByRole('menuitem', { name: 'Rename' }).click()
    await expect.element(trigger).toHaveAttribute('aria-expanded', 'false')
    await expect.element(page.getByTestId('popup')).not.toBeInTheDocument()
  })

  it('cancels an item click independently while an ordinary sibling dismisses', async () => {
    await render(
      <Actions>
        <Menu.Item onClick={(event) => event.preventBaseUIHandler()}>Canceled</Menu.Item>
        <Menu.Item>Successful</Menu.Item>
      </Actions>
    )
    const trigger = page.getByRole('button', { name: 'Actions' }).element()
    await userEvent.click(trigger)
    await page.getByRole('menuitem', { name: 'Canceled' }).click()
    await expect.element(trigger).toHaveAttribute('aria-expanded', 'true')
    await page.getByRole('menuitem', { name: 'Successful' }).click()
    await expect.element(trigger).toHaveAttribute('aria-expanded', 'false')
  })

  it('honors canceled checkbox and radio selection changes', async () => {
    const reasons: string[] = []
    await render(
      <Actions>
        <Menu.CheckboxItem
          onCheckedChange={(_, details) => {
            reasons.push(details.reason)
            details.cancel()
          }}
        >
          Notify
        </Menu.CheckboxItem>
        <Menu.RadioGroup
          defaultValue="one"
          onValueChange={(_, details) => {
            reasons.push(details.reason)
            details.cancel()
          }}
        >
          <Menu.RadioItem value="one">One</Menu.RadioItem>
          <Menu.RadioItem value="two">Two</Menu.RadioItem>
        </Menu.RadioGroup>
      </Actions>
    )
    await page.getByRole('button', { name: 'Actions' }).click()
    await page.getByRole('menuitemcheckbox', { name: 'Notify' }).click()
    await expect
      .element(page.getByRole('menuitemcheckbox', { name: 'Notify' }))
      .toHaveAttribute('aria-checked', 'false')
    await page.getByRole('menuitemradio', { name: 'Two' }).click()
    await expect
      .element(page.getByRole('menuitemradio', { name: 'Two' }))
      .toHaveAttribute('aria-checked', 'false')
    await expect
      .element(page.getByRole('menuitemradio', { name: 'One' }))
      .toHaveAttribute('aria-checked', 'true')
    expect(reasons).toEqual(['item-press', 'item-press'])
  })

  it('forwards controlled open updates and outside dismissal without overriding defaults', async () => {
    function Controlled() {
      const [open, setOpen] = useState(false)
      return (
        <>
          <Actions open={open} onOpenChange={setOpen} modal={false} />
          <button>Outside</button>
          <output>{open ? 'Open' : 'Closed'}</output>
        </>
      )
    }
    await render(<Controlled />)
    await page.getByRole('button', { name: 'Actions' }).click()
    await expect.element(page.getByRole('status')).toHaveTextContent('Open')
    await page.getByRole('button', { name: 'Outside' }).click()
    await expect.element(page.getByRole('status')).toHaveTextContent('Closed')
    await page.getByRole('button', { name: 'Actions' }).click()
    await userEvent.keyboard('{Escape}')
    await expect.element(page.getByRole('status')).toHaveTextContent('Closed')
  })

  it('retains refs, both render forms and state callbacks on every visual part', async () => {
    const popup = createRef<HTMLDivElement>(),
      positioner = createRef<HTMLDivElement>(),
      group = createRef<HTMLDivElement>(),
      label = createRef<HTMLDivElement>(),
      separator = createRef<HTMLDivElement>(),
      portal = createRef<HTMLDivElement>(),
      radioGroup = createRef<HTMLDivElement>(),
      viewport = createRef<HTMLDivElement>(),
      arrow = createRef<HTMLDivElement>(),
      backdrop = createRef<HTMLDivElement>()
    const item = createRef<HTMLElement>(),
      link = createRef<Element>(),
      check = createRef<HTMLElement>(),
      radio = createRef<HTMLElement>(),
      sub = createRef<HTMLElement>(),
      trigger = createRef<HTMLButtonElement>()
    const checkIndicator = createRef<HTMLSpanElement>(),
      radioIndicator = createRef<HTMLSpanElement>()
    await render(
      <Menu.Root defaultOpen>
        <Menu.Trigger
          ref={trigger}
          render={<button />}
          className={(state) => (state.open ? 'trigger-open' : '')}
        >
          Actions
        </Menu.Trigger>
        <Menu.Portal ref={portal}>
          <Menu.Backdrop
            ref={backdrop}
            className={(state) => (state.open ? 'backdrop-open' : '')}
          />
          <Menu.Positioner
            ref={positioner}
            className={(state) => (state.open ? 'positioner-open' : '')}
          >
            <Menu.Popup
              ref={popup}
              render={(props, state) => <section {...props} data-nested={String(state.nested)} />}
              className={(state) => (state.open ? 'popup-open' : '')}
              style={(state) => ({ padding: state.open ? 22 : 0 })}
            >
              <Menu.Arrow ref={arrow} />
              <Menu.Viewport ref={viewport}>
                <Menu.Group ref={group}>
                  <Menu.GroupLabel ref={label} inset className={() => 'label-callback'}>
                    Account
                  </Menu.GroupLabel>
                  <Menu.Item
                    ref={item}
                    render={<div />}
                    variant="destructive"
                    inset
                    className={(state) => (state.highlighted ? 'item-highlighted' : 'item-idle')}
                    style={(state) => ({ letterSpacing: state.highlighted ? 3 : 1 })}
                  >
                    Remove
                  </Menu.Item>
                  <Menu.LinkItem
                    ref={link}
                    href="#callbacks"
                    className={(state) => (state.highlighted ? 'link-highlighted' : 'link-idle')}
                  >
                    Link
                  </Menu.LinkItem>
                  <Menu.CheckboxItem
                    ref={check}
                    defaultChecked
                    inset
                    className={(state) => (state.checked ? 'check-on' : '')}
                  >
                    Notify
                    <Menu.CheckboxItemIndicator
                      ref={checkIndicator}
                      className={(state) => (state.checked ? 'indicator-on' : '')}
                    >
                      ✓
                    </Menu.CheckboxItemIndicator>
                  </Menu.CheckboxItem>
                </Menu.Group>
                <Menu.Separator
                  ref={separator}
                  className={(state) => `separator-${state.orientation}`}
                />
                <Menu.RadioGroup ref={radioGroup} defaultValue="one">
                  <Menu.RadioItem
                    ref={radio}
                    value="one"
                    inset
                    className={(state) => (state.checked ? 'radio-on' : '')}
                  >
                    One
                    <Menu.RadioItemIndicator
                      ref={radioIndicator}
                      className={(state) => (state.checked ? 'radio-indicator-on' : '')}
                    >
                      •
                    </Menu.RadioItemIndicator>
                  </Menu.RadioItem>
                </Menu.RadioGroup>
                <Menu.SubmenuRoot>
                  <Menu.SubmenuTrigger
                    ref={sub}
                    inset
                    className={(state) => (state.open ? 'sub-open' : 'sub-closed')}
                  >
                    More
                  </Menu.SubmenuTrigger>
                </Menu.SubmenuRoot>
              </Menu.Viewport>
            </Menu.Popup>
          </Menu.Positioner>
        </Menu.Portal>
      </Menu.Root>
    )
    for (const ref of [
      popup,
      positioner,
      group,
      label,
      separator,
      portal,
      radioGroup,
      viewport,
      arrow,
      backdrop,
      item,
      link,
      check,
      radio,
      sub,
      trigger,
      checkIndicator,
      radioIndicator
    ])
      expect(ref.current).toBeInstanceOf(Element)
    expect(popup.current?.tagName).toBe('SECTION')
    expect(popup.current).toHaveAttribute('data-nested', 'false')
    expect(popup.current).toHaveClass('popup-open')
    expect(positioner.current).toHaveClass('positioner-open')
    expect(trigger.current).toHaveClass('trigger-open')
    expect(label.current).toHaveClass('label-callback')
    expect(separator.current).toHaveClass('separator-horizontal')
    expect(check.current).toHaveClass('check-on')
    expect(radio.current).toHaveClass('radio-on')
    expect(checkIndicator.current).toHaveClass('indicator-on')
    expect(radioIndicator.current).toHaveClass('radio-indicator-on')
    expect(sub.current).toHaveClass('sub-closed')
    expect(backdrop.current).toHaveClass('backdrop-open')
    await page.getByRole('menuitem', { name: 'Remove' }).hover()
    await expect.element(item.current).toHaveClass('item-highlighted')
    expect(getComputedStyle(item.current!).letterSpacing).toBe('3px')
    expect(getComputedStyle(popup.current!).padding).toBe('22px')
    expect(popup.current?.querySelector('[inset], [variant], [data-slot]')).toBeNull()
  })

  it('honors keepMounted and manual unmount actions without making hidden content visible', async () => {
    const actions = createRef<Menu.Root.Actions>()
    await render(
      <Menu.Root actionsRef={actions}>
        <Menu.Trigger>Actions</Menu.Trigger>
        <Menu.Portal keepMounted>
          <Menu.Positioner>
            <Menu.Popup data-testid="kept">
              <Menu.Item>Finish</Menu.Item>
            </Menu.Popup>
          </Menu.Positioner>
        </Menu.Portal>
      </Menu.Root>
    )
    await expect.element(page.getByTestId('kept')).not.toBeVisible()
    await page.getByRole('button', { name: 'Actions' }).click()
    await expect.element(page.getByTestId('kept')).toBeVisible()
    actions.current?.close()
    await expect
      .element(page.getByRole('button', { name: 'Actions' }))
      .toHaveAttribute('aria-expanded', 'false')
    actions.current?.unmount()
    await expect.element(page.getByTestId('kept')).not.toBeVisible()
  })

  it('connects detached typed payload triggers and imperative handles', async () => {
    const handle = Menu.createHandle<{ name: string }>()
    await render(
      <>
        <Menu.Trigger id="first" handle={handle} payload={{ name: 'First' }}>
          First trigger
        </Menu.Trigger>
        <Menu.Trigger id="second" handle={handle} payload={{ name: 'Second' }}>
          Second trigger
        </Menu.Trigger>
        <Menu.Root handle={handle}>
          {({ payload }) => (
            <Menu.Portal>
              <Menu.Positioner>
                <Menu.Popup>
                  <Menu.Viewport>
                    <Menu.Item>{payload?.name} action</Menu.Item>
                  </Menu.Viewport>
                </Menu.Popup>
              </Menu.Positioner>
            </Menu.Portal>
          )}
        </Menu.Root>
      </>
    )
    await page.getByRole('button', { name: 'First trigger' }).click()
    await expect.element(page.getByRole('menuitem', { name: 'First action' })).toBeVisible()
    expect(handle.isOpen).toBe(true)
    handle.close()
    await expect
      .element(page.getByRole('menuitem', { name: 'First action' }))
      .not.toBeInTheDocument()
    handle.open('second')
    await expect.element(page.getByRole('menuitem', { name: 'Second action' })).toBeVisible()
    await userEvent.keyboard('{Escape}')
    expect(handle.isOpen).toBe(false)
  })

  for (const [direction, side] of [
    ['ltr', 'right'],
    ['ltr', 'inline-end'],
    ['rtl', 'inline-end']
  ] as const) {
    it(`positions a ${side} submenu in ${direction} without offset-masking transforms`, async () => {
      await page.viewport(1200, 900)
      await render(
        <DirectionProvider direction={direction}>
          <div dir={direction} style={{ margin: '100px 300px' }}>
            <Actions>
              <Menu.SubmenuRoot>
                <Menu.SubmenuTrigger>Share</Menu.SubmenuTrigger>
                <Menu.Portal>
                  <Menu.Positioner
                    side={side}
                    align="start"
                    sideOffset={10}
                    collisionAvoidance={{ side: 'none', align: 'none', fallbackAxisSide: 'none' }}
                  >
                    <Menu.Popup data-testid="submenu">
                      <Menu.Item>Email</Menu.Item>
                    </Menu.Popup>
                  </Menu.Positioner>
                </Menu.Portal>
              </Menu.SubmenuRoot>
            </Actions>
          </div>
        </DirectionProvider>
      )
      page.getByRole('button', { name: 'Actions' }).element().focus()
      await userEvent.keyboard('{ArrowDown}')
      await expect.element(page.getByTestId('popup')).toBeVisible()
      const trigger = page.getByRole('menuitem', { name: 'Share' })
      await expect.element(trigger).toHaveFocus()
      await userEvent.keyboard(direction === 'rtl' ? '{ArrowLeft}' : '{ArrowRight}')
      await expect.element(page.getByRole('menuitem', { name: 'Email' })).toHaveFocus()
      await expect
        .poll(() => {
          const a = trigger.element().getBoundingClientRect(),
            b = page.getByTestId('submenu').element().getBoundingClientRect()
          return Math.round(direction === 'rtl' ? a.left - b.right : b.left - a.right)
        })
        .toBe(10)
      expect(getComputedStyle(page.getByTestId('submenu').element()).minWidth).toBe('144px')
      expect(getComputedStyle(page.getByTestId('submenu').element()).transform).toBe('none')
      await userEvent.keyboard('{Escape}')
      await expect.element(page.getByTestId('submenu')).not.toBeInTheDocument()
      await expect.element(page.getByTestId('popup')).toBeVisible()
      await expect.element(trigger).toHaveFocus()
    })
  }

  it('returns focus from a detached payload menu after keyboard-only Escape', async () => {
    await render(<MenuContractExample />)
    const trigger = page.getByRole('button', { name: 'Fixture menu' })
    trigger.element().focus()
    await userEvent.keyboard('{ArrowDown}')
    await expect
      .element(page.getByRole('menuitem', { name: 'Delete fixture project' }))
      .toHaveFocus()
    await userEvent.keyboard('{Escape}')
    await expect.element(trigger).toHaveFocus()
  })

  it('keeps Viewport popup geometry anchored above its trigger', async () => {
    await page.viewport(1200, 900)
    await render(
      <div style={{ paddingTop: 500 }}>
        <Menu.Root>
          <Menu.Trigger>Viewport actions</Menu.Trigger>
          <Menu.Portal>
            <Menu.Positioner side="top" sideOffset={8} data-testid="viewport-positioner">
              <Menu.Popup data-testid="viewport-popup">
                <Menu.Viewport>
                  <Menu.Item>Viewport item</Menu.Item>
                </Menu.Viewport>
              </Menu.Popup>
            </Menu.Positioner>
          </Menu.Portal>
        </Menu.Root>
      </div>
    )
    const trigger = page.getByRole('button', { name: 'Viewport actions' })
    await trigger.click()
    await expect.element(page.getByRole('menuitem', { name: 'Viewport item' })).toBeVisible()
    await expect
      .poll(() =>
        Math.round(
          trigger.element().getBoundingClientRect().top -
            page.getByTestId('viewport-popup').element().getBoundingClientRect().bottom
        )
      )
      .toBe(8)
    await expect
      .poll(() =>
        Math.round(page.getByTestId('viewport-positioner').element().getBoundingClientRect().height)
      )
      .toBeGreaterThan(20)
  })

  it('leaves hover opt-in and explicit delay policy with upstream', async () => {
    let openedAt = 0
    await render(
      <Menu.Root
        onOpenChange={(open) => {
          if (open) openedAt = performance.now()
        }}
      >
        <Menu.Trigger openOnHover delay={250}>
          Hover menu
        </Menu.Trigger>
        <Menu.Portal>
          <Menu.Positioner>
            <Menu.Popup data-testid="hover-popup">
              <Menu.Item>Action</Menu.Item>
            </Menu.Popup>
          </Menu.Positioner>
        </Menu.Portal>
      </Menu.Root>
    )
    const start = performance.now()
    await page.getByRole('button', { name: 'Hover menu' }).hover()
    expect(openedAt).toBe(0)
    await expect.element(page.getByTestId('hover-popup')).toBeVisible()
    expect(openedAt - start).toBeGreaterThanOrEqual(200)
  })

  for (const theme of ['light', 'dark']) {
    it(`keeps default ${theme} presentation, item-local choices and caller-owned content colors`, async () => {
      document.documentElement.classList.toggle('dark', theme === 'dark')
      await render(
        <Actions defaultOpen>
          <Menu.Group>
            <Menu.GroupLabel inset>Actions group</Menu.GroupLabel>
            <Menu.Item inset variant="destructive">
              Delete <span style={{ color: 'rgb(12, 34, 56)' }}>custom content</span>
              <svg data-testid="icon" />
            </Menu.Item>
            <Menu.Item disabled>Unavailable</Menu.Item>
            <Menu.CheckboxItem defaultChecked>
              Notify
              <Menu.CheckboxItemIndicator data-testid="indicator">✓</Menu.CheckboxItemIndicator>
            </Menu.CheckboxItem>
          </Menu.Group>
        </Actions>
      )
      const item = page.getByRole('menuitem', { name: 'Delete custom content' })
      await item.hover()
      const css = getComputedStyle(item.element())
      expect(css.fontSize).toBe('14px')
      expect(css.paddingInlineStart).toBe('38px')
      expect(css.backgroundColor).not.toBe('rgba(0, 0, 0, 0)')
      expect(css.color).toBe(
        getComputedStyle(document.documentElement).getPropertyValue('--destructive').trim()
      )
      expect(getComputedStyle(page.getByText('custom content').element()).color).toBe(
        'rgb(12, 34, 56)'
      )
      expect(getComputedStyle(page.getByTestId('icon').element()).width).toBe('16px')
      expect(getComputedStyle(page.getByTestId('indicator').element()).width).toBe('16px')
      expect(
        getComputedStyle(page.getByRole('menuitem', { name: 'Unavailable' }).element()).opacity
      ).toBe('0.5')
      const popup = page.getByTestId('popup').element().getBoundingClientRect()
      expect(popup.width).toBeGreaterThanOrEqual(192)
      expect(item.element().hasAttribute('variant')).toBe(false)
    })

    it(`lets earlier consumer CSS, callbacks, inline values and portal tokens win in ${theme}`, async () => {
      document.documentElement.classList.toggle('dark', theme === 'dark')
      await render(<MenuContractExample />)
      page.getByRole('button', { name: 'Fixture menu' }).element().focus()
      await userEvent.keyboard('{ArrowDown}')
      await expect
        .element(page.getByRole('menuitem', { name: 'Delete fixture project' }))
        .toHaveFocus()
      const popup = page.getByTestId('fixture-menu-popup').element()
      expect(popup.tagName).toBe('SECTION')
      expect(getComputedStyle(popup).padding).toBe('20px')
      expect(getComputedStyle(popup).borderRadius).toBe('4px')
      expect(getComputedStyle(popup).letterSpacing).toBe('1px')
      expect(getComputedStyle(popup).backgroundColor).toBe(
        'oklab(0.367372 -0.0153572 -0.0401834 / 0.7)'
      )
      for (const name of ['Delete fixture project', 'Fixture link', 'Share']) {
        const css = getComputedStyle(page.getByRole('menuitem', { name, exact: true }).element())
        expect(css.fontSize).toBe('18px')
        expect(css.paddingInlineStart).toBe('16px')
      }
      for (const role of ['menuitemcheckbox', 'menuitemradio'] as const) {
        const name = role === 'menuitemcheckbox' ? 'Notifications' : 'Compact'
        expect(getComputedStyle(page.getByRole(role, { name }).element()).fontSize).toBe('18px')
      }
      await page.getByRole('menuitem', { name: 'Delete fixture project' }).hover()
      expect(
        getComputedStyle(page.getByRole('menuitem', { name: 'Delete fixture project' }).element())
          .backgroundColor
      ).toBe('rgb(210, 225, 240)')
      expect(getComputedStyle(popup.querySelector('[role="separator"]')!).height).toBe('3px')
      await userEvent.keyboard('{Escape}')
      await expect.element(page.getByTestId('fixture-menu-popup')).not.toBeInTheDocument()
    })
  }
})
