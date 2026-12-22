import { createRef } from 'react'
import { render } from 'vitest-browser-react'
import { userEvent } from 'vitest/browser'
import { ToggleGroup as RawToggleGroup } from '@base-ui/react/toggle-group'
import { Toolbar } from '@cullenlabs/ui/toolbar'
import { ToggleGroup } from '@cullenlabs/ui/toggle-group'
import { Toggle } from '@cullenlabs/ui/toggle'
import '@cullenlabs/ui/styles.css'

type Presentation = 'style-div' | 'style-section' | 'static' | 'class' | 'render'

function presentationProps(
  kind: Presentation,
  states: ToggleGroup.State[]
): Pick<ToggleGroup.Props, 'style' | 'className' | 'render'> {
  return {
    style: kind.startsWith('style')
      ? (state) => {
          states.push(state)
          return { padding: state.disabled ? 19 : 17 }
        }
      : { padding: 13 },
    className:
      kind === 'class'
        ? (state) => {
            states.push(state)
            return state.disabled ? 'caller-disabled' : 'caller-enabled'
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

for (const [source, Group] of [
  ['raw', RawToggleGroup],
  ['public', ToggleGroup]
] as const) {
  for (const orientation of ['horizontal', 'vertical'] as const) {
    it(`${source} follows ${orientation} keyboard orientation without changing selection on focus`, async (context) => {
      const screen = await render(
        <Group orientation={orientation} defaultValue={['one']}>
          <Toggle value="one">One</Toggle>
          <Toggle value="two">Two</Toggle>
        </Group>
      )
      const one = screen.getByRole('button', { name: 'One' })
      const two = screen.getByRole('button', { name: 'Two' })
      await one.click()
      await userEvent.keyboard(orientation === 'horizontal' ? '{ArrowDown}' : '{ArrowRight}')
      await expect.element(one).toHaveFocus()
      await userEvent.keyboard(orientation === 'horizontal' ? '{ArrowRight}' : '{ArrowDown}')
      await expect.element(two).toHaveFocus()
      await expect.element(two).toHaveAttribute('aria-pressed', 'false')
      await userEvent.keyboard(' ')
      await expect.element(two).toHaveAttribute('aria-pressed', 'true')
      Object.assign(context.task.meta, {
        toggleGroupOrientation: {
          source,
          orientation,
          focused: document.activeElement?.textContent
        }
      })
    })
  }
  for (const toolbar of [false, true]) {
    for (const kind of ['style-div', 'style-section', 'static', 'class', 'render'] as const) {
      it(`${source} preserves ${kind} presentation and live state with Toolbar=${toolbar}`, async (context) => {
        const ref = createRef<HTMLDivElement>()
        const states: ToggleGroup.State[] = []
        const errors: string[] = []
        function example(disabled: boolean) {
          const group = (
            <Group
              ref={ref}
              aria-label="Presentation"
              title="Caller group"
              disabled={disabled}
              multiple
              orientation="vertical"
              {...presentationProps(kind, states)}
            >
              <Toggle value="one">One</Toggle>
            </Group>
          )
          return toolbar ? <Toolbar.Root>{group}</Toolbar.Root> : group
        }
        const screen = await render(example(false), {
          createRootOptions: { onCaughtError: (error) => errors.push(String(error)) }
        })
        const group = screen.getByRole('group', { name: 'Presentation' }).element()
        expect(ref.current).toBe(group)
        expect(group.tagName).toBe(
          kind === 'style-section' || kind === 'render' ? 'SECTION' : 'DIV'
        )
        expect(group.getAttribute('title')).toBe('Caller group')
        expect(getComputedStyle(group).padding).toBe(kind.startsWith('style') ? '17px' : '13px')
        await screen.getByRole('button', { name: 'One' }).click()
        await expect
          .element(screen.getByRole('button', { name: 'One' }))
          .toHaveAttribute('aria-pressed', 'true')
        await screen.rerender(example(true))
        await expect.element(screen.getByRole('button', { name: 'One' })).toBeDisabled()
        expect(getComputedStyle(group).padding).toBe(kind.startsWith('style') ? '19px' : '13px')
        if (kind === 'class') expect(group.classList.contains('caller-disabled')).toBe(true)
        if (kind !== 'static') {
          expect(states).toContainEqual({
            disabled: false,
            multiple: true,
            orientation: 'vertical'
          })
          expect(states).toContainEqual({ disabled: true, multiple: true, orientation: 'vertical' })
        }
        expect(errors).toEqual([])
        Object.assign(context.task.meta, {
          toggleGroupParity: {
            source,
            toolbar,
            kind,
            states,
            errors,
            refMatches: ref.current === group,
            tag: group.tagName,
            padding: getComputedStyle(group).padding
          }
        })
        await screen.unmount()
        expect(ref.current).toBeNull()
      })
    }
  }
}
