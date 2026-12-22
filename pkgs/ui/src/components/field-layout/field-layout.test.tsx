import { createRef } from 'react'
import { render } from 'vitest-browser-react'
import {
  Field as FieldLayout,
  FieldSet,
  FieldLegend,
  FieldGroup,
  FieldContent,
  FieldLabel,
  FieldTitle,
  FieldDescription,
  FieldSeparator,
  FieldError
} from '@cullenlabs/ui/field-layout'
import '@cullenlabs/ui/styles.css'

// Native layout remains a separate public API, not a behaviorful group of registered controls.
describe('Preserved Field layout helpers', () => {
  it('retains native grouping, explicit labels, content, legend choices and separator layout', async () => {
    const ref = createRef<HTMLDivElement>()
    const screen = await render(
      <FieldSet>
        <FieldLegend>Delivery details</FieldLegend>
        <FieldGroup>
          <FieldLayout ref={ref} orientation="horizontal" data-disabled="true">
            <FieldLabel htmlFor="layout-name">Name</FieldLabel>
            <FieldContent>
              <input id="layout-name" defaultValue="Cullen" />
              <FieldDescription>Used on packages.</FieldDescription>
            </FieldContent>
          </FieldLayout>
          <FieldSeparator>Or collect</FieldSeparator>
          <FieldLayout>
            <FieldTitle>Collection</FieldTitle>
            <input aria-label="Day" />
            <input aria-label="Time" />
          </FieldLayout>
        </FieldGroup>
        <FieldLegend variant="label">Optional notes</FieldLegend>
      </FieldSet>
    )
    await expect.element(screen.getByRole('group', { name: 'Delivery details' })).toBeVisible()
    await screen.getByText('Name', { exact: true }).click()
    await expect.element(screen.getByLabelText('Name')).toHaveFocus()
    expect(ref.current).toHaveAttribute('role', 'group')
    expect(ref.current).toHaveAttribute('data-slot', 'field')
    expect(ref.current).toHaveAttribute('data-orientation', 'horizontal')
    expect(getComputedStyle(ref.current!).flexDirection).toBe('row')
    expect(getComputedStyle(screen.getByText('Name', { exact: true }).element()).opacity).toBe(
      '0.5'
    )
    expect(getComputedStyle(screen.getByText('Optional notes').element()).fontSize).toBe('14px')
    expect(screen.container.querySelectorAll('input')).toHaveLength(3)
    expect(getComputedStyle(screen.getByRole('separator').element()).position).toBe('absolute')
    await expect.element(screen.getByText('Or collect')).toBeVisible()
    await expect.element(screen.getByLabelText('Day')).not.toHaveAttribute('aria-labelledby')
    await expect.element(screen.getByLabelText('Time')).not.toHaveAttribute('aria-describedby')
  })

  it('preserves error deduplication, explicit child priority and empty omission', async () => {
    const screen = await render(
      <>
        <FieldError errors={[{ message: 'Required.' }, { message: 'Required.' }]} />
        <FieldError
          errors={[
            undefined,
            { message: 'Too long.' },
            { message: 'Wrong format.' },
            { message: 'Too long.' }
          ]}
        />
        <FieldError errors={[{ message: 'Ignored.' }]}>
          <strong>Caller error.</strong>
        </FieldError>
        <FieldError errors={[]} />
        <FieldError />
      </>
    )
    expect(screen.getByRole('alert').elements()).toHaveLength(3)
    expect(screen.getByText('Required.', { exact: true }).elements()).toHaveLength(1)
    expect(
      screen
        .getByRole('listitem')
        .elements()
        .map((item) => item.textContent)
    ).toEqual(['Too long.', 'Wrong format.'])
    expect(screen.getByText('Caller error.').element().tagName).toBe('STRONG')
    await expect.element(screen.getByText('Ignored.')).not.toBeInTheDocument()
  })
})
