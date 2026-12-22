import '../../../fixtures/consumer/src/context-menu-consumer.css'
import { createRef, useState, type ReactNode } from 'react'
import { render } from 'vitest-browser-react'
import { page, userEvent } from 'vitest/browser'
import { ContextMenu } from '@cullenlabs/ui/context-menu'
import { ContextMenu as Upstream } from '@base-ui/react/context-menu'
import { ContextMenuContractExample } from '../../../fixtures/consumer/src/context-menu-contract'
import '@cullenlabs/ui/styles.css'

// Public compositions are the boundary: real Base UI/Chromium verify caller DOM
// ownership, interaction, layout and cascade, not private recipes or SDK mocks.
function Actions({
  children,
  ...props
}: Omit<ContextMenu.Root.Props, 'children'> & { children?: ReactNode }) {
  return (
    <ContextMenu.Root {...props}>
      <ContextMenu.Trigger tabIndex={0}>Actions</ContextMenu.Trigger>
      <ContextMenu.Portal>
        <ContextMenu.Positioner side="bottom" align="start" sideOffset={8}>
          <ContextMenu.Popup data-testid="popup">
            {children ?? <ContextMenu.Item>Rename</ContextMenu.Item>}
          </ContextMenu.Popup>
        </ContextMenu.Positioner>
      </ContextMenu.Portal>
    </ContextMenu.Root>
  )
}

describe('ContextMenu public composition', () => {
  it('exports only the complete installed namespace with unstyled parts unchanged', async () => {
    expect(Object.keys(await import('@cullenlabs/ui/context-menu'))).toEqual(['ContextMenu'])
    expect(Object.keys(ContextMenu).sort()).toEqual(Object.keys(Upstream).sort())
    for (const part of [
      'Root',
      'Portal',
      'Group',
      'RadioGroup',
      'SubmenuRoot',
      'Arrow',
      'Backdrop'
    ] as const)
      expect(ContextMenu[part]).toBe(Upstream[part])
  })

  it('renders no implicit positioner, portal, indicators, spans or chevrons', async () => {
    const container = document.createElement('section')
    document.body.append(container)
    const screen = await render(
      <ContextMenu.Root defaultOpen>
        <ContextMenu.Trigger tabIndex={0}>Actions</ContextMenu.Trigger>
        <ContextMenu.Portal container={container}>
          <ContextMenu.Positioner data-testid="positioner">
            <ContextMenu.Popup data-testid="popup">
              <ContextMenu.Item>Rename</ContextMenu.Item>
              <ContextMenu.CheckboxItem defaultChecked>Check</ContextMenu.CheckboxItem>
              <ContextMenu.RadioGroup defaultValue="one">
                <ContextMenu.RadioItem value="one">One</ContextMenu.RadioItem>
              </ContextMenu.RadioGroup>
              <ContextMenu.SubmenuRoot>
                <ContextMenu.SubmenuTrigger>More</ContextMenu.SubmenuTrigger>
              </ContextMenu.SubmenuRoot>
            </ContextMenu.Popup>
          </ContextMenu.Positioner>
        </ContextMenu.Portal>
      </ContextMenu.Root>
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

  it('preserves keyboard navigation, typeahead, disabled actions and selection', async () => {
    let selected = ''
    await render(
      <Actions>
        <ContextMenu.Item onClick={() => (selected = 'alpha')}>Alpha</ContextMenu.Item>
        <ContextMenu.Item disabled onClick={() => (selected = 'disabled')}>
          Unavailable
        </ContextMenu.Item>
        <ContextMenu.Item onClick={() => (selected = 'beta')}>Beta</ContextMenu.Item>
      </Actions>
    )
    const trigger = page.getByText('Actions', { exact: true })
    await trigger.click({ button: 'right' })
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
  })

  it('keeps check, radio and link selection open by default while ordinary actions dismiss', async () => {
    await render(
      <Actions>
        <ContextMenu.CheckboxItem>
          Notify
          <ContextMenu.CheckboxItemIndicator data-testid="check">
            ✓
          </ContextMenu.CheckboxItemIndicator>
        </ContextMenu.CheckboxItem>
        <ContextMenu.RadioGroup defaultValue={1}>
          <ContextMenu.RadioItem value={1}>
            Small<ContextMenu.RadioItemIndicator>•</ContextMenu.RadioItemIndicator>
          </ContextMenu.RadioItem>
          <ContextMenu.RadioItem value={2}>
            Large
            <ContextMenu.RadioItemIndicator data-testid="radio">•</ContextMenu.RadioItemIndicator>
          </ContextMenu.RadioItem>
        </ContextMenu.RadioGroup>
        <ContextMenu.LinkItem href="#menu-selection">Reference</ContextMenu.LinkItem>
        <ContextMenu.Item>Finish</ContextMenu.Item>
      </Actions>
    )
    await page.getByText('Actions', { exact: true }).click({ button: 'right' })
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
        <ContextMenu.Item closeOnClick={false}>Stay</ContextMenu.Item>
        <ContextMenu.LinkItem href="#menu-close" closeOnClick>
          Link closes
        </ContextMenu.LinkItem>
        <ContextMenu.CheckboxItem closeOnClick>Check closes</ContextMenu.CheckboxItem>
      </Actions>
    )
    const trigger = page.getByText('Actions', { exact: true })
    await trigger.click({ button: 'right' })
    await page.getByRole('menuitem', { name: 'Stay' }).click()
    await expect.element(page.getByTestId('popup')).toBeVisible()
    await page.getByRole('menuitem', { name: 'Link closes' }).click()
    await expect.element(page.getByTestId('popup')).not.toBeInTheDocument()
    await trigger.click({ button: 'right' })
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
    const trigger = page.getByText('Actions', { exact: true }).element()
    await userEvent.click(trigger, { button: 'right' })
    await userEvent.keyboard('{Escape}')
    await expect.element(trigger).toHaveAttribute('data-popup-open')
    await expect.element(page.getByTestId('popup')).toBeVisible()
    await page.getByRole('menuitem', { name: 'Rename' }).click()
    await expect.element(trigger).not.toHaveAttribute('data-popup-open')
    await expect.element(page.getByTestId('popup')).not.toBeInTheDocument()
  })

  it('cancels an item click independently while an ordinary sibling dismisses', async () => {
    await render(
      <Actions>
        <ContextMenu.Item onClick={(event) => event.preventBaseUIHandler()}>
          Canceled
        </ContextMenu.Item>
        <ContextMenu.Item>Successful</ContextMenu.Item>
      </Actions>
    )
    const trigger = page.getByText('Actions', { exact: true }).element()
    await userEvent.click(trigger, { button: 'right' })
    await page.getByRole('menuitem', { name: 'Canceled' }).click()
    await expect.element(trigger).toHaveAttribute('data-popup-open')
    await page.getByRole('menuitem', { name: 'Successful' }).click()
    await expect.element(trigger).not.toHaveAttribute('data-popup-open')
  })

  it('forwards checkbox and radio selection event details', async () => {
    const reasons: string[] = []
    await render(
      <Actions>
        <ContextMenu.CheckboxItem
          onCheckedChange={(_, details) => {
            reasons.push(details.reason)
          }}
        >
          Notify
        </ContextMenu.CheckboxItem>
        <ContextMenu.RadioGroup
          defaultValue="one"
          onValueChange={(_, details) => {
            reasons.push(details.reason)
          }}
        >
          <ContextMenu.RadioItem value="one">One</ContextMenu.RadioItem>
          <ContextMenu.RadioItem value="two">Two</ContextMenu.RadioItem>
        </ContextMenu.RadioGroup>
      </Actions>
    )
    await page.getByText('Actions', { exact: true }).click({ button: 'right' })
    await page.getByRole('menuitemcheckbox', { name: 'Notify' }).click()
    await expect
      .element(page.getByRole('menuitemcheckbox', { name: 'Notify' }))
      .toHaveAttribute('aria-checked', 'true')
    await page.getByRole('menuitemradio', { name: 'Two' }).click()
    await expect
      .element(page.getByRole('menuitemradio', { name: 'Two' }))
      .toHaveAttribute('aria-checked', 'true')
    expect(reasons).toEqual(['item-press', 'item-press'])
  })

  it('forwards controlled open updates and outside dismissal without overriding defaults', async () => {
    function Controlled() {
      const [open, setOpen] = useState(false)
      return (
        <>
          <ContextMenu.Root open={open} onOpenChange={setOpen}>
            <ContextMenu.Trigger>Actions</ContextMenu.Trigger>
            <ContextMenu.Portal>
              <ContextMenu.Backdrop
                data-testid="outside"
                style={{ position: 'fixed', inset: 0, zIndex: 1 }}
              />
              <ContextMenu.Positioner>
                <ContextMenu.Popup>
                  <ContextMenu.Item>Rename</ContextMenu.Item>
                </ContextMenu.Popup>
              </ContextMenu.Positioner>
            </ContextMenu.Portal>
          </ContextMenu.Root>
          <output data-testid="state">{open ? 'Open' : 'Closed'}</output>
        </>
      )
    }
    await render(<Controlled />)
    await page.getByText('Actions', { exact: true }).click({ button: 'right' })
    await expect.element(page.getByTestId('state')).toHaveTextContent('Open')
    await page.getByTestId('outside').click({ position: { x: 5, y: 5 } })
    await expect.element(page.getByTestId('state')).toHaveTextContent('Closed')
    await page.getByText('Actions', { exact: true }).click({ button: 'right' })
    await userEvent.keyboard('{Escape}')
    await expect.element(page.getByTestId('state')).toHaveTextContent('Closed')
  })

  it('retains refs, both render forms and state callbacks on every visual part', async () => {
    const popup = createRef<HTMLDivElement>(),
      positioner = createRef<HTMLDivElement>(),
      group = createRef<HTMLDivElement>(),
      label = createRef<HTMLDivElement>(),
      separator = createRef<HTMLDivElement>(),
      portal = createRef<HTMLDivElement>(),
      radioGroup = createRef<HTMLDivElement>(),
      arrow = createRef<HTMLDivElement>(),
      backdrop = createRef<HTMLDivElement>()
    const item = createRef<HTMLElement>(),
      link = createRef<Element>(),
      check = createRef<HTMLElement>(),
      radio = createRef<HTMLElement>(),
      sub = createRef<HTMLElement>(),
      trigger = createRef<HTMLDivElement>()
    const checkIndicator = createRef<HTMLSpanElement>(),
      radioIndicator = createRef<HTMLSpanElement>()
    await render(
      <ContextMenu.Root defaultOpen>
        <ContextMenu.Trigger
          ref={trigger}
          render={<div />}
          className={(state) => (state.open ? 'trigger-open' : '')}
        >
          Actions
        </ContextMenu.Trigger>
        <ContextMenu.Portal ref={portal}>
          <ContextMenu.Backdrop
            ref={backdrop}
            className={(state) => (state.open ? 'backdrop-open' : '')}
          />
          <ContextMenu.Positioner
            ref={positioner}
            className={(state) => (state.open ? 'positioner-open' : '')}
          >
            <ContextMenu.Popup
              ref={popup}
              render={(props, state) => <section {...props} data-nested={String(state.nested)} />}
              className={(state) => (state.open ? 'popup-open' : '')}
              style={(state) => ({ padding: state.open ? 22 : 0 })}
            >
              <ContextMenu.Arrow ref={arrow} />

              <ContextMenu.Group ref={group}>
                <ContextMenu.GroupLabel ref={label} inset className={() => 'label-callback'}>
                  Account
                </ContextMenu.GroupLabel>
                <ContextMenu.Item
                  ref={item}
                  render={<div />}
                  variant="destructive"
                  inset
                  className={(state) => (state.highlighted ? 'item-highlighted' : 'item-idle')}
                  style={(state) => ({ letterSpacing: state.highlighted ? 3 : 1 })}
                >
                  Remove
                </ContextMenu.Item>
                <ContextMenu.LinkItem
                  ref={link}
                  href="#callbacks"
                  className={(state) => (state.highlighted ? 'link-highlighted' : 'link-idle')}
                >
                  Link
                </ContextMenu.LinkItem>
                <ContextMenu.CheckboxItem
                  ref={check}
                  defaultChecked
                  inset
                  className={(state) => (state.checked ? 'check-on' : '')}
                >
                  Notify
                  <ContextMenu.CheckboxItemIndicator
                    ref={checkIndicator}
                    className={(state) => (state.checked ? 'indicator-on' : '')}
                  >
                    ✓
                  </ContextMenu.CheckboxItemIndicator>
                </ContextMenu.CheckboxItem>
              </ContextMenu.Group>
              <ContextMenu.Separator
                ref={separator}
                className={(state) => `separator-${state.orientation}`}
              />
              <ContextMenu.RadioGroup ref={radioGroup} defaultValue="one">
                <ContextMenu.RadioItem
                  ref={radio}
                  value="one"
                  inset
                  className={(state) => (state.checked ? 'radio-on' : '')}
                >
                  One
                  <ContextMenu.RadioItemIndicator
                    ref={radioIndicator}
                    className={(state) => (state.checked ? 'radio-indicator-on' : '')}
                  >
                    •
                  </ContextMenu.RadioItemIndicator>
                </ContextMenu.RadioItem>
              </ContextMenu.RadioGroup>
              <ContextMenu.SubmenuRoot>
                <ContextMenu.SubmenuTrigger
                  ref={sub}
                  inset
                  className={(state) => (state.open ? 'sub-open' : 'sub-closed')}
                >
                  More
                </ContextMenu.SubmenuTrigger>
              </ContextMenu.SubmenuRoot>
            </ContextMenu.Popup>
          </ContextMenu.Positioner>
        </ContextMenu.Portal>
      </ContextMenu.Root>
    )
    for (const ref of [
      popup,
      positioner,
      group,
      label,
      separator,
      portal,
      radioGroup,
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

  for (const theme of ['light', 'dark']) {
    it(`keeps default ${theme} presentation, item-local choices and caller-owned content colors`, async () => {
      document.documentElement.classList.toggle('dark', theme === 'dark')
      await render(
        <Actions defaultOpen>
          <ContextMenu.Group>
            <ContextMenu.GroupLabel inset>Actions group</ContextMenu.GroupLabel>
            <ContextMenu.Item inset variant="destructive">
              Delete <span style={{ color: 'rgb(12, 34, 56)' }}>custom content</span>
              <svg data-testid="icon" />
            </ContextMenu.Item>
            <ContextMenu.Item disabled>Unavailable</ContextMenu.Item>
            <ContextMenu.CheckboxItem defaultChecked>
              Notify
              <ContextMenu.CheckboxItemIndicator data-testid="indicator">
                ✓
              </ContextMenu.CheckboxItemIndicator>
            </ContextMenu.CheckboxItem>
          </ContextMenu.Group>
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
      await render(<ContextMenuContractExample />)
      await page.getByText('Fixture context menu').click({ button: 'right' })
      await userEvent.keyboard('{Home}')
      await expect
        .element(page.getByRole('menuitem', { name: 'Delete fixture project' }))
        .toHaveFocus()
      const popup = page.getByTestId('fixture-context-menu-popup').element()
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
      await expect.element(page.getByTestId('fixture-context-menu-popup')).not.toBeInTheDocument()
    })
  }
})

describe('ContextMenu activation and lifecycle', () => {
  it('opens at the right-click point, not on ordinary click or hover', async () => {
    await page.viewport(1200, 900)
    await render(
      <ContextMenu.Root>
        <ContextMenu.Trigger data-testid="area" style={{ width: 400, height: 200, margin: 100 }}>
          Area
        </ContextMenu.Trigger>
        <ContextMenu.Portal>
          <ContextMenu.Positioner side="right" align="start" sideOffset={0} alignOffset={4}>
            <ContextMenu.Popup data-testid="positioned">
              <ContextMenu.Item>Action</ContextMenu.Item>
            </ContextMenu.Popup>
          </ContextMenu.Positioner>
        </ContextMenu.Portal>
      </ContextMenu.Root>
    )
    const area = page.getByTestId('area')
    await area.hover()
    await area.click()
    await expect.element(page.getByTestId('positioned')).not.toBeInTheDocument()
    await area.click({ button: 'right', position: { x: 40, y: 30 } })
    await expect
      .poll(() =>
        Math.round(
          page.getByTestId('positioned').element().getBoundingClientRect().left -
            area.element().getBoundingClientRect().left
        )
      )
      .toBe(40)
    await expect
      .poll(() =>
        Math.round(
          page.getByTestId('positioned').element().getBoundingClientRect().top -
            area.element().getBoundingClientRect().top
        )
      )
      .toBe(34)
    expect(area.element().tagName).toBe('DIV')
    expect(area.element()).not.toHaveAttribute('data-slot')
    await userEvent.keyboard('{Escape}')
    await expect.element(page.getByTestId('positioned')).not.toBeInTheDocument()
  })

  it('uses the browser Context Menu key on a caller-focusable area and restores focus', async () => {
    await render(<Actions />)
    const area = page.getByText('Actions', { exact: true })
    area.element().focus()
    await userEvent.keyboard('{ContextMenu}')
    await expect.element(page.getByTestId('popup')).toBeVisible()
    await userEvent.keyboard('{ArrowDown}')
    await expect.element(page.getByRole('menuitem', { name: 'Rename' })).toHaveFocus()
    await userEvent.keyboard('{Escape}')
    await expect.element(page.getByTestId('popup')).not.toBeInTheDocument()
    await expect.element(area).toHaveFocus()
  })

  it('cancels a context trigger handler independently of Root and permits another area', async () => {
    await render(
      <ContextMenu.Root>
        <ContextMenu.Trigger onContextMenu={(event) => event.preventBaseUIHandler()}>
          Blocked area
        </ContextMenu.Trigger>
        <ContextMenu.Trigger>Allowed area</ContextMenu.Trigger>
        <ContextMenu.Portal>
          <ContextMenu.Positioner>
            <ContextMenu.Popup>
              <ContextMenu.Item>Finish</ContextMenu.Item>
            </ContextMenu.Popup>
          </ContextMenu.Positioner>
        </ContextMenu.Portal>
      </ContextMenu.Root>
    )
    await page.getByText('Blocked area').click({ button: 'right' })
    await expect.element(page.getByRole('menu')).not.toBeInTheDocument()
    await page.getByText('Allowed area').click({ button: 'right' })
    await expect.element(page.getByRole('menu')).toBeVisible()
    await page.getByRole('menuitem', { name: 'Finish' }).click()
    await expect.element(page.getByRole('menu')).not.toBeInTheDocument()
  })

  it('keeps disabled Roots closed and caller keepMounted content hidden', async () => {
    await render(
      <ContextMenu.Root disabled>
        <ContextMenu.Trigger>Disabled area</ContextMenu.Trigger>
        <ContextMenu.Portal keepMounted>
          <ContextMenu.Positioner>
            <ContextMenu.Popup data-testid="kept">
              <ContextMenu.Item>Finish</ContextMenu.Item>
            </ContextMenu.Popup>
          </ContextMenu.Positioner>
        </ContextMenu.Portal>
      </ContextMenu.Root>
    )
    await page.getByText('Disabled area').click({ button: 'right' })
    await expect.element(page.getByTestId('kept')).not.toBeVisible()
  })

  it('hides keepMounted content after ordinary dismissal', async () => {
    await render(
      <ContextMenu.Root>
        <ContextMenu.Trigger>Kept area</ContextMenu.Trigger>
        <ContextMenu.Portal keepMounted>
          <ContextMenu.Positioner>
            <ContextMenu.Popup data-testid="kept">
              <ContextMenu.Item>Finish</ContextMenu.Item>
            </ContextMenu.Popup>
          </ContextMenu.Positioner>
        </ContextMenu.Portal>
      </ContextMenu.Root>
    )
    await expect.element(page.getByTestId('kept')).not.toBeVisible()
    await page.getByText('Kept area').click({ button: 'right' })
    await expect.element(page.getByTestId('kept')).toBeVisible()
    await page.getByRole('menuitem', { name: 'Finish' }).click()
    await expect.element(page.getByTestId('kept')).not.toBeVisible()
    expect(page.getByTestId('kept').element()).toBeInTheDocument()
  })

  it('opens and dismisses a submenu by keyboard with nested presentation and parent focus', async () => {
    await render(
      <Actions>
        <ContextMenu.SubmenuRoot>
          <ContextMenu.SubmenuTrigger>Share</ContextMenu.SubmenuTrigger>
          <ContextMenu.Portal>
            <ContextMenu.Positioner side="right" align="start" sideOffset={8}>
              <ContextMenu.Popup data-testid="nested">
                <ContextMenu.Item>Email</ContextMenu.Item>
              </ContextMenu.Popup>
            </ContextMenu.Positioner>
          </ContextMenu.Portal>
        </ContextMenu.SubmenuRoot>
      </Actions>
    )
    page.getByText('Actions', { exact: true }).element().focus()
    await userEvent.keyboard('{ContextMenu}')
    await expect.element(page.getByTestId('popup')).toBeVisible()
    await userEvent.keyboard('{ArrowDown}')
    const share = page.getByRole('menuitem', { name: 'Share' })
    await expect.element(share).toHaveFocus()
    await userEvent.keyboard('{ArrowRight}')
    await expect.element(page.getByRole('menuitem', { name: 'Email' })).toHaveFocus()
    const root = getComputedStyle(page.getByTestId('popup').element()),
      nested = getComputedStyle(page.getByTestId('nested').element())
    expect(nested.minWidth).toBe('192px')
    expect(nested.boxShadow).not.toBe(root.boxShadow)
    await expect
      .poll(() =>
        Math.round(
          page.getByTestId('nested').element().getBoundingClientRect().left -
            share.element().getBoundingClientRect().right
        )
      )
      .toBe(8)
    await userEvent.keyboard('{Escape}')
    await expect.element(page.getByTestId('nested')).not.toBeInTheDocument()
    await expect.element(share).toHaveFocus()
    await expect.element(page.getByTestId('popup')).toBeVisible()
  })
})
