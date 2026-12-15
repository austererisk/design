# UI principles

High-level UI rules for Austere Risk apps. They apply to any UI library.
Package-specific rules for `@austererisk/design` live in `AGENT.md`.

## Scope

- Keep the design system small and focused. Do not turn it into a
  general-purpose component library.
- Vanilla Framework owns generic styles. The design system owns only shared interaction shells that native HTML cannot provide.
- Applications own routes, data, forms, validation, copy, layout, and the Vanilla Framework Sass modules they import.
- Add a component, prop, or variant for a real repeated need. Prefer the second
  real use over a hypothetical future use.
- Do not put application names, routes, copy, business logic, or app-specific
  classes in the design system.

## Components

- Keep props and variants small.
- Let the application own forms, submission, validation, errors, and navigation.
- Let Vanilla Framework own structure, states, spacing, color, and focus.
- Use native HTML controls with Vanilla Framework classes. Do not wrap controls
  only to style them.
- Preserve the underlying primitive's props and behavior.
- Prefer native semantic elements.
- Do not reimplement keyboard handling, focus management, dismissal, or ARIA
  that the primitive already provides.

## Accessibility

- Preserve labels, descriptions, disabled state, and keyboard behavior.
- Keep focus visible.
- Announce status and loading changes when the visual change alone is not
  enough.

## Styling

- Use Vanilla Framework defaults and classes. Do not recreate its tokens or
  hand-roll styles that it already provides.
- Import only the Vanilla Framework Sass modules each app uses.
- Use Vanilla utility classes for small adjustments.
- Keep app CSS for layout or behavior that Vanilla Framework does not provide.
- Do not override Vanilla Framework internal styles.
- Do not ship shared CSS from `@austererisk/design`.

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
