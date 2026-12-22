import { createRef } from 'react'
import { Menubar as NativeMenubar } from '@base-ui/react/menubar'
import { Menubar } from '@cullenlabs/ui/menubar'
import { Menu } from '@cullenlabs/ui/menu'
import { userEvent } from 'vitest/browser'
import { render } from 'vitest-browser-react'
import '@cullenlabs/ui/styles.css'

type Presentation = 'style' | 'section-style' | 'static' | 'class' | 'render'

function presentationProps(
  kind: Presentation,
  observe: (state: Menubar.State) => number
): Pick<Menubar.Props, 'style' | 'className' | 'render'> {
  return {
    style: kind.includes('style') ? (state) => ({ marginLeft: observe(state) }) : { marginLeft: 7 },
    className: kind === 'class' ? (state) => `consumer-${observe(state)}` : 'consumer-static',
    render:
      kind === 'section-style' ? (
        <section />
      ) : kind === 'render' ? (
        (props, state) => <article {...props} data-state={observe(state)} />
      ) : undefined
  }
}

function expectOpenPresentation(bar: Element, kind: Presentation) {
  if (kind.includes('style')) expect(getComputedStyle(bar).marginLeft).toBe('19px')
  if (kind === 'class') expect(bar).toHaveClass('consumer-19')
  if (kind === 'render') expect(bar).toHaveAttribute('data-state', '19')
}

for (const [name, Container] of [
  ['native', NativeMenubar],
  ['public', Menubar]
] as const) {
  for (const presentation of ['style', 'section-style', 'static', 'class', 'render'] as const) {
    it(`${name} Menubar preserves ${presentation} presentation through opening and closing`, async (context) => {
      const ref = createRef<HTMLDivElement>()
      const states: Menubar.State[] = []
      const errors = vi.spyOn(console, 'error')
      const observe = (state: Menubar.State) => {
        states.push({ ...state })
        return state.hasSubmenuOpen ? 19 : 11
      }
      const screen = await render(
        <Container
          ref={ref}
          aria-label="Presentation"
          orientation="vertical"
          modal={false}
          data-caller="preserved"
          {...presentationProps(presentation, observe)}
        >
          <Menu.Root>
            <Menu.Trigger>File</Menu.Trigger>
            <Menu.Portal>
              <Menu.Positioner side="right" sideOffset={8}>
                <Menu.Popup>
                  <Menu.Item>Create</Menu.Item>
                </Menu.Popup>
              </Menu.Positioner>
            </Menu.Portal>
          </Menu.Root>
        </Container>
      )
      const bar = screen.getByRole('menubar')
      expect(ref.current).toBe(bar.element())
      expect(bar.element()).toHaveAttribute('data-caller', 'preserved')
      expect(bar.element().tagName).toBe(
        presentation === 'section-style' ? 'SECTION' : presentation === 'render' ? 'ARTICLE' : 'DIV'
      )
      await screen.getByRole('menuitem', { name: 'File', exact: true }).click()
      await expect.element(bar).toHaveAttribute('data-has-submenu-open', '')
      if (presentation !== 'static') {
        expect(states.at(-1)).toEqual({
          orientation: 'vertical',
          modal: false,
          hasSubmenuOpen: true
        })
      }
      expectOpenPresentation(bar.element(), presentation)
      await userEvent.keyboard('{Escape}')
      await expect.element(bar).not.toHaveAttribute('data-has-submenu-open')
      expect(getComputedStyle(bar.element()).marginLeft).toBe(
        presentation.includes('style') ? '11px' : '7px'
      )
      Object.assign(context.task.meta, {
        menubarParity: {
          name,
          presentation,
          states,
          tag: bar.element().tagName,
          refMatches: ref.current === bar.element(),
          errors: errors.mock.calls
        }
      })
      expect(errors.mock.calls).toEqual([])
      await screen.unmount()
      expect(ref.current).toBeNull()
    })
  }
}
