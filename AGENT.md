# AGENT.md

Rules for `@austererisk/design`. High-level UI principles live in `UI-PRINCIPLES.md`.

## Purpose

This package holds shared headless Svelte behavior primitives for Austere Risk apps. It renders [Vanilla Framework](https://github.com/canonical/vanilla-framework) markup and adds behavior that native HTML does not provide. It is not a component library and ships no CSS.

## SPA and SSG

Every component must work in both a single-page app (SPA) and a statically generated (SSG) app. Treat server rendering as the default during development.

- Do not read `window`, `document`, `localStorage`, `matchMedia`, or other browser globals during component setup. Read them in `onMount` or `$effect` only.
- Do not rely on client-only state for the first render. The server and first client render must match.
- Keep imports safe to evaluate on the server. Do not run browser code at module scope.
- A component that portals content renders it after hydration. Document that in the client-only list.

### Client-only components

- `Dialog` — dialog content is portaled.
- `MenuContent` — menu content is portaled. Other menu parts render normally.

## Source of truth

- Use Vanilla Framework markup and patterns first.
- Use Vanilla Framework Sass modules the consuming app needs. Never import the full framework in an app that needs only part of it.
- Do not ship CSS, tokens, resets, or visual overrides in this package.
- Keep the package as raw Svelte source. There is no package build step.

## Components

1. Use plain Vanilla Framework markup in the app when it provides the behavior.
2. Wrap a Bits UI primitive when interaction behavior is needed.
3. Build a custom Svelte component only when Bits UI has no equivalent.
4. Wrap only behavior. Keep markup in Vanilla Framework classes.

Examples:

- Dialog: wrap `bits-ui` `Dialog`; render `.p-modal`.
- Dropdown menu: wrap `bits-ui` `DropdownMenu`; render contextual menu classes.
- Tabs: wrap `bits-ui` `Tabs`; render `.p-tabs`.
- Buttons, inputs, fields, checkboxes, selects, textareas, tables, segmented controls: plain Vanilla Framework markup in the app. Do not wrap them.

## Markup and styling

- Use Vanilla Framework classes from public docs and examples.
- Do not add component CSS blocks.
- Do not style Bits UI internals or depend on internal classes.
- Do not use package data attributes as visual style hooks.
- Keep data attributes only where behavior or tests need a stable marker.
- Passing a `class` prop must let the app add Vanilla utility classes.

## Component API

Follow `UI-PRINCIPLES.md`.

- Preserve Bits UI props and behavior where the wrapper passes them through.
- Keep props small and app-agnostic.
- Use a snippet for composition where the primitive needs child content.

## New component checklist

1. Check whether Vanilla Framework markup plus native HTML already provides the behavior. If yes, do not add a component.
2. Check whether Bits UI has the primitive. If yes, wrap it.
3. Use Vanilla Framework classes and no CSS block.
4. Confirm the component renders during prerender. Document portals in the client-only list.
5. Add the component to the playground in `src/dev/App.svelte`.
6. Run `bun run check` and `bun run build`.
7. Test in a consuming app before releasing.
8. Update the README component list and bump the package version.
9. Commit, push, tag, and update consuming apps to the new tag.

## Releases

- Do not publish to npm. The package is private and installed from GitHub.
- Use annotated tags such as `v0.9.0`.
- Update consuming apps to a tag, not a branch.
- Update the README install example with the current tag.
- A breaking change removes old exports or changes APIs, so bump the minor version until 1.0.0.
