# AGENT.md

Rules for `@austererisk/design`. Read this before adding or changing a
component, token, or base style. High-level UI principles live in `UI-PRINCIPLES.md`;
this file covers package-specific rules.

## Purpose

This package is the shared design layer for Austere Risk Svelte apps. It is
public, but it is built for our apps first.

System scope, component principles, and accessibility rules live in
`UI-PRINCIPLES.md`. This file covers how the package implements them.

## SPA and SSG

Every component must work in both a single-page app (SPA) and a statically
generated (SSG) app. Treat server rendering as the default during development.

- Do not read `window`, `document`, `localStorage`, `matchMedia`, or other
  browser globals during component setup. Read them in `onMount` or `$effect`
  only, so prerender does not crash.
- Do not rely on client-only state for the first render. The server and the
  first client render must match.
- Keep imports safe to evaluate on the server. Do not run browser code at module
  scope.
- A component that portals its content does not appear in the static HTML. It
  renders after hydration. That is acceptable for overlays that are closed on
  first render.
- Test each component in both modes when its behavior depends on the
  environment.

### Client-only components

These components render part of their output in a portal, so that part is not
statically generated. The trigger and closed state still render in the static
HTML. Open state appears only after hydration.

- `Dialog` — overlay and content are portaled.
- `Sheet` — overlay and content are portaled.
- `MenuContent` — menu content is portaled. The other menu parts
  (`MenuRoot`, `MenuTrigger`, `MenuItem`, `MenuSeparator`) render normally.
- `Select` — the options content is portaled. The trigger and closed state
  render normally.

Document any new component with this limitation in this list. Do not add a
component that cannot run during prerender without a clear reason and a note
here.

## Source of truth

- `src/base.css` and `src/components` are the source of truth.
- Keep the system minimal, monochrome, and flat.
- Do not re-add Mantine or copy Mantine tokens or classes.
- Keep the package as raw Svelte source and CSS. There is no package build step.

## Tokens

- Use existing tokens from `src/base.css`.
- Use `var(--border)` and `var(--radius)` for every border and non-circular
  radius.
- Use `var(--color-bg)` as the main surface background and `var(--color-fg)`
  for text and icons.
- Use `var(--color-hover)` and `var(--color-active)` for state backgrounds.
- Use `var(--transition)` for interactive state changes.
- Do not add box shadows.
- Prefer `light-dark()` for colors that differ by scheme. Consuming apps must set
  a modern Vite `build.cssTarget`; see the README.
- Keep shared color, border, radius, spacing, typography, control, transition,
  scrollbar, and z-index tokens in `base.css`.
- Keep only tokens with a real use. Remove a token when its last use goes away.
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
- Icons: use `@tabler/icons-svelte-runes`.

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

Some Bits UI parts do not have a unique part attribute. Add one in our wrapper,
using the same naming pattern:

- `data-field`, `data-field-label`, `data-field-error`
- `data-design-dialog-overlay`, `data-design-dialog-content`,
  `data-design-dialog-title`, `data-design-dialog-description`
- `data-dialog-actions`
- `data-design-menu-content`, `data-design-menu-item`, `data-design-menu-separator`
- `data-segmented-control`, `data-segmented-item`
- `data-design-tabs`, `data-design-tabs-list`, `data-design-tabs-trigger`,
  `data-design-tabs-content`
- `data-icon-button`
- `data-menu-item-icon`
- `data-input-root`, `data-textarea-root`
- `data-pin-input-field`, `data-pin-input-cells`, `data-pin-input-caret`
- `data-checkbox-field`, `data-checkbox-label`, `data-checkbox-root`
- `data-design-select`, `data-design-select-label`,
  `data-design-select-trigger`, `data-design-select-chevron`,
  `data-design-select-content`, `data-design-select-viewport`,
  `data-design-select-item`
- `data-design-table`

Use attributes for variants and custom state too:

- `data-variant="secondary"`, `data-variant="primary"`,
  `data-variant="destructive"`
- `data-full-width`
- `data-destructive`
- `data-active`
- `data-selected`
- `data-invalid`

Do not use `.primary`, `.destructive`, `.active`, or similar class hooks.

Because Svelte scoped styles do not reach a child component root or snippet
content, style these hooks with `:global(...)` in the component style block. Keep
the selector scoped by a package-owned data attribute so it cannot style
unrelated Bits UI instances.

## Component API

Follow the component principles in `UI-PRINCIPLES.md`.

- Preserve Bits UI props and behavior where the wrapper passes them through.

## Base styles

`base.css` contains only shared foundation:

- reset and box sizing
- font stack, type scale, line heights, weights
- monochrome color, border, radius, spacing, and z-index tokens
- control dimensions, transition timing, focus ring, disabled opacity, touch
  target
- thin scrollbar styling
- reduced-motion handling
- small utilities such as `.sr-only` and `.field-error`

Do not put component styles in `base.css`. Component styles belong in the
component's `<style>` block.

## New component checklist

1. Check whether Bits UI has the primitive. If yes, wrap it.
2. List the parts and states the component needs.
3. Use Bits UI data attributes and state attributes. Add missing part attributes
   in the wrapper.
4. Use existing tokens from `src/base.css`. Add a custom token only for a real
   gap, and remove any token left unused.
5. Style with `:global([data-*])` selectors scoped to package-owned attributes.
6. Confirm the component renders during prerender. If it needs a portal or a
   browser API, document it in the client-only list.
7. Add the component to the playground in `src/dev/App.svelte`.
8. Run `bun run check` and `bun run build`.
9. Smoke test light and dark in the playground.
10. Test in a consuming app before releasing.
11. Update the README component list and bump the package version.
12. Commit, push, tag, and update consuming apps to the new tag.

## Releases

- Do not publish to npm. The package is private and installed from GitHub.
- Use annotated tags such as `v0.2.0`.
- Update consuming apps to a tag, not a branch.
- Update the README install example with the current tag.

## Plan

There is no plan for this package. Make changes when they are needed, commit and push to github.
