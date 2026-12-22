import { RadioGroup } from '@base-ui/react/radio-group'
import { Field } from '@cullenlabs/ui/field'
import { Radio } from '@cullenlabs/ui/radio'
import { themeVars } from '@cullenlabs/ui/theme'
import { render } from 'vitest-browser-react'
import '@cullenlabs/ui/styles.css'

// Consumers need selection and error feedback together, not a particular selector order.
it('keeps invalid selections primary while retaining error rings in light and dark themes', async () => {
  const screen = await render(
    <>
      {['light', 'dark'].map((theme) => (
        <section key={theme} className={theme === 'dark' ? 'dark' : undefined}>
          <Field.Root invalid>
            <RadioGroup defaultValue="selected" style={{ display: 'grid', gap: 40 }}>
              <Radio.Root value="selected" aria-label={`${theme} selected`} />
              <Radio.Root value="other" aria-label={`${theme} unchecked`} />
            </RadioGroup>
          </Field.Root>
          <span
            data-testid={`${theme}-primary`}
            style={{ border: `1px solid ${themeVars.color.primary}` }}
          />
          <span
            data-testid={`${theme}-error`}
            style={{
              border: `1px solid ${
                theme === 'dark'
                  ? `color-mix(in oklab, ${themeVars.color.destructive} 50%, transparent)`
                  : themeVars.color.destructive
              }`,
              boxShadow: `0 0 0 3px color-mix(in oklab, ${themeVars.color.destructive} ${theme === 'dark' ? 40 : 20}%, transparent)`
            }}
          />
        </section>
      ))}
    </>
  )

  for (const theme of ['light', 'dark']) {
    const selected = screen.getByRole('radio', { name: `${theme} selected` })
    const unchecked = screen.getByRole('radio', { name: `${theme} unchecked` })
    for (const [radio, checked] of [
      [selected, true],
      [unchecked, false]
    ] as const) {
      await expect.element(radio).toBeVisible()
      await expect.element(radio).toHaveAttribute('aria-checked', String(checked))
      await expect.element(radio).toHaveAttribute('aria-invalid', 'true')
      await expect.element(radio).toHaveAttribute('data-invalid')
      const input = radio.element().nextElementSibling
      expect(input).toBeInstanceOf(HTMLInputElement)
      if (!(input instanceof HTMLInputElement)) throw new Error('Missing native radio input')
      expect(input.type).toBe('radio')
      expect(input.checked).toBe(checked)
      const style = getComputedStyle(radio.element())
      expect(style.borderTopStyle).toBe('solid')
      expect(style.borderTopWidth).toBe('1px')
    }

    const selectedStyle = getComputedStyle(selected.element())
    const uncheckedStyle = getComputedStyle(unchecked.element())
    const primaryStyle = getComputedStyle(screen.getByTestId(`${theme}-primary`).element())
    const errorStyle = getComputedStyle(screen.getByTestId(`${theme}-error`).element())
    expect(errorStyle.boxShadow).not.toBe('none')
    expect(errorStyle.borderTopColor).not.toBe(primaryStyle.borderTopColor)
    expect(uncheckedStyle.borderTopColor, `${theme} unchecked invalid border`).toBe(
      errorStyle.borderTopColor
    )
    expect(uncheckedStyle.boxShadow, `${theme} unchecked invalid ring`).toBe(errorStyle.boxShadow)
    expect(selectedStyle.boxShadow, `${theme} selected invalid ring`).toBe(errorStyle.boxShadow)
    expect(selectedStyle.borderTopColor, `${theme} selected invalid border stays primary`).toBe(
      primaryStyle.borderTopColor
    )
  }
})
