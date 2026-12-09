# AGENT.md

Rules for `@austererisk/design`. Read this before adding or changing a
component, token, or base style.

## Purpose

This package is the shared design layer for Austere Risk Svelte apps. It is
public, but it is built for our apps first. Keep it small. Do not turn it into a
general-purpose component library.

The package is app-agnostic. It owns generic styles and interaction shells. It
does not own app routes, data, forms, validation, copy, or layout. Those stay in
the consuming app.

## Source of truth

- Use Mantine as the visual reference.
- Copy only the Mantine tokens and declarations our apps use.
- Do not depend on `mantine-styles`.
- Do not copy generated Mantine CSS-module classes or hashes.
- Keep the package as raw Svelte source and CSS. There is no package build step.

## Tokens

- Reuse Mantine token names and values when a suitable token exists.
- Add a custom token only when Mantine has no suitable value, for example
  control height, icon size, focus ring, or touch target.
- Keep custom tokens in `src/base.css` at the root.
- Do not add a token for a single one-off value. Use an existing token first.
- Prefer `light-dark()` for colors that differ by scheme. Consuming apps must set
  a modern Vite `build.cssTarget`; see the README.
- Keep palette tokens, semantic tokens, spacing, radius, type, shadows, and
  z-index tokens in `base.css`.
- Component-specific geometry belongs in the component, not in `base.css`.

## Components

Use this order:

1. Use a Bits UI component when one exists.
2. Wrap the Bits UI primitive and style it.
3. Build a custom Svelte component only when Bits UI has no equivalent.

Examples:

- Button: wrap `bits-ui` `Button`.
- Dialog: wrap `bits-ui` `Dialog`.
- Dropdown root, trigger, content, and items: wrap `bits-ui` `DropdownMenu`.
- Segmented control: wrap `bits-ui` `ToggleGroup`.
- Field and dialog action row: custom components because Bits UI has no
  matching primitive.
- Icon button: wrap `bits-ui` `Button`; only the icon geometry is custom.

Do not reimplement keyboard handling, focus management, dismissal, or ARIA that
Bits UI already provides.

## Styling hooks

Style Bits UI parts through their stable `data-*` attributes, as described in
<https://bits-ui.com/docs/styling#data-attributes>.

- Use part attributes such as `[data-button-root]` where Bits UI provides them.
- Use Bits UI state attributes such as `[data-state]`, `[data-disabled]`,
  `[data-highlighted]`, `[data-orientation]`, and `[data-active]`.
- Some part attributes are shared by every Bits instance, such as
  `[data-dialog-content]` and `[data-dropdown-menu-item]`. Add a package marker
  in the wrapper and scope the style to that marker instead.
- Do not style internal Bits UI classes. They are not public API.
- Do not add a class only to act as a styling hook.

Some Bits UI parts do not have a unique part attribute. Add one in our wrapper,
using the same naming pattern:

- `data-field`, `data-field-label`, `data-field-error`
- `data-design-dialog-overlay`, `data-design-dialog-content`,
  `data-design-dialog-title`, `data-design-dialog-description`
- `data-dialog-actions`
- `data-design-menu-content`, `data-design-menu-item`, `data-design-menu-separator`
- `data-segmented-control`, `data-segmented-item`
- `data-icon-button`
- `data-menu-item-icon`

Use attributes for variants and custom state too:

- `data-variant="primary"`, `data-variant="destructive"`
- `data-full-width`
- `data-destructive`
- `data-active`
- `data-invalid`

Do not use `.primary`, `.destructive`, `.active`, or similar class hooks.

Because Svelte scoped styles do not reach a child component root or snippet
content, style these hooks with `:global(...)` in the component style block. Keep
the selector scoped by a package-owned data attribute so it cannot style
unrelated Bits UI instances.

## Component API

- Keep props and variants small.
- Add a prop or variant only when a consuming app needs it. Prefer adding it for
  a second app, not a hypothetical future use.
- Do not add app names, routes, copy, business logic, or app-specific classes.
- Let the app own forms, submit handling, validation, errors, and navigation.
- Let the component own generic structure, states, spacing, color, and focus.
- Preserve Bits UI props and behavior where the wrapper passes them through.
- Prefer native semantic elements inside custom components.
- Keep accessibility intact. Preserve labels, descriptions, disabled state, and
  keyboard behavior.

## Base styles

`base.css` contains only shared foundation:

- reset and box sizing
- font stack, type scale, line heights, weights
- palette and semantic color tokens
- spacing, radius, shadows, z-index
- control dimensions, focus ring, disabled opacity, touch target
- scrollbar styling
- small utilities such as `.sr-only` and `.field-error`

Do not put component styles in `base.css`. Component styles belong in the
component's `<style>` block.

## New component checklist

1. Check whether Bits UI has the primitive. If yes, wrap it.
2. List the parts and states the component needs.
3. Use Bits UI data attributes and state attributes. Add missing part attributes
   in the wrapper.
4. Use existing Mantine-derived tokens. Add a custom token only for a real gap.
5. Style with `:global([data-*])` selectors scoped to package-owned attributes.
6. Add the component to the playground in `src/dev/App.svelte`.
7. Run `bun run check` and `bun run build`.
8. Smoke test light and dark in the playground.
9. Test in a consuming app before releasing.
10. Update the README component list and bump the package version.
11. Commit, push, tag, and update consuming apps to the new tag.

## Releases

- Do not publish to npm. The package is private and installed from GitHub.
- Use annotated tags such as `v0.2.0`.
- Update consuming apps to a tag, not a branch.
- Update the README install example with the current tag.

## Plan

There is no plan for this package. Make changes when they are needed, commit and push to github.
