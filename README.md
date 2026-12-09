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
    "@austererisk/design": "github:austererisk/design#v0.1.1"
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
</script>

<Field label="Name">
  <input />
</Field>
<Button variant="primary">Save</Button>
```

Available components:

- `Button` — `variant="default" | "primary" | "destructive"`, `fullWidth`.
- `IconButton` — `label`, square icon button, 28px desktop and 44px mobile.
- `SegmentedControl` — Bits UI `ToggleGroup` with `items`, `value`, `label`,
  `onValueChange`.
- `Field` — label wrapper with Mantine input styles, optional `error` and
  `errorId`.
- `Dialog` — Bits UI dialog shell with `open`, `title`, `description`,
  `escapeKeydownBehavior`, `interactOutsideBehavior`.
- `DialogClose` — close button bridge for `Dialog`.
- `DialogActions` — right-aligned action row.
- `MenuContent`, `MenuItem`, `MenuSeparator` — Bits UI dropdown menu content.

Dialogs keep app forms and actions in the app. Menus keep `DropdownMenu.Root`
and `DropdownMenu.Trigger` in the app.

## Development

```sh
bun install
bun run dev
bun run check
```

The playground is at `http://127.0.0.1:5174`.

## Design rules

- Prefer Mantine tokens over local values.
- Keep props and variants small. Add them when a second app needs them.
- Do not add app names, routes, or copy to this package.
- Components use own class names. Do not copy generated Mantine CSS-module
  classes.
