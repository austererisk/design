# @austererisk/design

Slim design primitives for Austere Risk Svelte apps. The tokens mirror the
Mantine values the apps use, but the package does not depend on Mantine.

The package is app-agnostic. It holds shared base styles and generic controls.
App-specific layout, routes, forms, and behavior stay in each app.

## Install

Import the GitHub repository in an app `package.json`:

```json
{
  "dependencies": {
    "@austererisk/design": "github:austererisk/design#v0.8.0"
  }
}
```

## Base styles

Import the base once, before app styles:

```svelte
<script lang="ts">
  import '@austererisk/design/base.css';
</script>
```

`base.css` sets the Mantine-derived palette, font stack, spacing, radius,
shadows, semantic colors, focus ring, disabled opacity, control height, scrollbar,
and small utilities such as `.sr-only` and `.field-error`.

Set the color scheme on the root element:

```html
<html data-mantine-color-scheme="light"></html>
```

Switch to `dark` for dark mode.

### Vite CSS target

The package uses `light-dark()` and `color-mix()`. Set a modern CSS target in
the app Vite config:

```ts
// vite.config.ts
export default defineConfig({
  build: {
    cssTarget: ['chrome123', 'safari17.5', 'firefox120']
  }
});
```

Without this, Lightning CSS can rewrite `light-dark()` into invalid adjacent
`var()` values, which breaks scheme-aware colors.

## Components

```svelte
<script lang="ts">
  import Button from '@austererisk/design/components/Button';
  import Field from '@austererisk/design/components/Field';
  import Input from '@austererisk/design/components/Input';
</script>

<Field label="Name">
  <Input />
</Field>
<Button variant="primary">Save</Button>
```

Available components:

- `Button` — `variant="default" | "primary" | "destructive"`, `fullWidth`.
- `IconButton` — `label`, square icon button, 28px desktop and 44px mobile.
- `SegmentedControl` — Bits UI `ToggleGroup` with `items`, `value`, `label`,
  `onValueChange`.
- `Tabs` — Bits UI `Tabs` with `items`, `value`, `label`, `onValueChange`, and
  a `content` snippet that receives each item.
- `Field` — label, layout, and error wrapper. It does not style descendant
  controls; use the control components and connect errors with `aria-invalid`
  and `aria-describedby`.
- `Input` — Bits UI text input with its own Mantine control styles and a
  bindable `value`.
- `PinInput` — Bits UI PIN input with a bindable `value`, `maxlength`, numeric
  pattern by default, `invalid` and `disabled` states, and Mantine cell styles.
- `Textarea` — Bits UI textarea with its own Mantine control styles and a
  bindable `value`.
- `Checkbox` — Bits UI checkbox with optional `label`, a bindable `checked`
  state, and Mantine styles.
- `Select` — Bits UI single select with `items`, a bindable `value`, optional
  `label` and `placeholder`, `disabled`, `invalid`, `name`, and
  `onValueChange`.
- `Dialog` — Bits UI dialog shell with `open`, `title`, `description`,
  `escapeKeydownBehavior`, `interactOutsideBehavior`.
- `DialogClose` — close button bridge for `Dialog`.
- `DialogActions` — right-aligned action row.
- `MenuRoot`, `MenuTrigger`, `MenuContent`, `MenuItem`, `MenuSeparator` — Bits UI dropdown menu root, trigger, content, items, and separator.

Menus use `MenuRoot` and `MenuTrigger` for the Bits UI root and trigger.

## Styling hooks

Components wrap Bits UI primitives where one exists. Styling uses stable
`data-*` attributes, not internal Bits UI classes.

```css
[data-button-root][data-variant='primary'] {
  background: var(--mantine-primary-color-filled);
}

[data-design-dialog-content] {
  background: var(--mantine-color-body);
}

[data-design-menu-item][data-highlighted] {
  background: var(--mantine-color-gray-1);
}

[data-design-menu-item][data-destructive] {
  color: var(--mantine-color-red-text);
}
```

Custom components expose data attributes in the same style:

- `Field` — `data-field`, `data-field-label`, `data-field-error`, `data-invalid`
- `DialogActions` — `data-dialog-actions`
- `Dialog` — `data-design-dialog-overlay`, `data-design-dialog-content`,
  `data-design-dialog-title`, `data-design-dialog-description`
- `MenuContent` / `MenuItem` / `MenuSeparator` — `data-design-menu-content`,
  `data-design-menu-item`, `data-design-menu-separator`
- `IconButton` — `data-icon-button`
- `SegmentedControl` — `data-segmented-control`, `data-segmented-item`
- `Tabs` — `data-design-tabs`, `data-design-tabs-list`,
  `data-design-tabs-trigger`, `data-design-tabs-content`
- `Input` — `data-input-root`
- `PinInput` — `data-pin-input-field`, `data-pin-input-cells`,
  `data-pin-input-caret`; Bits UI `data-pin-input-cell` scoped by the field
- `Textarea` — `data-textarea-root`
- `Checkbox` — `data-checkbox-field`, `data-checkbox-label`,
  `data-checkbox-root`
- `Select` — `data-design-select`, `data-design-select-label`,
  `data-design-select-trigger`, `data-design-select-chevron`,
  `data-design-select-content`, `data-design-select-viewport`,
  `data-design-select-item`
- `Button` — `data-variant`, `data-full-width`

Do not rely on component class names. They are not styling API.

## Development

```sh
bun install
bun run dev
bun run check
```

The playground is at `http://127.0.0.1:5174`.

## Design rules

- Prefer Bits UI primitives. Build a custom component only when Bits UI has no
  equivalent.
- Style Bits UI parts through stable `data-*` and state attributes, not internal
  classes.
- Give custom components data attributes in the same style.
- Prefer Mantine tokens over local values. Add a custom token only where Mantine
  has no suitable value.
- Keep props and variants small. Add them when a second app needs them.
- Do not add app names, routes, copy, or behavior to this package.
- Do not depend on `mantine-styles` or copy generated Mantine classes.

See `AGENT.md` for the full rules and the new-component checklist.
