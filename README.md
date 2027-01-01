# @austererisk/design

Shared Svelte 5 UI package for Austere Risk apps: design tokens, global styles,
bits-ui primitives, app-agnostic components, and SSR-safe layouts. The package
is app-agnostic; app-specific layout and behavior stay in each app.

See [DESIGN.md](./DESIGN.md) for the design system rules and component usage
guidelines.

## Install

Use the package from a local checkout while developing:

```json
{
  "dependencies": {
    "@austererisk/design": "link:../design"
  }
}
```

Import the global stylesheet once, before app styles:

```svelte
<script lang="ts">
  import '@austererisk/design/styles/global.css';
</script>
```

Set the theme on the root element:

```html
<html data-theme="light"></html>
```

Use `dark` for dark mode.

## Imports

The package exports source files directly:

- `@austererisk/design/styles` and `@austererisk/design/styles/*`
- `@austererisk/design/primitives/*`
- `@austererisk/design/components/*`
- `@austererisk/design/layouts/*`
- `@austererisk/design/lib/*`

Use `@tabler/icons-svelte-runes` for icons:

```ts
import IconPlus from '@tabler/icons-svelte-runes/icons/plus';
```

## Examples

```svelte
<script lang="ts">
  import Shell from '@austererisk/design/layouts/Shell.svelte';
  import Button from '@austererisk/design/primitives/buttons/Button.svelte';
  import Card from '@austererisk/design/primitives/card/Card.svelte';
  import TextField from '@austererisk/design/primitives/fields/TextField.svelte';
  import Textarea from '@austererisk/design/primitives/fields/Textarea.svelte';
  import SelectField from '@austererisk/design/primitives/fields/SelectField.svelte';
  import ColorField from '@austererisk/design/primitives/fields/ColorField.svelte';
  import CheckBox from '@austererisk/design/primitives/CheckBox.svelte';
  import ToggleGroup from '@austererisk/design/primitives/ToggleGroup.svelte';
  import Tabs from '@austererisk/design/primitives/Tabs.svelte';
  import DropdownMenu from '@austererisk/design/primitives/DropdownMenu.svelte';
  import ContextSwitcher from '@austererisk/design/components/ContextSwitcher.svelte';
  import DataList from '@austererisk/design/components/DataList.svelte';
  import Table from '@austererisk/design/primitives/table/Table.svelte';
</script>

<Button label="Save" variant="primary" onclick={save} />
<Button label="Add" icon={IconPlus} iconOnly variant="transparent" onclick={add} />
```

```svelte
<DataList
  aria-label="Records"
  items={[
    {
      id: 'record-a',
      properties: [
        { value: 'Alpha', size: 'md', weight: 'semibold' },
        { label: 'Status', value: 'Complete', color: 'success' }
      ]
    }
  ]}
/>
```

```svelte
<Shell
  variant="dashboard"
  secondaryId="section-panel"
  secondaryLabel="Section menu"
  secondaryOpen={menuOpen}
  secondaryOnClose={closeMenu}
>
  {#snippet header()}Header{/snippet}
  {#snippet sidebar()}Navigation{/snippet}
  {#snippet secondary()}Section menu{/snippet}
  {#snippet main()}Content{/snippet}
</Shell>
```

Rich text uses ProseKit with the shared `.prose` styles. Editable editors render
the shared toolbar with bullet list, numbered list, and link controls:

```svelte
<script lang="ts">
  import RichTextEditor from '@austererisk/design/components/rich-text/RichTextEditor.svelte';
  import type { RichTextContent } from '@austererisk/design/lib/rich-text.ts';

  let editor = $state<{ getContent(): RichTextContent } | null>(null);
  const content: RichTextContent = {
    type: 'doc',
    content: [{ type: 'paragraph', content: [{ type: 'text', text: 'Hello' }] }]
  };
</script>

<RichTextEditor bind:this={editor} {content} editable />
```

`editable` is read when the editor mounts; remount to switch between editable
and read-only. Call `editor?.getContent()` to read document JSON for saving.

Shared dialog, breadcrumb and settings building blocks:

```svelte
<script lang="ts">
  import Breadcrumbs from '@austererisk/design/components/chrome/Breadcrumbs.svelte';
  import ConfirmDialog from '@austererisk/design/components/dialogs/ConfirmDialog.svelte';
  import SettingsPage from '@austererisk/design/components/settings/SettingsPage.svelte';
  import SettingsNav from '@austererisk/design/components/settings/SettingsNav.svelte';
  import SettingsSection from '@austererisk/design/components/settings/SettingsSection.svelte';
  import Dialog from '@austererisk/design/primitives/dialog/Dialog.svelte';
  import IconHome from '@tabler/icons-svelte-runes/icons/home-2';

  let confirmOpen = $state(false);
  const items = [
    { label: 'Home', url: '/', icon: IconHome },
    { label: 'Settings', url: '/settings' },
    { label: 'General' }
  ];
  const sections = [
    { label: 'General', href: '/settings/general' },
    { label: 'Members', href: '/settings/members' }
  ];
</script>

<Breadcrumbs {items} />
<SettingsPage>
  <SettingsNav items={sections} activePath="/settings/general" />
  <SettingsSection title="General" description="Team details.">
    {#snippet action()}
      <button>Edit</button>
    {/snippet}
    <p>Section content</p>
  </SettingsSection>
</SettingsPage>
<Dialog bind:open={confirmOpen} title="Title" description="Description">Body</Dialog>
<ConfirmDialog
  bind:open={confirmOpen}
  title="Delete item"
  description="This cannot be undone."
  confirmLabel="Delete"
  onConfirm={remove}
/>
```

`Dialog` wraps the native `<dialog>` element with `showModal()` and a
`bind:open` state. Pass a `headerActions` snippet for controls beside the
dialog title. `ConfirmDialog` adds the shared error slot and Cancel / confirm
actions. `SettingsPage` owns the full-width settings column; `SettingsSection`
renders a full-width section with a bottom border, header copy, an optional
action snippet, and optional content.
`SettingsSection`, `Card` and
`TitleDescriptionIcon` share `TitleDescriptionHeader` for the title,
description and action row. It wraps long titles and stacks the action below
the copy when its container is narrow; `level` sets the heading level for
dialogs and page sections. `SettingsNav` uses `NavLink`; pass `nested` when
placing it inside another navigation item. `NavLink` accepts
`depth` for tree-indented links and `expanded` to rotate a tree icon.
`DropdownMenu` accepts an optional `trigger` snippet when a menu needs custom
trigger content, and `triggerProps.class` applies a class to the trigger.
`ContextSwitcher` is the shared header context picker for teams, groups and
workspaces; it wraps bits-ui DropdownMenu directly with custom styles. Pass
`items`, `activeId` and `onSelect`, plus optional `label`, `align`, `open` and a
`leading` snippet for the context avatar or icon. One item renders a static
summary without a menu.

`DataList` renders records as a stacked vertical list with no columns. Each item
contains properties that accept `weight`, `size`, `icon`, `color`, `href` and a
custom `component`. Weight, size and colour use shared tokens; icons are Tabler
components passed by the app. An item can be a navigation link through item
`href` or show a trailing action through item `action`; an item cannot set both.
The list always has a complete border and rounded corners, with bottom item
dividers except on the last item.

Dashboard chrome and overlays are shared too: `DashboardHeader`, `Sidebar`,
`SecondaryPanel`, `MobileNav`, `Drawer` (`sheet`, `full`, or left/right `side` variants),
`PageTree`, `PageBanner`, `Toast`,
`OverlayPanel`, and the `components/map/*` viewport, overlay, feature list,
and status primitives. `PageTree` items without `href` render as static row
labels, and `hideRoot` starts the visible tree at the root's children. `Shell`
owns the dashboard secondary column and the mobile secondary pane; the
`MobileNav` Section control toggles the mobile pane. `PageBanner` renders its
children as supplemental content below the banner message. `Toast` accepts the shared
severity tones;
the alert stack adds the `confirmation` variant.

## Browser support

The shared styles use CSS nesting, `:has()`, `dvh` units and `color-mix()`.
Set the consuming app build target to match the playground:

```ts
// vite.config.ts
export default defineConfig({
  build: {
    cssTarget: ['chrome123', 'safari17.5', 'firefox120']
  }
});
```

## Scripts

Run from the package directory with Bun:

- `bun run dev` — development playground
- `bun run check` — svelte-check
- `bun run test` — Vitest
- `bun run build` — playground production build
