import { createRef } from 'react'
import { page, userEvent } from 'vitest/browser'
import { render } from 'vitest-browser-react'
import { RadioGroup } from '@base-ui/react/radio-group'
import { Radio } from '@cullenlabs/ui/radio'
import '@cullenlabs/ui/styles.css'

// Real public parts and the installed group exercise user-visible selection,
// form values and pointer delivery, not generated recipe names or SDK mocks.
it('delivers pointer events to caller Indicator content without losing the enlarged Root target', async () => {
  let activations = 0
  await render(
    <RadioGroup defaultValue="one" style={{ margin: 40 }}>
      <Radio.Root value="one" aria-label="Selected choice">
        <Radio.Indicator data-testid="mark" onClick={() => activations++}>
          <span aria-hidden="true">●</span>
        </Radio.Indicator>
      </Radio.Root>
    </RadioGroup>
  )
  const mark = page.getByTestId('mark')
  const bounds = mark.element().getBoundingClientRect()
  const target = document.elementFromPoint(
    bounds.left + bounds.width / 2,
    bounds.top + bounds.height / 2
  )
  expect(target && mark.element().contains(target)).toBe(true)
  await mark.click()
  expect(activations).toBe(1)
  const root = page.getByRole('radio', { name: 'Selected choice' })
  const rootBounds = root.element().getBoundingClientRect()
  expect(
    document.elementFromPoint(rootBounds.left - 6, rootBounds.top + rootBounds.height / 2)
  ).toBe(root.element())
  await expect.element(root).toBeChecked()
})

it('forwards refs, render, class callbacks and Indicator styles independently of Root callback styles', async () => {
  const root = createRef<HTMLSpanElement>()
  const input = createRef<HTMLInputElement>()
  const indicator = createRef<HTMLSpanElement>()
  await render(
    <RadioGroup defaultValue="one" style={{ display: 'grid', gap: 40 }}>
      <Radio.Root
        value="one"
        aria-label="Custom"
        ref={root}
        inputRef={input}
        nativeButton
        render={<button />}
        style={{ width: 40 }}
        className={(state) => `choice-${state.checked}`}
      >
        <Radio.Indicator
          ref={indicator}
          keepMounted
          style={(state) => ({ color: state.checked ? 'rgb(1, 2, 3)' : 'rgb(4, 5, 6)' })}
          render={(props, state) => <em {...props} data-checked-value={state.checked} />}
        >
          Caller mark
        </Radio.Indicator>
      </Radio.Root>
      <Radio.Root value="two" aria-label="Other" />
    </RadioGroup>
  )
  expect(root.current?.tagName).toBe('BUTTON')
  expect(input.current?.type).toBe('radio')
  expect(indicator.current?.tagName).toBe('EM')
  const custom = page.getByRole('radio', { name: 'Custom' })
  const mark = page.getByText('Caller mark')
  expect(getComputedStyle(custom.element()).width).toBe('40px')
  expect(getComputedStyle(mark.element()).color).toBe('rgb(1, 2, 3)')
  await page.getByRole('radio', { name: 'Other' }).click()
  await expect.element(custom).toHaveClass('choice-false')
  await expect.element(mark).not.toBeVisible()
  expect(indicator.current).not.toBeNull()
  expect(getComputedStyle(mark.element()).color).toBe('rgb(4, 5, 6)')
  await custom.click()
  await expect.element(mark).toBeVisible()
  expect(input.current?.checked).toBe(true)
})

for (const nativeButton of [false, true]) {
  it(`selects an initially unselected ${nativeButton ? 'button' : 'span'} choice with Space and submits its value`, async () => {
    const form = createRef<HTMLFormElement>()
    await render(
      <form ref={form}>
        <RadioGroup name="delivery">
          <Radio.Root
            value="email"
            aria-label="Email"
            nativeButton={nativeButton}
            render={nativeButton ? <button /> : undefined}
          />
          <Radio.Root
            value="sms"
            aria-label="SMS"
            nativeButton={nativeButton}
            render={nativeButton ? <button /> : undefined}
          />
        </RadioGroup>
      </form>
    )
    const email = page.getByRole('radio', { name: 'Email' })
    await expect.element(email).not.toBeChecked()
    await userEvent.tab()
    await expect.element(email).toHaveFocus()
    await userEvent.keyboard('[Space]')
    await expect.element(email).toBeChecked()
    expect(form.current && new FormData(form.current).getAll('delivery')).toEqual(['email'])
  })
}

it('allows callers to veto selection while a separate choice remains selectable', async () => {
  await render(
    <RadioGroup defaultValue="original" style={{ display: 'grid', gap: 40 }}>
      <Radio.Root value="original" aria-label="Original" />
      <Radio.Root
        value="vetoed"
        aria-label="Vetoed"
        onClick={(event) => event.preventBaseUIHandler()}
      />
      <Radio.Root value="allowed" aria-label="Allowed" />
    </RadioGroup>
  )
  await page.getByRole('radio', { name: 'Vetoed' }).click()
  await expect.element(page.getByRole('radio', { name: 'Original' })).toBeChecked()
  await expect.element(page.getByRole('radio', { name: 'Vetoed' })).not.toBeChecked()
  await page.getByRole('radio', { name: 'Allowed' }).click()
  await expect.element(page.getByRole('radio', { name: 'Allowed' })).toBeChecked()
})
