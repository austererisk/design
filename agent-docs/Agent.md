# @austererisk/design agent notes

Product definition lives in the consuming apps. This package is not a product
and has no `PRODUCT.md`.

- Package rules: see `../AGENT.md`.
- UI design rules: see `../DESIGN.md`.
- Review findings are fixed as they are found. Do not create a plan file here.
- `jsdom` is pinned to `31.0.1`: `31.3.0` fails to start under Bun with
  `undiciInterceptors.decompress is not a function`. Wait for an upstream fix.
- `typescript` is pinned to `6.0.3`: `svelte-check` still treats TypeScript 7 as
  experimental and requires the `@sveltejs/ts-content-mapper` setup. Wait for
  stable Svelte support.
