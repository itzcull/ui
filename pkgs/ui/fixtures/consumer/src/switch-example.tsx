import { useState } from 'react'
import { Switch } from '@cullenlabs/ui/switch'

export function SwitchContractExample() {
  const [checked, setChecked] = useState(false)
  return (
    <section aria-label="Switch contract" style={{ display: 'grid', gap: 24, padding: 24 }}>
      <label>
        Fixture controlled{' '}
        <Switch.Root checked={checked} onCheckedChange={setChecked} className="consumer-switch">
          <Switch.Thumb className="consumer-switch-thumb" />
        </Switch.Root>
      </label>
      <output>Fixture setting: {checked ? 'on' : 'off'}</output>
      {(['ltr', 'rtl'] as const).map((dir) => (
        <div key={dir} dir={dir === 'ltr' ? 'rtl' : 'ltr'}>
          <div dir={dir} style={{ display: 'flex', gap: 48 }}>
            {(['default', 'sm'] as const).map((size) => (
              <label key={size}>
                {`Fixture ${dir} ${size}`}
                <Switch.Root size={size} nativeButton render={<button />}>
                  <span className="consumer-switch-inline">
                    <Switch.Thumb />
                  </span>
                </Switch.Root>
              </label>
            ))}
          </div>
          <label
            dir={dir}
            style={{ display: 'flex', alignItems: 'center', gap: 24, marginTop: 24 }}
          >
            {`Fixture custom ${dir}`}
            <Switch.Root className="consumer-switch">
              <Switch.Thumb className="consumer-switch-thumb" />
            </Switch.Root>
          </label>
        </div>
      ))}
    </section>
  )
}
