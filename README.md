# @austererisk/design

Headless Svelte behavior primitives that render [Vanilla Framework](https://github.com/canonical/vanilla-framework) markup.

The package is app-agnostic. It does not ship base CSS or visual styling; apps import the Vanilla Framework Sass modules they use. The package holds only interaction shells that native HTML cannot provide.

## Install

Add the GitHub tag to the app `package.json`, along with Vanilla Framework and Sass:

```json
{
  "dependencies": {
    "@austererisk/design": "github:austererisk/design#v0.9.0",
    "vanilla-framework": "^4.62.4"
  },
  "devDependencies": {
    "sass": "^1.84.0"
  }
}
```

## Styles

Import only the Vanilla Framework modules the app uses in one Sass entry, for example `src/app.scss`:

```scss
@use 'vanilla-framework/scss/vanilla' as vf;

@include vf.vf-base;
@include vf.vf-p-buttons;
@include vf.vf-p-modal;
@include vf.vf-p-tabs;

:root.is-light {
  color-scheme: light;
}
:root.is-dark {
  color-scheme: dark;
}
```

Do not use `@include vanilla` or the prebuilt full stylesheet. Include each pattern module that the markup uses, and remove modules when the app stops using them. Set `is-light` or `is-dark` on the root element.

## Components

```svelte
<script lang="ts">
  import Dialog from '@austererisk/design/components/Dialog';
  import DialogActions from '@austererisk/design/components/DialogActions';
</script>

<Dialog bind:open title="Example">
  <p>Dialog body.</p>
  <DialogActions>
    <button type="button" class="p-button" onclick={() => (open = false)}>Close</button>
  </DialogActions>
</Dialog>
```

Available components:

- `Dialog` — Bits UI dialog behavior with Vanilla `.p-modal` markup. Props: `open`, `title`, `description`, `escapeKeydownBehavior`, `interactOutsideBehavior`.
- `DialogClose` — close trigger bridge for `Dialog`.
- `DialogActions` — Vanilla `.p-modal__footer` action row.
- `MenuRoot`, `MenuTrigger`, `MenuContent`, `MenuItem` — Bits UI dropdown behavior with Vanilla contextual menu markup.
- `Tabs` — Bits UI tabs behavior with Vanilla `.p-tabs` markup. Props: `items`, `value`, `label`, `onValueChange`, and a `content` snippet.

Buttons, inputs, fields, checkboxes, selects, textareas, tables, and segmented controls are plain Vanilla Framework markup. Do not add wrappers for them.

## Data attributes

The package keeps stable markers for behavior and tests:

- `Dialog` — `data-design-dialog-content`, `data-design-dialog-title`, `data-design-dialog-description`
- `DialogActions` — `data-dialog-actions`
- `MenuContent` / `MenuItem` — `data-design-menu-content`, `data-design-menu-item`
- `Tabs` — `data-design-tabs`, `data-design-tabs-list`, `data-design-tabs-trigger`, `data-design-tabs-content`

Do not use these markers as visual style hooks. Style with Vanilla Framework classes.

## Development

```sh
bun install
bun run dev
bun run check
bun run build
```

The playground is at `http://127.0.0.1:5174`.

## Design rules

- Use Vanilla Framework markup and modules first. Add a component only when native HTML plus Vanilla markup cannot provide the behavior.
- Wrap Bits UI for keyboard, focus, and portal behavior when needed. Do not recreate it.
- Do not ship CSS, tokens, resets, or visual overrides in this package.
- Do not override Vanilla Framework internal styles from a consuming app or this package.
- Keep props and variants small. Add them when a second app needs them.
- Do not add app names, routes, copy, or app-specific behavior to this package.

See `AGENT.md` for package rules and the new-component checklist.
