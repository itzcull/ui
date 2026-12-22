import { createRef } from 'react'
import { RadioGroup as RawRadioGroup } from '@base-ui/react/radio-group'
import { Radio } from '@base-ui/react/radio'
import { RadioGroup } from '@cullenlabs/ui/radio-group'
import { Field } from '@cullenlabs/ui/field'
import { render } from 'vitest-browser-react'
import '@cullenlabs/ui/styles.css'

type Presentation = 'style-div' | 'style-section' | 'static' | 'class' | 'render'

function presentationProps(
  kind: Presentation,
  states: RadioGroup.State[]
): Pick<RadioGroup.Props, 'className' | 'style' | 'render'> {
  return {
    className:
      kind === 'class'
        ? (state) => {
            states.push(state)
            return 'caller-group'
          }
        : undefined,
    style: kind.startsWith('style')
      ? (state) => {
          states.push(state)
          return { gap: 31 }
        }
      : { gap: 31 },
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

const sources = [
  ['raw', RawRadioGroup],
  ['public', RadioGroup]
] as const

for (const [source, Group] of sources) {
  for (const kind of ['style-div', 'style-section', 'static', 'class', 'render'] as const) {
    it(`${source} Group preserves independent ${kind} presentation, state, native attributes and refs`, async (context) => {
      const states: RadioGroup.State[] = []
      const ref = createRef<HTMLDivElement>()
      const errors: string[] = []
      const screen = await render(
        <Field.Root disabled invalid>
          <Group
            ref={ref}
            aria-label="Delivery"
            title="Caller title"
            readOnly
            required
            defaultValue="email"
            {...presentationProps(kind, states)}
          >
            <Radio.Root value="email">Email</Radio.Root>
          </Group>
        </Field.Root>,
        { createRootOptions: { onCaughtError: (error) => errors.push(String(error)) } }
      )
      const group = screen.getByRole('radiogroup', { name: 'Delivery' }).element()
      expect(ref.current).toBe(group)
      expect(group.tagName).toBe(kind === 'render' || kind === 'style-section' ? 'SECTION' : 'DIV')
      expect(group.getAttribute('title')).toBe('Caller title')
      expect(getComputedStyle(group).gap).toBe('31px')
      if (kind !== 'static') {
        expect(states.length).toBeGreaterThan(0)
        for (const state of states)
          expect(state).toMatchObject({
            disabled: true,
            readOnly: true,
            required: true,
            valid: null
          })
      }
      if (kind === 'class') expect(group.classList.contains('caller-group')).toBe(true)
      expect(errors).toEqual([])
      // Test metadata is persisted by Vitest's JSON reporter; annotation bodies are not.
      Object.assign(context.task.meta, {
        radioGroupParity: {
          source,
          kind,
          states,
          errors,
          refMatches: ref.current === group,
          tag: group.tagName,
          gap: getComputedStyle(group).gap,
          bounds: group.getBoundingClientRect().toJSON()
        }
      })
      await screen.unmount()
      expect(ref.current).toBeNull()
    })
  }
}
