import { createElement, type ReactElement } from 'react'
import { flushSync } from 'react-dom'
import { createRoot } from 'react-dom/client'
import { page, userEvent } from 'vite-plus/test/browser'
import { renderToStaticMarkup } from 'react-dom/server'
import { describe, expect, onTestFinished, test } from 'vite-plus/test'
import { defineButton } from './button.tsx'

function mount(element: ReactElement) {
  const container = document.body.appendChild(document.createElement('div'))
  const root = createRoot(container)
  onTestFinished(() => {
    root.unmount()
    container.remove()
  })
  const render = (next: ReactElement) => flushSync(() => root.render(next))
  render(element)
  return render
}

describe('Button', () => {
  describe('API usage', () => {
    test('declared choices constrain the defaults, instance props, and slot rules', () => {
      const { Button } = defineButton({
        kind: ['ghost', 'primary', 'tertiary'],
        colour: ['blue', 'red'],
        config: { kind: 'ghost', colour: 'blue' },
        styles: { label: { colour: { red: state => ({ className: state.kind }) } } }
      })
      const html = renderToStaticMarkup(
        <Button kind="tertiary" colour="red">
          Save
        </Button>
      )
      expect(html).not.toMatch(/ (kind|colour)=/)
      // @ts-expect-error The instance can select only declared kinds.
      void (<Button kind="outline" />)
      // @ts-expect-error The default cannot add a kind.
      void (() => defineButton({ kind: ['ghost'], config: { kind: 'outline' } }))
      // @ts-expect-error A rule cannot add a value to the declared kinds.
      void (() => defineButton({ kind: ['ghost'], styles: { root: { kind: { outline: {} } } } }))
    })

    test('configured buttons render shared behavior and labeled content', () => {
      const { Button, ButtonLabel } = defineButton({
        button: { disabled: true, className: ({ disabled }) => (disabled ? 'muted' : 'active') },
        label: { style: { fontWeight: 600 } }
      })

      const html = renderToStaticMarkup(
        createElement(Button, {}, createElement(ButtonLabel, {}, 'Save'))
      )
      expect(html).toMatch(/<button\b[^>]*\sdisabled=""/)
      expect(html).toMatch(/class="muted"/)
      expect(html).toMatch(/<button\b[^>]*data-slot="button"/)
      expect(html).toMatch(/<span\b[^>]*style="font-weight:600"[^>]*>Save<\/span>/)
      expect(html).toMatch(/<span\b[^>]*data-slot="button-label"/)
      expect(html).toMatch(/<span\b[^>]*data-disabled=""/)
    })

    test('a focusable disabled button exposes disabled state to its label', () => {
      const { Button, ButtonLabel } = defineButton({ button: { focusableWhenDisabled: true } })
      const html = renderToStaticMarkup(
        createElement(Button, { disabled: true }, createElement(ButtonLabel, {}, 'Save'))
      )

      expect(html).toMatch(/<button\b[^>]*aria-disabled="true"/)
      expect(html).not.toMatch(/\sdisabled=/)
      expect(html).toMatch(/<span\b[^>]*data-disabled=""/)
    })

    test('overrides affect only the button that receives them', () => {
      const { Button } = defineButton({ button: { disabled: true, type: 'submit' } })

      const html = renderToStaticMarkup(
        createElement(Button, { disabled: false, type: 'reset' }, 'Reset')
      )
      expect(html).toMatch(/type="reset"/)
      expect(html).not.toMatch(/\sdisabled=/)

      const next = renderToStaticMarkup(createElement(Button, {}, 'Save'))
      expect(next).toMatch(/type="submit"/)
      expect(next).toMatch(/\sdisabled=""/)
    })
  })

  describe('browser behaviour', () => {
    test('a focusable disabled button keeps focus without activating', async () => {
      const { Button } = defineButton({ config: { focusableWhenDisabled: true } })
      let activations = 0
      const activate = () => {
        activations++
      }
      const render = mount(<Button onClick={activate}>Save</Button>)
      await page.getByRole('button', { name: 'Save' }).click()
      expect(activations).toBe(1)
      render(
        <Button onClick={activate} disabled>
          Save
        </Button>
      )
      await expect.element(page.getByRole('button', { name: 'Save' })).toHaveFocus()
      await userEvent.keyboard('{Enter}')
      expect(activations).toBe(1)
    })
  })

  describe('styling application', () => {
    test('a compound label style follows the current instance without changing its sibling', async () => {
      const { Button, ButtonLabel } = defineButton({
        kind: ['ghost', 'primary', 'tertiary'],
        colour: ['blue', 'red'],
        config: { kind: 'ghost', colour: 'blue' },
        styles: {
          root: { base: ({ disabled }) => ({ style: { opacity: disabled ? 0.5 : 1 } }) },
          label: {
            base: { className: 'caption' },
            colour: {
              red: ({ kind }) => ({ className: kind === 'ghost' ? 'danger' : 'red' })
            }
          }
        }
      })
      const buttons = (kind: 'ghost' | 'tertiary') => (
        <>
          <style>{'.caption { padding-left: 2px } .danger { padding-left: 7px }'}</style>
          <Button kind={kind} colour="red" disabled>
            <ButtonLabel>Delete</ButtonLabel>
          </Button>
          <Button>
            <ButtonLabel>Save</ButtonLabel>
          </Button>
        </>
      )
      const render = mount(buttons('ghost'))
      await expect
        .element(page.getByText('Delete', { exact: true }))
        .toHaveStyle({ paddingLeft: '7px' })
      await expect
        .element(page.getByRole('button', { name: 'Delete' }))
        .toHaveStyle({ opacity: '0.5' })
      await expect
        .element(page.getByText('Save', { exact: true }))
        .toHaveStyle({ paddingLeft: '2px' })
      render(buttons('tertiary'))
      await expect
        .element(page.getByText('Delete', { exact: true }))
        .toHaveStyle({ paddingLeft: '2px' })
    })

    test('button parts have no library styles unless the consumer supplies them', () => {
      const { Button, ButtonLabel } = defineButton()
      const html = renderToStaticMarkup(
        createElement(Button, {}, createElement(ButtonLabel, {}, 'Save'))
      )

      expect(html).not.toMatch(/ (class|style)=/)
      expect(html).toMatch(/<button\b[^>]*type="button"/)
    })

    test('instance styles replace factory styles on both parts', () => {
      const { Button, ButtonLabel } = defineButton({
        button: { className: 'factory-root', style: { color: 'red' } },
        label: { className: 'factory-label' }
      })
      const html = renderToStaticMarkup(
        createElement(
          Button,
          { className: 'local', style: { opacity: 1 } },
          createElement(ButtonLabel, { className: 'caption' }, 'Save')
        )
      )

      expect(html).toMatch(/<button\b[^>]*class="local"/)
      expect(html).toMatch(/style="opacity:1"/)
      expect(html).toMatch(/<span\b[^>]*class="caption"/)
      expect(html).not.toMatch(/factory-|color:red/)
    })
  })
})
