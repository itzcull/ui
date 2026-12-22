import { useState } from 'react'
import { Toggle } from '@cullenlabs/ui/toggle'

export function ToggleContractExample() {
  const [pressed, setPressed] = useState(false)
  return (
    <section aria-label="Toggle contract" style={{ display: 'grid', gap: 16, padding: 24 }}>
      <Toggle pressed={pressed} onPressedChange={setPressed} className="consumer-toggle">
        Fixture controlled
      </Toggle>
      <output>Fixture toggle: {pressed ? 'on' : 'off'}</output>
      {(['default', 'outline'] as const).map((variant) => (
        <div key={variant} style={{ display: 'flex', flexWrap: 'wrap', gap: 12 }}>
          {(['default', 'sm', 'lg'] as const).map((size) => (
            <Toggle key={size} variant={variant} size={size}>{`Fixture ${variant} ${size}`}</Toggle>
          ))}
        </div>
      ))}
      <Toggle render={(props) => <button {...props} />} className="consumer-toggle">
        <svg aria-hidden="true" className="consumer-toggle-icon" viewBox="0 0 24 24">
          <path d="M4 12h16" />
        </svg>
        Fixture custom
      </Toggle>
      <Toggle defaultPressed>Fixture initially pressed</Toggle>
      <Toggle disabled>Fixture disabled</Toggle>
      <Toggle style={{ height: 52, borderRadius: 3 }}>Fixture inline</Toggle>
    </section>
  )
}
