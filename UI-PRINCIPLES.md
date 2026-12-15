# UI principles

High-level UI rules for Austere Risk apps. They apply to any UI library.
Package-specific rules for `@austererisk/design` live in `AGENT.md`.

## Scope

- Keep the design system small and focused. Do not turn it into a
  general-purpose component library.
- The design system owns generic styles and interaction shells.
- Applications own routes, data, forms, validation, copy, and layout.
- Add a component, prop, or variant for a real repeated need. Prefer the second
  real use over a hypothetical future use.
- Do not put application names, routes, copy, business logic, or app-specific
  classes in the design system.

## Visual system

- Dense on desktop. Use comfortable touch targets on mobile.
- Monochrome. Use one main background color and one border color and thickness.
- Use one non-circular radius: the rem equivalent of 4px.
- Flat surfaces. No box shadows.
- Primary buttons are outlined. Secondary buttons are not outlined.
- Support dark and light themes.
- Use fast, consistent transitions. Respect reduced motion.
- Use thin, discreet scrollbars.
- Use Tabler icons.
- Limit secondary descriptor text.
- Reuse components and tokens as much as possible.
- Keep tokens minimal. Remove unused tokens.

## Components

- Keep props and variants small.
- Let the application own forms, submission, validation, errors, and navigation.
- Let the component own structure, states, spacing, color, and focus.
- A control owns its border, height, padding, font, focus, invalid, and disabled
  styles.
- A field wrapper owns its label, layout, and error. It does not style descendant
  controls.
- Preserve the underlying primitive's props and behavior.
- Prefer native semantic elements.
- Do not reimplement keyboard handling, focus management, dismissal, or ARIA
  that the primitive already provides.

## Accessibility

- Preserve labels, descriptions, disabled state, and keyboard behavior.
- Keep focus visible.
- Announce status and loading changes when the visual change alone is not
  enough.

## Tokens

- Reuse an existing token before adding one.
- Add a custom token only for a real gap, not a one-off value.
- Keep shared monochrome color, border, spacing, typography, radius, and z-index
  tokens in the shared foundation.
- Keep component-specific geometry in the component.

## Style ownership

- Shared foundation holds the reset, typography, monochrome color tokens,
  border, radius, spacing, z-index, control dimensions, focus ring, disabled
  opacity, touch targets, transition timing, scrollbar styling, and small
  utilities such as `.sr-only` and `.field-error`.
- Component styles live with the component.
- Use public style hooks and state attributes. Do not depend on internal classes.
- Do not add a component class only to act as a style hook. The shared
  utilities above are the exception.

## Loading states

All loading states use one pattern:

- Center the loading state horizontally and vertically in the space allocated
  for it.
- Use the secondary text color for the message.
- Place a loading spinner to the right of the message.
- Keep the message short and specific. Say what the user is waiting for.

A loading button keeps its position and size. Show a loading spinner before the
label, and replace the label with a one- or two-word message.

Do not show a loading card, page heading, or other large surface for a brief
startup wait. Prefer a stable shell, or a visually hidden status announcement
when the wait is too short to render.

## Secondary descriptors

Limit secondary descriptors. The interface should make sense without them in
most cases.

Do not add persistent helper text as the default explanation. When a UI element
needs more description, put the description in a popup behind a `?` icon.
