import { Toolbar as RawToolbar } from '@base-ui/react/toolbar'
import { Toolbar } from '@cullenlabs/ui/toolbar'
import { render } from 'vitest-browser-react'
import '@cullenlabs/ui/styles.css'

const EXPECTED_STATES = {
  Root: { orientation: 'horizontal', disabled: false },
  Group: { orientation: 'horizontal', disabled: false },
  Button: { orientation: 'horizontal', disabled: false, focusable: true },
  Link: { orientation: 'horizontal' },
  Input: { orientation: 'horizontal', disabled: false, focusable: true },
  Separator: { orientation: 'vertical' }
}

for (const mode of ['static', 'callback'] as const)
  it.each(['Root', 'Group', 'Button', 'Link', 'Input', 'Separator'] as const)(
    `applies ${mode} styles to %s just like Base UI`,
    async (part) => {
      const results: unknown[] = []
      for (const Family of [RawToolbar, Toolbar]) {
        const styles: unknown[] = [],
          classes: unknown[] = []
        const props = {
          'data-testid': 'part',
          className: (state: unknown) => {
            classes.push(state)
            return 'caller-class'
          },
          style:
            mode === 'static'
              ? { marginTop: 13 }
              : (state: unknown) => {
                  styles.push(state)
                  return { marginTop: 13 }
                }
        }
        const elements = {
          Root: (
            <Family.Root {...props}>
              <Family.Button>Action</Family.Button>
            </Family.Root>
          ),
          Group: (
            <Family.Group {...props}>
              <Family.Button>Action</Family.Button>
            </Family.Group>
          ),
          Button: <Family.Button {...props}>Action</Family.Button>,
          Link: (
            <Family.Link {...props} href="#destination">
              Link
            </Family.Link>
          ),
          Input: <Family.Input {...props} aria-label="Entry" defaultValue="Text" />,
          Separator: <Family.Separator {...props} />
        }
        const element = elements[part]
        const screen = await render(
          part === 'Root' ? element : <Family.Root aria-label="Probe">{element}</Family.Root>
        )
        const target = screen.getByTestId('part')
        await expect.element(target).toHaveClass('caller-class')
        expect(getComputedStyle(target.element()).marginTop).toBe('13px')
        expect(classes.length).toBeGreaterThan(0)
        for (const value of classes) expect(value).toEqual(EXPECTED_STATES[part])
        if (mode === 'callback') {
          expect(styles.length).toBeGreaterThan(0)
          for (const value of styles) expect(value).toEqual(EXPECTED_STATES[part])
        }
        results.push({
          mode,
          styleStates: styles,
          classState: classes[0],
          marginTop: getComputedStyle(target.element()).marginTop
        })
        await screen.unmount()
      }
      expect(results[1]).toEqual(results[0])
    }
  )
