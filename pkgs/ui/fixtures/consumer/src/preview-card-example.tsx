import { PreviewCard } from '@cullenlabs/ui/preview-card'

export function PreviewCardExample() {
  return (
    <section dir="ltr" className="fixture-preview-card" aria-label="Preview Card example">
      <h2>Preview Card link example</h2>
      <PreviewCard.Root>
        <PreviewCard.Trigger href="#fixture-toolbar-help">
          Preview toolbar keyboard help
        </PreviewCard.Trigger>
        <PreviewCard.Portal dir="ltr">
          <PreviewCard.Positioner side="bottom" align="start" sideOffset={4}>
            <PreviewCard.Popup role="region" aria-label="Toolbar help preview">
              <div className="fixture-preview-card-content">
                <p>Arrow keys move between controls; Tab leaves the toolbar.</p>
                <a href="#fixture-toolbar-help">Read toolbar keyboard help</a>
              </div>
            </PreviewCard.Popup>
          </PreviewCard.Positioner>
        </PreviewCard.Portal>
      </PreviewCard.Root>
    </section>
  )
}
