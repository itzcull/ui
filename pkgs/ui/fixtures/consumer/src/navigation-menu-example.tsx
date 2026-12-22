import { Fragment, useState } from 'react'
import {
  fixture,
  fragmentHeading,
  root,
  list,
  item,
  trigger,
  icon,
  content,
  positioner,
  popup,
  viewport,
  link,
  guideLinks,
  referenceLinks
} from './navigation-menu-consumer.css'
import { NavigationMenu } from '@cullenlabs/ui/navigation-menu'

export const navigationMenuDestinations = [
  ['Root', 'Groups the navigation and controls which item is open.'],
  ['List', 'Arranges the top-level navigation items.'],
  ['Item', 'Associates a trigger and content with an item value.'],
  ['Content', 'Provides the active item content for the viewport.'],
  ['Trigger', 'Opens its item through pointer or keyboard interaction.'],
  ['Portal', 'Places the popup in a caller-chosen container.'],
  ['Positioner', 'Anchors the popup to the active trigger.'],
  ['Viewport', 'Contains the active content and scrolls this bounded example.'],
  ['Backdrop', 'Provides an optional caller-styled background layer.'],
  ['Popup', 'Contains the positioned navigation surface.'],
  ['Arrow', 'Points toward the anchor with caller-provided artwork.'],
  ['Link', 'Navigates to a native href destination.'],
  ['Icon', 'Indicates the trigger open state with caller-provided content.']
] as const

export function NavigationMenuContractExample() {
  const [value, setValue] = useState<string | null>(null)
  return (
    <section aria-label="NavigationMenu contract" className={fixture}>
      <NavigationMenu.Root
        aria-label="Fixture navigation"
        value={value}
        onValueChange={setValue}
        className={root}
      >
        <NavigationMenu.List className={list}>
          <NavigationMenu.Item value="guides" className={item}>
            <NavigationMenu.Trigger className={trigger}>
              Fixture guides
              <NavigationMenu.Icon className={icon}>⌄</NavigationMenu.Icon>
            </NavigationMenu.Trigger>
            <NavigationMenu.Content className={content}>
              <div className={guideLinks}>
                <NavigationMenu.Link active href="#fixture-start" className={link}>
                  Fixture start
                </NavigationMenu.Link>
                <NavigationMenu.Link href="#fixture-end" closeOnClick className={link}>
                  Fixture end
                </NavigationMenu.Link>
              </div>
            </NavigationMenu.Content>
          </NavigationMenu.Item>
          <NavigationMenu.Item value="reference">
            <NavigationMenu.Trigger>Fixture reference</NavigationMenu.Trigger>
            <NavigationMenu.Content>
              <div className={referenceLinks}>
                {navigationMenuDestinations.map(([name]) => (
                  <NavigationMenu.Link
                    key={name}
                    href={`#fixture-reference-${name.toLowerCase()}`}
                    closeOnClick
                  >
                    {name}
                  </NavigationMenu.Link>
                ))}
              </div>
            </NavigationMenu.Content>
          </NavigationMenu.Item>
        </NavigationMenu.List>
        <NavigationMenu.Portal>
          <NavigationMenu.Positioner
            sideOffset={8}
            align="start"
            className={positioner}
            data-testid="fixture-navigation-positioner"
          >
            <NavigationMenu.Popup className={popup} data-testid="fixture-navigation-popup">
              <NavigationMenu.Viewport
                className={viewport}
                data-testid="fixture-navigation-viewport"
              />
            </NavigationMenu.Popup>
          </NavigationMenu.Positioner>
        </NavigationMenu.Portal>
      </NavigationMenu.Root>
      <output aria-label="Fixture navigation value">{value ?? 'closed'}</output>
      <button type="button">After fixture navigation</button>
      <h2 id="fixture-start" className={fragmentHeading}>
        Fixture start
      </h2>
      <p>
        This standalone consumer composes navigation parts explicitly and overrides their
        presentation with earlier consumer CSS.
      </p>
      <dl>
        {navigationMenuDestinations.map(([name, description]) => (
          <Fragment key={name}>
            <dt id={`fixture-reference-${name.toLowerCase()}`} className={fragmentHeading}>
              {name}
            </dt>
            <dd>{description}</dd>
          </Fragment>
        ))}
      </dl>
      <h2 id="fixture-end" className={fragmentHeading}>
        Fixture end
      </h2>
      <p>
        Continue below to explore the other public component examples in this standalone consumer.
      </p>
    </section>
  )
}
