import '../../../fixtures/consumer/src/radio-group-consumer.css'
import '@cullenlabs/ui/styles.css'
import { render } from 'vitest-browser-react'
import { RadioGroupContractExample } from '../../../fixtures/consumer/src/radio-group-example'

it('submits the selected uncontrolled delivery choice after repeated changes', async () => {
  const screen = await render(<RadioGroupContractExample />)
  const group = screen.getByRole('radiogroup', { name: 'Fixture delivery method' })
  await expect.element(group).toHaveAccessibleDescription('Choose how to receive updates.')
  await expect.element(group.getByRole('radio', { name: 'Email', exact: true })).toBeChecked()
  for (const [label, value] of [
    ['Text', 'text'],
    ['Email', 'email'],
    ['Text', 'text']
  ]) {
    await group.getByRole('radio', { name: label, exact: true }).click()
    await expect.element(group.getByRole('radio', { name: label, exact: true })).toBeChecked()
    await screen.getByRole('button', { name: 'Submit fixture choices' }).click()
    await expect
      .element(screen.getByRole('status', { name: 'Fixture choices submitted' }))
      .toHaveTextContent(JSON.stringify({ delivery: value, cadence: 'daily' }))
  }
})

it('submits controlled changes, external selection and an empty cadence without losing delivery', async () => {
  const screen = await render(<RadioGroupContractExample />)
  const group = screen.getByRole('radiogroup', { name: 'Fixture update frequency' })
  await group.getByRole('radio', { name: 'Weekly', exact: true }).click()
  await expect
    .element(screen.getByRole('status', { name: 'Fixture frequency selected' }))
    .toHaveTextContent('weekly')
  await screen.getByRole('button', { name: 'Use daily frequency' }).click()
  await expect.element(group.getByRole('radio', { name: 'Daily', exact: true })).toBeChecked()
  await screen.getByRole('button', { name: 'Clear fixture frequency' }).click()
  for (const radio of group.getByRole('radio').all()) await expect.element(radio).not.toBeChecked()
  await screen.getByRole('button', { name: 'Submit fixture choices' }).click()
  await expect
    .element(screen.getByRole('status', { name: 'Fixture choices submitted' }))
    .toHaveTextContent('{"delivery":"email"}')
  await group.getByRole('radio', { name: 'Weekly', exact: true }).click()
  await screen.getByRole('button', { name: 'Submit fixture choices' }).click()
  await expect
    .element(screen.getByRole('status', { name: 'Fixture choices submitted' }))
    .toHaveTextContent('{"delivery":"email","cadence":"weekly"}')
})

it.each(['light', 'dark'])(
  'keeps default and caller-spaced choice groups inside their form in %s',
  async (theme) => {
    const wasDark = document.documentElement.classList.contains('dark')
    document.documentElement.classList.toggle('dark', theme === 'dark')
    try {
      const screen = await render(<RadioGroupContractExample />)
      const form = screen
        .getByRole('form', { name: 'Fixture radio choices' })
        .element()
        .getBoundingClientRect()
      for (const [name, gap] of [
        ['Fixture delivery method', '12px'],
        ['Fixture update frequency', '20px']
      ]) {
        const group = screen.getByRole('radiogroup', { name }).element()
        expect(getComputedStyle(group).display).toBe('grid')
        expect(getComputedStyle(group).gap).toBe(gap)
        const bounds = group.getBoundingClientRect()
        expect(bounds.width).toBeGreaterThan(0)
        expect(bounds.height).toBeGreaterThan(0)
        expect(bounds.left).toBeGreaterThanOrEqual(form.left)
        expect(bounds.right).toBeLessThanOrEqual(form.right)
        expect(bounds.top).toBeGreaterThanOrEqual(form.top)
        expect(bounds.bottom).toBeLessThanOrEqual(form.bottom)
      }
    } finally {
      document.documentElement.classList.toggle('dark', wasDark)
    }
  }
)
