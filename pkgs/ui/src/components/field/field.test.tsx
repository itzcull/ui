import '../../../fixtures/consumer/src/field-consumer.css'
import { createRef, useState, type CSSProperties } from 'react'
import { userEvent } from 'vitest/browser'
import { render } from 'vitest-browser-react'
import { Form } from '@cullenlabs/ui/form'
import { Checkbox } from '@cullenlabs/ui/checkbox'
import { CheckboxGroup } from '@cullenlabs/ui/checkbox-group'
import * as FieldModule from '@cullenlabs/ui/field'
import { Field } from '@cullenlabs/ui/field'
import { Input } from '@cullenlabs/ui/input'
import { FieldGroup } from '@cullenlabs/ui/field-layout'
import '@cullenlabs/ui/styles.css'

// Public composition is the promise: real controls/forms establish associations and validation.
describe('Field public contract', () => {
  it('exports exactly seven runtime parts and injects no native layout metadata, role or content', async () => {
    expect(Object.keys(FieldModule)).toEqual(['Field'])
    expect(Object.keys(Field).sort()).toEqual([
      'Control',
      'Description',
      'Error',
      'Item',
      'Label',
      'Root',
      'Validity'
    ])
    const screen = await render(
      <Field.Root>
        <Input aria-label="Project" />
      </Field.Root>
    )
    expect(screen.container.firstElementChild).not.toHaveAttribute('data-slot')
    expect(screen.container.firstElementChild).not.toHaveAttribute('role')
    expect(screen.container.firstElementChild?.children).toHaveLength(1)
  })

  it.each(['Control', 'Input'] as const)(
    'associates labels, descriptions and caller errors with %s without duplicate controls',
    async (kind) => {
      const Control = kind === 'Control' ? Field.Control : Input
      const screen = await render(
        <Field.Root invalid>
          <Field.Label>Project</Field.Label>
          <Control />
          <Field.Description>Choose a unique name.</Field.Description>
          <Field.Error match>Already taken.</Field.Error>
        </Field.Root>
      )
      const control = screen.getByRole('textbox', { name: 'Project' })
      await expect
        .element(control)
        .toHaveAccessibleDescription('Choose a unique name. Already taken.')
      await expect.element(control).toHaveAttribute('aria-invalid', 'true')
      await screen.getByText('Project', { exact: true }).click()
      await expect.element(control).toHaveFocus()
      expect(screen.container.querySelectorAll('input')).toHaveLength(1)
      expect(screen.container.querySelectorAll('[data-slot]')).toHaveLength(0)
    }
  )

  it('keeps uncontrolled values, native form names, disabled precedence and live Field state', async () => {
    const root = createRef<HTMLDivElement>()
    const screen = await render(
      <form aria-label="Details">
        <Field.Root
          ref={root}
          name="project"
          className={(s) => (s.dirty ? 'dirty-root' : undefined)}
        >
          <Field.Label>Project</Field.Label>
          <Field.Control defaultValue="Initial" name="ignored" />
        </Field.Root>
        <Field.Root disabled name="disabled">
          <Field.Label>Unavailable</Field.Label>
          <Field.Control disabled={false} defaultValue="omit" />
        </Field.Root>
        <button>Submit</button>
      </form>
    )
    const control = screen.getByRole('textbox', { name: 'Project' })
    await expect.poll(() => root.current?.hasAttribute('data-filled')).toBe(true)
    expect(root.current).not.toHaveAttribute('data-dirty')
    expect(root.current).not.toHaveAttribute('data-touched')
    await control.fill('Updated')
    expect(root.current).toHaveAttribute('data-focused')
    expect(root.current).toHaveAttribute('data-dirty')
    expect(root.current).toHaveClass('dirty-root')
    await userEvent.tab()
    expect(root.current).toHaveAttribute('data-touched')
    expect(root.current).not.toHaveAttribute('data-focused')
    await expect.element(screen.getByLabelText('Unavailable')).toBeDisabled()
    const form = screen.getByRole('form').element()
    if (!(form instanceof HTMLFormElement)) throw new Error('Expected native form')
    expect(Object.fromEntries(new FormData(form))).toEqual({ project: 'Updated' })
    await control.fill('')
    expect(root.current).not.toHaveAttribute('data-filled')
  })

  it('forwards controlled updates, event details, callback refs, render and state styles', async () => {
    const refs = {
      root: createRef<HTMLDivElement>(),
      label: createRef<HTMLElement>(),
      control: createRef<HTMLElement>(),
      description: createRef<HTMLParagraphElement>(),
      error: createRef<HTMLDivElement>()
    }
    const changes: string[] = []
    function Example() {
      const [value, setValue] = useState('Before')
      return (
        <Field.Root
          ref={refs.root}
          dirty
          touched
          invalid
          style={(state) => ({ gap: state.touched ? 9 : 0 })}
          render={(props) => <section {...props} />}
        >
          <Field.Label
            ref={refs.label}
            nativeLabel={false}
            className={(state) => (state.dirty ? 'consumer-field-label' : undefined)}
            style={(state) => ({ letterSpacing: state.touched ? 3 : 0 })}
            render={<span />}
          >
            Custom label
          </Field.Label>
          <Field.Control
            value={value}
            ref={(element) => {
              refs.control.current = element
            }}
            onValueChange={(next, details) => {
              expect(details.reason).toBe('none')
              expect(details.event).toBeInstanceOf(Event)
              changes.push(next)
              setValue(next)
            }}
            className={(s) => (s.focused ? 'consumer-field-control' : undefined)}
            style={(s) => ({ letterSpacing: s.filled ? 2 : 1 })}
            render={(props, state) => <input {...props} data-caller-dirty={state.dirty} />}
          />
          <Field.Description
            ref={refs.description}
            className={(state) => (state.dirty ? 'consumer-field-description' : undefined)}
            style={(state) => ({ padding: state.touched ? 4 : 0 })}
            render={(props) => <p {...props} />}
          >
            Description
          </Field.Description>
          <Field.Error
            ref={refs.error}
            match
            className={(s) => (s.valid === false ? 'consumer-field-error' : undefined)}
            style={(s) => ({ padding: s.touched ? 3 : 0 })}
            render={(props) => <div {...props} />}
          >
            <strong>Caller message</strong>
          </Field.Error>
        </Field.Root>
      )
    }
    const screen = await render(<Example />)
    const control = screen.getByRole('textbox', { name: 'Custom label' })
    await screen.getByText('Custom label').click()
    await expect.element(control).toHaveFocus()
    await control.fill('After')
    await expect.element(control).toHaveValue('After')
    expect(changes).toEqual(['After'])
    expect(refs.root.current?.tagName).toBe('SECTION')
    expect(refs.label.current?.tagName).toBe('SPAN')
    expect(refs.control.current).toBe(control.element())
    expect(refs.description.current?.textContent).toBe('Description')
    expect(refs.error.current?.querySelector('strong')?.textContent).toBe('Caller message')
    expect(getComputedStyle(control.element()).height).toBe('48px')
    expect(getComputedStyle(control.element()).letterSpacing).toBe('2px')
    expect(refs.control.current).toHaveAttribute('data-caller-dirty', 'true')
    expect(getComputedStyle(refs.error.current!).padding).toBe('3px')
    expect(getComputedStyle(refs.root.current!).gap).toBe('9px')
    expect(getComputedStyle(refs.label.current!).fontSize).toBe('18px')
    expect(getComputedStyle(refs.label.current!).letterSpacing).toBe('3px')
    expect(getComputedStyle(refs.description.current!).color).toBe('rgb(45, 67, 89)')
    expect(getComputedStyle(refs.description.current!).padding).toBe('4px')
  })

  it('lets a native focus handler prevent the Base UI focus update independently', async () => {
    const screen = await render(
      <>
        <Field.Root>
          <Field.Label>Permitted</Field.Label>
          <Field.Control />
        </Field.Root>
        <Field.Root>
          <Field.Label>Prevented</Field.Label>
          <Field.Control onFocus={(event) => event.preventBaseUIHandler()} />
        </Field.Root>
      </>
    )
    const permitted = screen.getByLabelText('Permitted')
    const prevented = screen.getByLabelText('Prevented')
    await permitted.click()
    await expect.element(permitted).toHaveAttribute('data-focused')
    await prevented.click()
    await expect.element(prevented).toHaveFocus()
    await expect.element(prevented).not.toHaveAttribute('data-focused')
    await permitted.click()
    await expect.element(permitted).toHaveAttribute('data-focused')
  })

  it('validates native constraints on blur and matches specific errors', async () => {
    const screen = await render(
      <Field.Root validationMode="onBlur">
        <Field.Label>Email</Field.Label>
        <Field.Control type="email" required />
        <Field.Error match="typeMismatch">Enter an email address.</Field.Error>
        <Field.Error match="valueMissing">Email is required.</Field.Error>
        <Field.Validity>
          {({ validity, value }) => <output>{`${validity.valid}:${String(value)}`}</output>}
        </Field.Validity>
        <button>Outside control</button>
      </Field.Root>
    )
    const email = screen.getByLabelText('Email', { exact: true })
    await email.fill('invalid')
    await expect.element(screen.getByText('Enter an email address.')).not.toBeInTheDocument()
    await userEvent.tab()
    await expect.element(email).toHaveAccessibleDescription('Enter an email address.')
    await expect.element(screen.getByText('false:invalid')).toBeVisible()
    await email.fill('')
    await userEvent.tab()
    await expect.element(email).toHaveAccessibleDescription('Email is required.')
    await email.fill('hello@example.com')
    await userEvent.tab()
    await expect.element(email).not.toHaveAttribute('aria-invalid')
    await expect.element(screen.getByText('true:hello@example.com')).toBeVisible()
  })

  it('preserves debounced custom validation, upstream multiple messages and Validity render children', async () => {
    const screen = await render(
      <Field.Root
        validationMode="onChange"
        validationDebounceTime={150}
        validate={async (value) =>
          value === 'taken' ? ['Name is taken.', 'Choose another.'] : null
        }
      >
        <Field.Label>Username</Field.Label>
        <Field.Control defaultValue="initial" />
        <Field.Error />
        <Field.Validity>
          {({ errors, initialValue, value, validity }) => (
            <output aria-label="Validity">
              {JSON.stringify({ errors, initialValue, value, valid: validity.valid })}
            </output>
          )}
        </Field.Validity>
      </Field.Root>
    )
    const input = screen.getByLabelText('Username')
    await input.fill('taken')
    await expect
      .element(screen.getByText('Name is taken.', { exact: true }))
      .not.toBeInTheDocument()
    await expect
      .element(screen.getByRole('list'))
      .toHaveTextContent('Name is taken.Choose another.')
    await expect.element(input).toHaveAccessibleDescription('Name is taken. Choose another.')
    await expect
      .element(screen.getByLabelText('Validity'))
      .toHaveTextContent('"errors":["Name is taken.","Choose another."]')
    await expect
      .element(screen.getByLabelText('Validity'))
      .toHaveTextContent('"initialValue":"initial"')
    await input.fill('available')
    await expect.element(screen.getByRole('list')).not.toBeInTheDocument()
    await expect.element(screen.getByLabelText('Validity')).toHaveTextContent('"valid":true')
  })

  it('retains onSubmit defaults and revalidation using the installed Form collaborator', async () => {
    const screen = await render(
      <Form onSubmit={(event) => event.preventDefault()}>
        <Field.Root
          name="account"
          validate={(value, values) =>
            value === 'taken' && values['account'] === 'taken' ? 'Account is taken.' : null
          }
        >
          <Field.Label>Account</Field.Label>
          <Field.Control />
          <Field.Error />
        </Field.Root>
        <button type="submit">Save account</button>
      </Form>
    )
    const input = screen.getByLabelText('Account', { exact: true })
    await input.fill('taken')
    await userEvent.tab()
    await expect.element(screen.getByText('Account is taken.')).not.toBeInTheDocument()
    await screen.getByRole('button', { name: 'Save account' }).click()
    await expect.element(input).toHaveAccessibleDescription('Account is taken.')
    await input.fill('available')
    await expect.element(input).not.toHaveAttribute('aria-invalid')
  })

  it('exposes imperative validation without supplying a wrapper validation policy', async () => {
    const actions = createRef<Field.Root.Actions>()
    const screen = await render(
      <>
        <Field.Root actionsRef={actions}>
          <Field.Label>Required project</Field.Label>
          <Field.Control required />
          <Field.Error match="valueMissing">A project is required.</Field.Error>
        </Field.Root>
        <button onClick={() => actions.current?.validate()}>Validate</button>
      </>
    )
    await expect.element(screen.getByText('A project is required.')).not.toBeInTheDocument()
    await screen.getByRole('button', { name: 'Validate' }).click()
    await expect
      .element(screen.getByLabelText('Required project'))
      .toHaveAccessibleDescription('A project is required.')
  })

  it('isolates Item labels and descriptions for checkbox choices and forwards item disabled semantics', async () => {
    const ref = createRef<HTMLDivElement>()
    const screen = await render(
      <Field.Root name="notifications">
        <CheckboxGroup>
          <Field.Item
            ref={ref}
            render={<section />}
            className={(s) => (s.filled ? 'filled-item' : undefined)}
          >
            <Field.Label>Email updates</Field.Label>
            <Checkbox.Root value="email" />
            <Field.Description>Weekly news</Field.Description>
          </Field.Item>
          <Field.Item disabled>
            <Field.Label>Text updates</Field.Label>
            <Checkbox.Root value="text" />
            <Field.Description>Unavailable channel</Field.Description>
          </Field.Item>
        </CheckboxGroup>
      </Field.Root>
    )
    const email = screen.getByRole('checkbox', { name: 'Email updates' })
    const text = screen.getByRole('checkbox', { name: 'Text updates' })
    await expect.element(email).toHaveAccessibleDescription('Weekly news')
    await expect.element(text).toHaveAccessibleDescription('Unavailable channel')
    await expect.element(text).toHaveAttribute('aria-disabled', 'true')
    await screen.getByText('Email updates').click()
    await expect.element(email).toBeChecked()
    await expect.element(text).not.toBeChecked()
    expect(ref.current?.tagName).toBe('SECTION')
  })

  it.each(['light', 'dark'])(
    'keeps orientations, native hidden and caller styling authoritative in %s mode',
    async (theme) => {
      document.documentElement.classList.toggle('dark', theme === 'dark')
      try {
        const scope: CSSProperties & { '--destructive': string; '--muted-foreground': string } = {
          '--destructive': 'rgb(100, 20, 30)',
          '--muted-foreground': 'rgb(30, 40, 50)'
        }
        const screen = await render(
          <>
            <Field.Root aria-label="Default root">
              <Field.Label>Default label</Field.Label>
              <Field.Control />
              <Field.Description>Default description</Field.Description>
            </Field.Root>
            <Field.Root orientation="horizontal" aria-label="Horizontal">
              <Field.Label>Row</Field.Label>
              <Field.Control />
              <Field.Root aria-label="Nested">
                <Field.Label>Nested field</Field.Label>
                <Field.Control />
              </Field.Root>
            </Field.Root>
            <FieldGroup style={{ width: 800 }}>
              <Field.Root orientation="responsive" aria-label="Wide">
                <Field.Label>Wide field</Field.Label>
                <Field.Control />
              </Field.Root>
            </FieldGroup>
            <FieldGroup style={{ width: 400 }}>
              <Field.Root orientation="responsive" aria-label="Narrow">
                <Field.Label>Narrow field</Field.Label>
                <Field.Control />
              </Field.Root>
            </FieldGroup>
            <Field.Root invalid className="consumer-field-root" aria-label="Override">
              <Field.Label className="consumer-field-label">Override label</Field.Label>
              <Field.Control className="consumer-field-control" />
              <Field.Description className="consumer-field-description">
                Override description
              </Field.Description>
              <Field.Error match className="consumer-field-error">
                Override error
              </Field.Error>
            </Field.Root>
            <Field.Root invalid disabled aria-label="Disabled invalid field">
              <Field.Label className="consumer-field-label">Disabled override label</Field.Label>
              <Field.Control />
            </Field.Root>
            <div style={scope}>
              <Field.Root invalid aria-label="Scoped">
                <Field.Label>Scoped label</Field.Label>
                <Field.Control />
                <Field.Description>Scoped description</Field.Description>
                <Field.Error match>Scoped error</Field.Error>
              </Field.Root>
            </div>
            <Field.Root hidden aria-label="Hidden">
              <Field.Label>Hidden field</Field.Label>
              <Field.Control />
            </Field.Root>
            <Field.Root style={{ gap: 23, flexDirection: 'row' }} aria-label="Inline">
              <Field.Label style={{ fontSize: 21 }}>Inline label</Field.Label>
              <Field.Control />
            </Field.Root>
          </>
        )
        const css = (name: string) =>
          getComputedStyle(screen.getByLabelText(name, { exact: true }).element())
        expect(css('Default root').flexDirection).toBe('column')
        expect(css('Default root').gap).toBe('12px')
        expect(
          getComputedStyle(screen.getByText('Default label', { exact: true }).element()).fontSize
        ).toBe('14px')
        expect(css('Horizontal').flexDirection).toBe('row')
        expect(css('Nested').flexDirection).toBe('column')
        expect(css('Wide').flexDirection).toBe('row')
        expect(css('Narrow').flexDirection).toBe('column')
        expect(css('Hidden').display).toBe('none')
        expect(css('Override').gap).toBe('19px')
        expect(css('Override').color).toBe('rgb(78, 90, 12)')
        await expect
          .element(screen.getByLabelText('Disabled invalid field'))
          .not.toHaveAttribute('data-invalid')
        expect(
          getComputedStyle(screen.getByText('Disabled override label').element()).opacity
        ).toBe('0.8')
        expect(getComputedStyle(screen.getByText('Override description').element()).color).toBe(
          'rgb(45, 67, 89)'
        )
        expect(getComputedStyle(screen.getByText('Override error').element()).color).toBe(
          'rgb(123, 45, 67)'
        )
        expect(css('Scoped').color).toBe('rgb(100, 20, 30)')
        expect(getComputedStyle(screen.getByText('Scoped description').element()).color).toBe(
          'rgb(30, 40, 50)'
        )
        expect(getComputedStyle(screen.getByText('Scoped error').element()).color).toBe(
          'rgb(100, 20, 30)'
        )
        expect(css('Inline').gap).toBe('23px')
        expect(css('Inline').flexDirection).toBe('row')
      } finally {
        document.documentElement.classList.remove('dark')
      }
    }
  )
})
