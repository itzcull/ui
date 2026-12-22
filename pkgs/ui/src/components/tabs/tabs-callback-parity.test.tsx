import { createRef } from 'react'
import { Tabs as NativeTabs } from '@base-ui/react/tabs'
import { Tabs } from '@cullenlabs/ui/tabs'
import { render } from 'vitest-browser-react'
import '@cullenlabs/ui/styles.css'

type Presentation = 'style-div' | 'style-section' | 'static' | 'class' | 'render'

function presentationProps(
  kind: Presentation,
  states: Tabs.List.State[]
): Pick<Tabs.List.Props, 'style' | 'className' | 'render'> {
  return {
    style: kind.startsWith('style')
      ? (state) => {
          states.push(state)
          return { marginTop: state.tabActivationDirection === 'right' ? 37 : 31 }
        }
      : { marginTop: 31 },
    className:
      kind === 'class'
        ? (state) => {
            states.push(state)
            return `caller-${state.tabActivationDirection}`
          }
        : undefined,
    render:
      kind === 'render' ? (
        (props, state) => {
          states.push(state)
          return <section {...props} />
        }
      ) : kind === 'style-section' ? (
        <section />
      ) : undefined
  }
}

for (const [source, Parts] of [
  ['raw', NativeTabs],
  ['public', Tabs]
] as const) {
  for (const kind of ['style-div', 'style-section', 'static', 'class', 'render'] as const) {
    it(`${source} List preserves independent ${kind} presentation through selection changes`, async (context) => {
      const ref = createRef<HTMLDivElement>()
      const states: Tabs.List.State[] = []
      const errors: string[] = []
      const screen = await render(
        <Parts.Root defaultValue="first">
          <Parts.List
            ref={ref}
            aria-label="Workspace"
            title="Caller list"
            {...presentationProps(kind, states)}
          >
            <Parts.Tab value="first">First</Parts.Tab>
            <Parts.Tab value="second">Second</Parts.Tab>
          </Parts.List>
          <Parts.Panel value="first">First content</Parts.Panel>
          <Parts.Panel value="second">Second content</Parts.Panel>
        </Parts.Root>,
        { createRootOptions: { onCaughtError: (error) => errors.push(String(error)) } }
      )
      const list = screen.getByRole('tablist', { name: 'Workspace' }).element()
      expect(ref.current).toBe(list)
      expect(list.tagName).toBe(kind === 'render' || kind === 'style-section' ? 'SECTION' : 'DIV')
      expect(list.getAttribute('title')).toBe('Caller list')
      expect(getComputedStyle(list).marginTop).toBe('31px')
      await screen.getByRole('tab', { name: 'Second' }).click()
      await expect
        .element(screen.getByRole('tabpanel', { name: 'Second' }))
        .toHaveTextContent('Second content')
      expect(getComputedStyle(list).marginTop).toBe(kind.startsWith('style') ? '37px' : '31px')
      if (kind !== 'static') {
        expect(states).toContainEqual({ orientation: 'horizontal', tabActivationDirection: 'none' })
        expect(states).toContainEqual({
          orientation: 'horizontal',
          tabActivationDirection: 'right'
        })
      }
      if (kind === 'class') expect(list.classList.contains('caller-right')).toBe(true)
      expect(errors).toEqual([])
      Object.assign(context.task.meta, {
        tabsParity: {
          source,
          kind,
          states,
          errors,
          tag: list.tagName,
          refMatches: ref.current === list,
          margin: getComputedStyle(list).marginTop
        }
      })
      await screen.unmount()
      expect(ref.current).toBeNull()
    })
  }
}
