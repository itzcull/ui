import { createRef } from 'react'
import { render } from 'vitest-browser-react'
import { Radio } from '@base-ui/react/radio'
import { RadioGroup, RadioGroupItem } from '@cullenlabs/ui/radio-group'
import { Field } from '@cullenlabs/ui/field'
import '@cullenlabs/ui/styles.css'

it.each(['light', 'dark'])(
  'allows earlier consumer CSS, inline styles and inherited tokens in %s',
  async (theme) => {
    const wasDark = document.documentElement.classList.contains('dark')
    document.documentElement.classList.toggle('dark', theme === 'dark')
    try {
      const screen = await render(
        <>
          <style>{`.group-presentation { --foreground: rgb(20, 60, 100); color: var(--foreground); font-family: monospace; } .group-extension { gap: 24px; padding: 11px; box-sizing: border-box; }`}</style>
          <div className="group-presentation" style={{ width: 280 }}>
            <RadioGroup aria-label="Extended" className="group-extension" style={{ gap: 28 }}>
              <Radio.Root value="email">Email</Radio.Root>
            </RadioGroup>
            <RadioGroup aria-label="Hidden" hidden />
          </div>
        </>
      )
      const group = screen.getByRole('radiogroup', { name: 'Extended' }).element()
      const style = getComputedStyle(group)
      expect(style.display).toBe('grid')
      expect(style.gap).toBe('28px')
      expect(style.padding).toBe('11px')
      expect(style.fontFamily).toBe('monospace')
      expect(style.color).toBe('rgb(20, 60, 100)')
      expect(group.getBoundingClientRect().width).toBe(280)
      const hidden = screen.container.querySelector('[hidden]')!
      expect(getComputedStyle(hidden).display).toBe('none')
      expect(hidden.getBoundingClientRect().height).toBe(0)
    } finally {
      document.documentElement.classList.toggle('dark', wasDark)
    }
  }
)

it('provides the composed radio item used by application forms', async () => {
  const screen = await render(
    <RadioGroup aria-label="Delivery" defaultValue="email">
      <RadioGroupItem value="email" aria-label="Email" />
    </RadioGroup>
  )
  const item = screen.getByRole('radio', { name: 'Email' })
  await expect.element(item).toHaveAttribute('data-slot', 'radio-group-item')
  const indicator = item.element().querySelector('[data-slot="radio-group-indicator"]')
  expect(indicator).not.toBeNull()
  const dot = indicator?.querySelector('span')
  expect(getComputedStyle(dot!).width).toBe('8px')
})

it('reports enabled invalid state through live caller class and style callbacks', async () => {
  const states: RadioGroup.State[] = []
  const screen = await render(
    <Field.Root invalid>
      <RadioGroup
        aria-label="Invalid delivery"
        className={(state) => (state.valid === false ? 'caller-invalid' : undefined)}
        style={(state) => {
          states.push(state)
          return { padding: state.valid === false ? 17 : 0 }
        }}
      >
        <Radio.Root value="email">Email</Radio.Root>
      </RadioGroup>
    </Field.Root>
  )
  const group = screen.getByRole('radiogroup', { name: 'Invalid delivery' })
  await expect.element(group).toHaveClass('caller-invalid')
  expect(getComputedStyle(group.element()).padding).toBe('17px')
  expect(states.at(-1)).toMatchObject({ valid: false, disabled: false })
})

it('submits through an explicitly associated form outside the group and exposes its selected input', async () => {
  const form = createRef<HTMLFormElement>()
  const input = createRef<HTMLInputElement>()
  const screen = await render(
    <>
      <form id="remote-delivery" ref={form} />
      <RadioGroup form="remote-delivery" name="delivery" defaultValue="email" inputRef={input}>
        <Radio.Root value="email">Email</Radio.Root>
        <Radio.Root value="text">Text</Radio.Root>
      </RadioGroup>
    </>
  )
  expect(new FormData(form.current!).get('delivery')).toBe('email')
  await screen.getByRole('radio', { name: 'Text' }).click()
  expect(new FormData(form.current!).get('delivery')).toBe('text')
  expect(input.current?.form).toBe(form.current)
  expect(input.current?.value).toBe('text')
})
