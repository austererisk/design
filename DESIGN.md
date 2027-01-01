# UI Design System

Shared tokens, primitives, components and layouts used across Austere Risk apps.
This file gives high-level guidance; the code owns exact values, props and
implementation details. App-specific UI belongs in the app.

## Principles

- Use shared tokens, primitives and components; never add one-off colours,
  spacing, shadows, typography or controls.
- One control per job: no parallel checkbox, switch, avatar or card styles.
- Server-render safe: shared layouts use no browser APIs, stores or app imports;
  responsive behaviour is CSS-only.
- Minimal UI: no redundant controls and no unexplained empty space.
- No taglines, helper text, descriptions, hints or captions unless explicitly
  requested. Labels, placeholders and actions carry the meaning. If a screen
  needs explanation, fix the layout.

## Modern web guidance

Use the `modern-web-guidance` skill before writing HTML, CSS or client-side UI.
Follow its recommended platform patterns and fallbacks instead of adding new
dependencies, polyfills or parallel controls.

## Layout

| Path             | Contents                                    |
| ---------------- | ------------------------------------------- |
| `src/styles`     | Tokens, themes, breakpoints, shared CSS     |
| `src/primitives` | Styled bits-ui wrappers and building blocks |
| `src/components` | App-agnostic composites                     |
| `src/layouts`    | SSR-safe page and application shells        |
| `src/lib`        | Types, constants, helpers, generic stores   |

Consume the package through its public exports. Use relative imports inside
`src`. Shared modules belong here only once more than one app needs them.

## Tokens

Follow the [Primer color considerations guidance](https://primer.style/accessibility/design-guidance/color-considerations/).

- Use shared tokens for colour, typography, spacing, borders, radii, shadows,
  motion and stacking. Do not hardcode raw values in components.
- Root feedback (toasts and overlay panels) stacks above `BlankPage` progress
  surfaces so messages stay visible and clickable during opening and error
  screens. Modals, dropdowns, shell chrome, alerts and tooltips stack above
  feedback; use the shared stacking tokens instead of local z-index values.
- Use named spacing tokens or the stack utilities for layout rhythm.
- Content text (body, data, controls and interactables) is 14px across
  breakpoints. Use heading/subheading display tokens for 16px and larger; do not
  scale content text up. Chrome metadata such as version labels may use the
  shared `sm` token, the smallest font size. A `DataList` value may use only the shared `sm` or `md` font-size
  tokens. Change shared
  type scale through tokens, not local component sizes.
- Semantic headings use the shared heading scale tokens. Keep heading levels in
  order and do not set local heading sizes in app components. Shared header
  variants own the display scale: use `PageHeader` for page titles, `PageHero`
  for marketing heroes, `DocsPageHeader` for docs topics and `SectionHeader`
  for in-page sections instead of overriding heading sizes locally.
- Focus changes border colour using the shared focus token. Do not add focus
  rings, outlines or offsets.
- Never change font tracking or letter spacing. Headings use sentence case;
  keep product names title-cased and do not apply `text-transform` to headings.
- Use semibold (600) for headings and medium (500) for bold inline emphasis.
  Never use bold (700).
- Keep related text closer together than surrounding content, and make vertical
  text spacing slightly tighter than horizontal spacing using line-height.
- The shared font family is Inter. The package bundles the latin 400, 500 and
  600 files with fallbacks to the system font stack; do not add weights or
  subsets without a product need.
- The host app supplies the primary brand colour; package components consume the
  shared primary token instead of assuming a fixed colour.

## Theme

- Support light, dark or system. Default to system.
- Persist an explicit choice locally and apply it before first paint.

## Layout shells

Follow the [Primer app-like web experiences accessibility guidance](https://primer.style/accessibility/design-guidance/app-like-web-experiences/).

`Shell` owns the shared region layout and fills no content itself. Apps provide
regions with snippets. Keep route data, app state and client-only chrome in the
app.

- Variants select which regions are active and how they are arranged. Render
  inactive regions out of layout without removing them from the document when
  layout or accessibility relies on their presence.
- Regions without content remain visible as skeleton placeholders so layout
  gaps are obvious during development.
- The shell owns every outer edge and shared separator. Inner chrome must not
  redraw a separator that belongs to a shell region.
- Main content has no default gutter; routes and content components own their
  padding so tables and full-bleed content can sit flush.
- Responsive region order is defined by the shell and follows the reading order.
  Apps choose variants deliberately rather than positioning regions locally.
- Dashboard `Shell` accepts `secondary`, `secondaryOpen`, and
  `secondaryOnClose` snippets/callbacks. The shell owns the desktop secondary
  column and the mobile secondary modal; a trigger on the right of the breadcrumbs bar opens the mobile modal. Route menus stay in the app. Use `PageBanner` for
  page-level notices and `Toast` or
  `OverlayPanel` inside the overlays region for fixed feedback.
- On mobile, dashboard `footer` is hidden when a `mobileNav` snippet is present.
  If no `mobileNav` snippet is supplied, `footer` occupies the bottom row and
  the reserved mobile navigation row is removed.

## Responsive components

Viewport breakpoints describe the device shell. Content components respond to
their available width because apps place them in split panes, asides, cards and
dialogs.

- Components that change internal arrangement use container queries on a named,
  width-bearing wrapper. A container cannot query itself, so put the layout
  inside it.
- Keep intrinsic wrapping as the first line of defence. Content must not overlap
  before the compact layout applies.
- Compact layout follows the mobile arrangement: stack regions, wrap rows and
  make actions full width where appropriate.
- Keep spacing and control-size tokens tied to the viewport. A narrow desktop
  pane is not necessarily a touch device.
- Keep viewport media queries in `Shell`, chrome and docs page shells. Responsive
  container queries belong in content components and their shared composites.

## Typography and prose

Follow the [Primer truncation accessibility pattern](https://primer.style/accessibility/patterns/truncation/).

- Font size budgets depend on the product surface:
  - Private dashboards and business apps use only three sizes: `sm` for
    description text, field labels and metadata; `md` for everything else; and
    `lg` for headings.
  - Public websites, marketing sites and similar pages use only four sizes:
    `md` for everything else; `lg` for card titles; `xl` for section headers;
    and `2xl` for page heroes.
  - Do not use other font sizes.
- Wrap rendered content in the shared prose container. The prose stylesheet is
  the single source for headings, lists, tables, links, quotes, code blocks and
  editor content; do not ship a second editor stylesheet.
- Use the shared rich-text editor for rich text. It owns its editor chrome
  (including the shared bullet list, numbered list, and link toolbar) and
  inherits prose typography.
- Preserve image aspect ratios. Do not crop content images with fixed-height
  containers or forced cover sizing unless the design calls for a media crop.
- Use shared breadcrumb, settings and confirmation building blocks instead of
  recreating their layouts locally. `Breadcrumbs` keeps the home icon and every
  trail segment visible at mobile widths, truncating segment text instead.
  `TitleDescriptionHeader` owns the shared
  title, description and optional action row; use it for cards, settings
  sections and page section headers. `SettingsPage` provides the full-width
  settings column without outer padding. `SettingsSection` spans full width
  with only a bottom border, places title and description on the left and an
  optional action snippet on the right (stacked in a narrow container), and
  accepts complex content as children and keeps its section padding at every
  breakpoint.
- Inline monospaced text inside regular copy uses 0.9em; code blocks inherit
  their block size.
- Align inline icons with the first line of text. Multi-line icons use a one
  line-height box centered to the first line, never a fixed pixel offset.

## Icons

- Use the shared icon set and its stroke token; never set a local stroke width.
- Icons beside text optically match the text size and align to its first line.
- Use one consistent close/cancel/clear icon everywhere.
- Size icons with the shared icon tokens; do not set local icon sizes.
- Filled glyphs use fill; outline glyphs use stroke.
- Raw SVG strings passed to shared `svg` props are trusted markup; sanitize
  config-provided strings before passing them to shared controls.
- Icon-only controls need an accessible label and a tooltip. Visible labels do
  not need a duplicate tooltip.
- Icon-only buttons in toolbars, footers, app headers and other chrome are not
  outlined.
- All icons are Tabler icons

### Standard Icons

| Tabler        | Description                               |
| ------------- | ----------------------------------------- |
| copy          | copy button (not yet copied)              |
| copy-check    | copy button (copied ok - hold for 2000ms) |
| dots-vertical | actions dropdown menu triggers            |

## Avatars

- Use the shared avatar component; avatars are borderless.
- Teams, groups or organisations: square with small-radius corners. Team colour
  sits behind initials. Logos use the secondary background colour with the logo
  slightly inset. New teams start with a random palette colour; colour is
  optional.
- Users or people: circular. Show the image when supplied; otherwise show the
  user colour and initials.

## Buttons

Follow the [Primer links and buttons accessibility guidance](https://primer.style/accessibility/design-guidance/links-and-buttons/).

- Use the shared button component for actions and navigation links. Keep a
  label available; dense rows use the shared table action control instead of a
  local compact size.
- Render navigation as links so routes can preload. Use programmatic navigation
  only after mutations or when a redirect is unavoidable.
- Stretch buttons only when they fill a column or tool row; otherwise keep them
  content-sized.
- Group related controls when they share one surface. Use tabs for content
  panels, toggle groups for state, and separate actions for independent
  operations.
- Filled primary buttons use the shared primary fill with the shared light
  foreground. Never hardcode button text colour.
- Copy controls use the copy icon and switch to a confirmation icon only while
  copied. Dense table actions use the shared table action button.

## Forms

Follow the [Primer forms guidance](https://primer.style/product/ui-patterns/forms/).

- Use the shared form grid and span utilities rather than bespoke grid layouts.
  Spans collapse in narrow containers.
- Use the shared select field for a closed, non-growing option set. Use the combobox
  for searchable or user-grown lists.
- Disable browser autocomplete on fields by default. Pass an explicit autocomplete
  token only when the field requests that data.
- Use the shared colour field for colour input. It shows the selected colour
  and opens the native picker; colours commit on change.
- Let a select own its open state and bind to it. Do not pass a non-bindable
  fallback that re-closes the control on parent renders.
- Use the shared checkbox as the only boolean control. Do not add switches, a
  second native checkbox style or a filled box.
- Avatars follow the shared avatar rules and always use the shared avatar
  component.
- Use the shared card as the only card surface instead of local wrappers. Cards
  are never nested and never placed inside dialogs.
- Every field accepts an error, renders it through the shared error component
  and exposes invalid state accessibly. A disabled control needs a visible
  reason. Keep validators pure and locale-free, and translate messages once.
- Focus the obvious next field automatically: the first field of a dialog or
  newly revealed form, the only input in a create form, or the input replacing a
  committed row. Never autofocus on route load, when focus is already elsewhere,
  when the field is off-screen or on touch layouts where the keyboard would
  cover the form. Confirmation dialogs focus the safe action, not a destructive
  one.

### Editing existing records

Edit in place on blur, check or change; an explicit Save form is the exception.

- Text fields keep a mount-seeded draft and commit on blur when changed and
  valid. Checkboxes, selects and colours commit immediately.
- Reseed drafts from the persisted value after remote changes. Do not feed live
  query values back into an active input, and do not mount before the row loads.
- Use controlled fields only for create forms, filters, confirm dialogs and
  explicit Save drafts. Persist changed fields directly and alert on errors only.
- Keep explicit actions for create, delete, confirm and destructive flows. Every
  delete action must have a confirmation step.

## Loading

Follow the [Primer loading guidance](https://primer.style/product/ui-patterns/loading/).

## MessageBlock and empty states

Follow the [Primer placeholders guidance](https://primer.style/accessibility/patterns/placeholders/).

Use `MessageBlock` for persistent in-page copy: empty states, permission notices,
loading hints and state-explaining errors.

- Loading hints stay bare: no surface or background, secondary text colour and
  centred in the available space by their parent layout.
- Use a title only for a real heading; severity already conveys tone. Notice
  actions are text-only.
- Actions sit inline in a footer, justified to the right at the bottom of the
  block. Action buttons always use the text variant and the message block
  severity, with no outline. Pass `details` to show a discreet collapsed
  disclosure inline on the left of the actions; revealing it shows the value
  with a copy button at the bottom.
- Size message blocks to their content unless they sit in a form row, where
  they span the available width.
- Every empty region is explained and distinguishes empty from loading. Center
  content-sized empty states in both axes.
- Show a filter/sort control or an empty state for the same empty source list,
  never both. Keep filters when they match nothing and keep create actions.
  Dense inline hints are not empty states.

## Alerts

Follow the [Primer notification messaging guidance](https://primer.style/product/ui-patterns/notification-messaging/).

Action outcomes such as success, failure, validation and copy feedback may use
inline banners, status text, or field errors near the action, or toasts where
appropriate. Persistent in-page state copy still uses `MessageBlock`.

- Use the shared alert variants for toasts: `info`, `success`, `warning`,
  `error` and `confirmation`. `Toast` uses the shared severity tones for its
  surface; the alert stack adds the `confirmation` variant with actions.
- `AlertPortal` and the alert stack are optional toast APIs. Mount the alert
  portal at most once per interactive app root, and never in prerendered pages.
- Use the shared alert timeout constant and keep the progress indicator paused
  while hovered or focused.

## Severity

Severity expresses state consistently across message blocks, alerts and
buttons. Do not invent local severity colours.

- `default` is neutral and most common.
- `info`, `success` and `warning` convey those states; `error` means failure or
  destructive confirmation.
- A field error describes input to fix. A value colour tones only that value
  and is independent of severity.

## Lists

- Use `DataList` for record lists without columns. Items stack vertically and
  adapt to mobile, desktop and narrow containers such as Kanban cards.
- Items share one minimum row height whether they have a trailing action or not.
- Each item contains properties. Property props use shared tokens:
  `weight` maps to font-weight tokens, `size` accepts only `sm` and `md`, and
  `color` maps to severity text tokens for text and icon colour.
- Pass Tabler icons through `icon`; icons render in front of the value and
  inherit its colour. Use `component` to replace plain value text with a custom
  Svelte component.
- An item can be a navigation link through item `href` or show a trailing
  `action` component on the right. An item cannot set both `href` and `action`;
  it can also set neither.
- `DataList` always draws a complete border with rounded corners. Items have a
  bottom divider except for the last item.
- Keep app field names, status maps and field filtering out of `DataList`. Apps
  build items from their own data layer.

## Tables

- Put actions first as an icon-only shared table action control with a tooltip.
- Let primary text grow; keep actions, numbers, colours and icons compact.
- Use bordered tables by default. Remove the border only for full-bleed tables.
  Enable row hover when rows open a record. Sticky table headers and sticky card
  headers use a border to separate them from scrolling content.
- No textareas in cells; multi-line editing belongs in a detail view. Cell
  controls use the shared cell field style.
- Print styles hide chrome controls while keeping select triggers and readable
  control size. Keep phone-specific rules screen-scoped.

## Mobile

- Use one column and one reading order from top to bottom. Do not place panes
  side by side; stack content and collapse form grids.
- Size touch targets from the shared mobile height tokens. Grow the hit area,
  never shrink the glyph.
- QR codes use the available width with shared spacing.
- Navigation items with destinations are links, not buttons, so routes preload.
- Non-modal drawers such as `MobileNav` and the docs drawer use the shared
  `Drawer` primitive: a native `<dialog>` opened with `show()`, so surrounding
  shell chrome stays interactive, with focus movement, trapping and restoration
  handled in one place. `Drawer` supports `sheet`, `full` and edge `side`
  variants; `side` accepts `left` or `right`. The side variant fills the
  viewport height and uses the drawer width token; callers supply any backdrop
  they need.
- The `MobileNav` drawer omits items already shown in the bottom bar, so each
  destination appears once.

## Breakpoints

Responsive CSS uses the shared phone, tablet and desktop ranges from
`src/styles/breakpoint-*.css`. Scope screen media queries with `screen and`;
print uses `@media print`.

## Motion and overlays

Follow the [Primer motion and animation accessibility guidance](https://primer.style/accessibility/design-guidance/motion-and-animation).

- Prefer shared transition helpers and motion tokens. Respect reduced-motion
  preferences and avoid inventing new durations.
- `Shell` names route regions for document view transitions, so only main,
  secondary, breadcrumb, banner and toc content crossfade while persistent
  header, sidebar, footer and navigation chrome stay still.
- Never transition colours on hover; colour changes are immediate. Animate
  opacity, transform or size instead.
- Collapsible content keeps its content size while closing so surrounding
  content does not shift.
- Detail panels slide in from the edge. Drawers expand while staying mounted;
  keep surrounding lists mounted beside open details and never swap the whole
  shell.
- Menus animate their content. When a primitive needs enter/exit animation,
  keep content mounted internally rather than replacing the surrounding shell.
- Use the shared native dialog primitives for app dialogs and confirmations.
  Never add dialog roles, modal attributes or manual focus traps to a native
  modal. Mount one host per app and pass route-scoped context from the opener.
  Use dismiss-only confirmation configuration where needed and keep confirm
  action errors in the caller. Never conditionally render a dialog; keep it
  mounted and drive visibility with its open prop.
- Use the shared `MobileNav`, `PageTree`, `Sidebar`, `DashboardHeader`,
  `ContextSwitcher`, and map primitives instead of recreating their region
  classes in an app. `ContextSwitcher` owns the header context picker for
  workspaces, teams or groups; apps provide context items and a leading visual
  snippet.
- `MapOverlay` placements reserve `top-start` for the feature list, `top-end`
  for map tools, `bottom-start` for coordinate readout, and `bottom-end` for
  map status so overlays do not cover each other or the map menu.
- Keep dropdowns above modal surfaces and shell chrome above dropdowns. Use the
  shared tooltip helper for tooltip delay, dismissal and placement.

## Drag and drop

Follow the [Primer drag and drop accessibility pattern](https://primer.style/accessibility/patterns/drag-and-drop/).

- If drag-and-drop is added, keep drop areas mounted and persist ordering in the
  app.

## Copy and extras

- Users never see technical terms (encoding formats, library or product names,
  storage engines or other internals). Prefer product language. Logs may name
  internals; visible UI may not.
- Help links may open a registered help document in a modal through `HelpLink`,
  or use a full-page or local help route. Omit them when no help content ships.
- Fixed website shells must unwind to static flow for print.
