import '../../../fixtures/consumer/src/input-consumer.css'
import { createRef, useState, type CSSProperties } from 'react'
import { userEvent } from 'vitest/browser'
import { render } from 'vitest-browser-react'
import { Field } from '@base-ui/react/field'
import { Input } from '@cullenlabs/ui/input'
import { SidebarInput } from '@cullenlabs/ui/sidebar'
import '@cullenlabs/ui/styles.css'

// Exercise the public consumer boundary with real Base UI; computed styles prove cascade behavior.
describe('Input public contract', () => {
  it('evaluates Field state callbacks while retaining defaults, labels and descriptions', async () => {
    const screen = await render(
      <Field.Root>
        <Field.Label>Project name</Field.Label>
        <Input
          className={(state) => (state.focused ? 'consumer-input' : undefined)}
          style={(state) => ({ letterSpacing: state.filled ? '2px' : '1px' })}
        />
        <Field.Description>A name for your project</Field.Description>
      </Field.Root>
    )
    const input = screen.getByRole('textbox', { name: 'Project name' })
    expect(getComputedStyle(input.element()).height).toBe('36px')
    await expect.element(input).toHaveAccessibleDescription('A name for your project')
    await input.fill('Cullen')
    await expect.element(input).toHaveAttribute('data-focused')
    expect(getComputedStyle(input.element()).height).toBe('48px')
    expect(getComputedStyle(input.element()).letterSpacing).toBe('2px')
  })

  it('preserves controlled value changes, native handlers and upstream event details', async () => {
    const changes: string[] = []
    const reasons: string[] = []
    const nativeChange = vi.fn()
    function Example() {
      const [value, setValue] = useState('')
      return (
        <Input
          aria-label="Controlled"
          value={value}
          onChange={nativeChange}
          onValueChange={(next, details) => {
            changes.push(next)
            reasons.push(details.reason)
            expect(details.event).toBeInstanceOf(Event)
            setValue(next)
          }}
        />
      )
    }
    const screen = await render(<Example />)
    await screen.getByRole('textbox').fill('Hello')
    await expect.element(screen.getByRole('textbox')).toHaveValue('Hello')
    expect(changes).toEqual(['Hello'])
    expect(reasons).toEqual(['none'])
    expect(nativeChange).toHaveBeenCalledOnce()
  })

  it('forwards refs and both render forms without inserting structure or metadata', async () => {
    const ref = createRef<HTMLElement>()
    const screen = await render(
      <>
        <Input
          ref={ref}
          aria-label="Callback render"
          size={32}
          render={(props, state) => <input {...props} data-available={!state.disabled} />}
        />
        <Input aria-label="Element render" render={<input data-consumer="true" />} />
      </>
    )
    const input = screen.getByRole('textbox', { name: 'Callback render' })
    expect(ref.current).toBe(input.element())
    expect(screen.container.children).toHaveLength(2)
    await expect.element(input).toHaveAttribute('size', '32')
    await expect.element(input).toHaveAttribute('data-available', 'true')
    await expect.element(input).not.toHaveAttribute('data-slot')
    await expect
      .element(screen.getByRole('textbox', { name: 'Element render' }))
      .toHaveAttribute('data-consumer', 'true')
  })

  it('retains native form values, validation, disabled and file-input presentation', async () => {
    const screen = await render(
      <form aria-label="Profile">
        <Input
          aria-label="Email"
          name="email"
          type="email"
          required
          defaultValue="hello@example.com"
        />
        <Input aria-label="Password" name="password" type="password" defaultValue="secret" />
        <Input aria-label="Count" name="count" type="number" min={1} defaultValue={3} />
        <Input aria-label="Unavailable" name="unavailable" disabled defaultValue="omit" />
        <Input aria-label="Attachment" type="file" />
      </form>
    )
    const form = screen.getByRole('form').element() as HTMLFormElement
    expect(Object.fromEntries(new FormData(form))).toEqual({
      email: 'hello@example.com',
      password: 'secret',
      count: '3'
    })
    await expect.element(screen.getByLabelText('Unavailable')).toBeDisabled()
    await screen.getByLabelText('Email').fill('invalid')
    expect(form.checkValidity()).toBe(false)
    const fileStyle = getComputedStyle(
      screen.getByLabelText('Attachment').element(),
      '::file-selector-button'
    )
    expect(fileStyle.height).toBe('28px')
    expect(fileStyle.borderTopWidth).toBe('0px')
    expect(fileStyle.fontWeight).toBe('500')
  })

  it.each(['light', 'dark'])(
    'keeps defaults and state styling theme-aware in %s mode',
    async (theme) => {
      document.documentElement.classList.toggle('dark', theme === 'dark')
      const screen = await render(
        <>
          <span aria-label="Input token" style={{ borderColor: 'var(--input)' }} />
          <Input aria-label="Default" />
          <Input aria-label="Disabled" disabled />
          <Field.Root invalid>
            <Field.Label>Invalid field</Field.Label>
            <Input />
          </Field.Root>
        </>
      )
      const input = screen.getByLabelText('Default')
      const tokens = getComputedStyle(document.documentElement)
      expect(getComputedStyle(input.element()).height).toBe('36px')
      expect(getComputedStyle(input.element()).borderTopColor).toBe(
        getComputedStyle(screen.getByLabelText('Input token').element()).borderTopColor
      )
      await userEvent.tab()
      await expect.element(input).toHaveFocus()
      await vi.waitFor(() =>
        expect(getComputedStyle(input.element()).borderTopColor).toBe(
          tokens.getPropertyValue('--ring').trim()
        )
      )
      expect(getComputedStyle(input.element()).boxShadow).not.toBe('none')
      expect(getComputedStyle(screen.getByLabelText('Disabled').element()).opacity).toBe('0.5')
      const invalid = screen.getByLabelText('Invalid field')
      await expect.element(invalid).toHaveAttribute('aria-invalid', 'true')
      expect(getComputedStyle(invalid.element()).boxShadow).not.toBe('none')
      expect(getComputedStyle(invalid.element()).borderTopColor).not.toBe(
        tokens.getPropertyValue('--input').trim()
      )
    }
  )

  it.each(['light', 'dark'])(
    'allows earlier CSS, inline styles and scoped tokens above all states in %s mode',
    async (theme) => {
      document.documentElement.classList.toggle('dark', theme === 'dark')
      const tokens: CSSProperties & { '--input': string } = { '--input': 'rgb(100, 20, 30)' }
      const screen = await render(
        <>
          <Input aria-label="Consumer" className="consumer-input" aria-invalid="true" />
          <Input aria-label="Disabled consumer" className="consumer-input" disabled />
          <Input aria-label="Inline" style={{ height: 61 }} />
          <div style={tokens}>
            <Input aria-label="Scoped" />
          </div>
        </>
      )
      const input = screen.getByLabelText('Consumer', { exact: true })
      await input.click()
      const styles = getComputedStyle(input.element())
      await vi.waitFor(() => expect(styles.borderTopColor).toBe('rgb(20, 80, 120)'))
      expect(styles.backgroundColor).toBe('rgb(12, 34, 56)')
      expect(styles.color).toBe('rgb(240, 230, 220)')
      expect(styles.height).toBe('48px')
      expect(styles.paddingLeft).toBe('19px')
      expect(styles.fontSize).toBe('18px')
      expect(styles.borderRadius).toBe('3px')
      expect(styles.boxShadow).toBe('none')
      expect(getComputedStyle(screen.getByLabelText('Disabled consumer').element()).opacity).toBe(
        '0.8'
      )
      expect(getComputedStyle(screen.getByLabelText('Inline').element()).height).toBe('61px')
      expect(getComputedStyle(screen.getByLabelText('Scoped').element()).borderTopColor).toBe(
        'rgb(100, 20, 30)'
      )
    }
  )

  it('preserves SidebarInput composition styles and supports consumer callbacks', async () => {
    const screen = await render(
      <SidebarInput
        aria-label="Sidebar search"
        disabled
        className={(state) => (state.disabled ? 'consumer-input' : undefined)}
      />
    )
    const input = screen.getByLabelText('Sidebar search')
    await expect.element(input).toHaveAttribute('data-sidebar', 'input')
    await expect.element(input).toHaveClass('consumer-input')
    expect(getComputedStyle(input.element()).height).toBe('32px')
    expect(getComputedStyle(input.element()).boxShadow).toBe('none')
  })
})
