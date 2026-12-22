import { useState } from 'react'
import { Toolbar } from '@cullenlabs/ui/toolbar'
import { DirectionProvider } from '@cullenlabs/ui/direction-provider'

export function ToolbarContractExample() {
  const [actions, setActions] = useState(0),
    [submitted, setSubmitted] = useState('')
  const action = () => setActions((value) => value + 1)
  return (
    <section aria-label="Toolbar contract" style={{ display: 'grid', gap: 16, padding: 16 }}>
      <h2>Toolbar contract</h2>
      <button>Before fixture toolbar</button>
      <form
        onSubmit={(event) => {
          event.preventDefault()
          setSubmitted(String(new FormData(event.currentTarget).get('title')))
        }}
      >
        <Toolbar.Root aria-label="Fixture editing" loopFocus={false}>
          <Toolbar.Group>
            <Toolbar.Button onClick={action}>Fixture save</Toolbar.Button>
          </Toolbar.Group>
          <Toolbar.Separator />
          <Toolbar.Link href="#fixture-toolbar-help">Help</Toolbar.Link>
          <Toolbar.Input
            name="title"
            aria-label="Fixture title"
            defaultValue="Draft"
            size={6}
            style={{ width: 70 }}
          />
        </Toolbar.Root>
        <button type="submit">Submit fixture title</button>
      </form>
      <output aria-label="Fixture actions">Actions: {actions}</output>
      <output aria-label="Fixture submitted">Title: {submitted || 'not submitted'}</output>
      <Toolbar.Root aria-label="Fixture vertical" orientation="vertical">
        <Toolbar.Group>
          <Toolbar.Button onClick={action}>Fixture top</Toolbar.Button>
          <Toolbar.Button onClick={action}>Fixture middle</Toolbar.Button>
        </Toolbar.Group>
        <Toolbar.Separator />
        <Toolbar.Button onClick={action}>Fixture bottom</Toolbar.Button>
      </Toolbar.Root>
      <DirectionProvider direction="rtl">
        <div dir="rtl">
          <Toolbar.Root aria-label="Fixture RTL">
            <Toolbar.Button onClick={action}>First</Toolbar.Button>
            <Toolbar.Button onClick={action}>Second</Toolbar.Button>
            <Toolbar.Button onClick={action}>Third</Toolbar.Button>
          </Toolbar.Root>
        </div>
      </DirectionProvider>
      <Toolbar.Root aria-label="Fixture disabled">
        <Toolbar.Group disabled>
          <Toolbar.Button onClick={action}>Unavailable</Toolbar.Button>
          <Toolbar.Button focusableWhenDisabled={false}>Skipped</Toolbar.Button>
        </Toolbar.Group>
        <Toolbar.Button onClick={action}>Allowed</Toolbar.Button>
      </Toolbar.Root>
      <div className="consumer-toolbar-scope">
        <Toolbar.Root aria-label="Fixture overrides" className="consumer-toolbar" render={<div />}>
          <Toolbar.Group style={(state) => ({ gap: state.disabled ? 4 : 12 })}>
            <Toolbar.Button
              className={(state) =>
                state.orientation === 'horizontal' ? 'consumer-toolbar-action' : undefined
              }
              render={(props) => <button {...props} />}
              onClick={action}
            >
              Fixture custom
            </Toolbar.Button>
          </Toolbar.Group>
          <Toolbar.Separator
            className="consumer-toolbar-separator"
            style={(state) => ({ opacity: state.orientation === 'vertical' ? 0.6 : 1 })}
          />
          <Toolbar.Link href="#fixture-toolbar-help" style={{ borderRadius: 3 }}>
            Custom help
          </Toolbar.Link>
        </Toolbar.Root>
        <Toolbar.Root aria-label="Fixture inline">
          <Toolbar.Button style={{ height: 52, borderRadius: 3 }} onClick={action}>
            Fixture inline
          </Toolbar.Button>
          <Toolbar.Separator orientation="horizontal" style={{ width: 40, alignSelf: 'center' }} />
        </Toolbar.Root>
      </div>
      <section id="fixture-toolbar-help" tabIndex={-1} style={{ marginTop: 300, padding: 16 }}>
        <h3>Fixture toolbar keyboard help</h3>
        <p>
          Arrow keys move between controls; Tab leaves the toolbar. The final input supports native
          editing and form submission.
        </p>
      </section>
    </section>
  )
}
