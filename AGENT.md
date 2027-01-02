# @austererisk/design

Package rules for agents working in this repository.

## Structure

- `src/styles` — tokens, themes, breakpoints, and shared CSS.
- `src/primitives` — styled bits-ui controls and building blocks.
- `src/components` — app-agnostic composites.
- `src/layouts` — SSR-safe page and application shells.
- `src/lib` — shared types, constants, helpers, and stores.
- `src/dev` — local playground.

Product definition lives in consuming apps; see `agent-docs/Agent.md`.

Use relative imports inside `src`. Do not add path aliases or app imports.
`$app/*` is forbidden.

## Usage Rules

- Read `DESIGN.md` before changing UI behavior or component APIs.
- Import `@austererisk/design/styles/global.css` once at the top of each app stylesheet, before app CSS.
- Use tokens from `src/styles`; do not add one-off colors, spacing, or shadows.
- Theme tokens switch from `:root[data-theme="light"]` and `:root[data-theme="dark"]`.
- Use `@tabler/icons-svelte-runes` for icons. Do not add a second icon set.
- Prefer existing primitives and components instead of duplicating controls.
- Keep layouts SSR-safe: no browser APIs, stores, or app imports in `src/layouts`.
- Keep package exports in `package.json` in sync with the source layout.
- `--color-primary` comes from the app's root `app.css`.
- Keep values out of `DESIGN.md`; let the code speak for itself.
- Keep styles scoped to components where possible. Shared CSS files hold only styles repeated across components.
- Content components use container queries for internal layout. Keep viewport media queries in shells, chrome and docs page shells. See `DESIGN.md`.

## Verification

Run `bun run check` and `bun run test` for changes that affect shared code or
component APIs. Use targeted checks for small edits. Keep `README.md` and
`DESIGN.md` aligned with public exports and behavior.
