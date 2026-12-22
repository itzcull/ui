import '@cullenlabs/ui/styles.css'
import '../../../fixtures/consumer/src/slider-consumer.css'
import { userEvent } from 'vitest/browser'
import { render } from 'vitest-browser-react'
import { SliderContractExample } from '../../../fixtures/consumer/src/slider-example'

it('lets a standalone consumer repeatedly choose and submit a scalar volume', async () => {
  const screen = await render(<SliderContractExample />)
  const input = screen.getByRole('slider', { name: 'Fixture volume', exact: true })
  const control = screen.getByTestId('fixture-volume-control')
  for (let cycle = 0; cycle < 2; cycle++) {
    const bounds = control.element().getBoundingClientRect()
    await control.click({ position: { x: bounds.width * 0.6, y: bounds.height / 2 } })
    await expect.element(input).toHaveValue('60')
    await userEvent.dragAndDrop(screen.getByTestId('fixture-volume-thumb'), control, {
      targetPosition: { x: bounds.width * 0.3, y: bounds.height / 2 }
    })
    await expect.element(input).toHaveValue('30')
    await expect.element(input).toHaveFocus()
    await userEvent.keyboard('{ArrowRight}')
    await expect.element(input).toHaveValue('35')
    await expect.element(screen.getByTestId('fixture-volume-value')).toHaveTextContent('35')
    await screen.getByRole('button', { name: 'Read fixture values' }).click()
    await expect.element(screen.getByTestId('fixture-submitted')).toHaveTextContent('volume=35')
  }
})

it('keeps a standalone controlled range and submitted endpoints in sync across repeated updates', async () => {
  const screen = await render(<SliderContractExample />)
  const start = screen.getByRole('slider', { name: 'Fixture range start' })
  const end = screen.getByRole('slider', { name: 'Fixture range end' })
  const control = screen.getByTestId('fixture-range-control')
  for (let cycle = 0; cycle < 2; cycle++) {
    await screen.getByRole('button', { name: 'Set fixture endpoints' }).click()
    await expect.element(start).toHaveValue('10')
    await expect.element(end).toHaveValue('90')
    const bounds = control.element().getBoundingClientRect()
    await control.click({ position: { x: bounds.width * 0.2, y: bounds.height / 2 } })
    await expect.element(start).toHaveValue('20')
    await userEvent.dragAndDrop(screen.getByTestId('fixture-range-start'), control, {
      targetPosition: { x: bounds.width * 0.3, y: bounds.height / 2 }
    })
    await expect.element(start).toHaveValue('30')
    await expect.element(start).toHaveFocus()
    await userEvent.keyboard('{ArrowRight}')
    await expect.element(start).toHaveValue('35')
    await expect.element(screen.getByTestId('fixture-range-value')).toHaveTextContent('35 – 90')
    await screen.getByRole('button', { name: 'Read fixture values' }).click()
    await expect.element(screen.getByTestId('fixture-submitted')).toHaveTextContent('range=35,90')
    await screen.getByRole('button', { name: 'Restore fixture values' }).click()
    await expect.element(start).toHaveValue('20')
    await expect.element(end).toHaveValue('80')
  }
})
