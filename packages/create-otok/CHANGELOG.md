# create-otok

## 2.3.5

### Patch Changes

- 027df28: Update runtime dependencies (markdown-it, @clack/prompts, @hono/node-server in the template).

## 2.3.3

### Patch Changes

- 412f319: Update dependencies (hono, preact) and sync scaffold template versions.

## 2.3.1

### Patch Changes

- e3d72da: Update runtime dependencies (hono, oauth4webapi and related packages).

## 2.1.0

### Minor Changes

- Release all public Otok workspace packages as version 2.1.0.

### Patch Changes

- Updated dependencies
  - @kamod-ch/otok-config@2.1.0

## 0.6.1

### Patch Changes

- 8380ef2: Publish the Otok core runtime as `@kamod-ch/otok` because npm blocks the unscoped `otok` package name. Update generated route types, Vite plugin declarations, and scaffold templates to import the scoped core package.

## 0.6.0

### Minor Changes

- 620dce6: Rename the unavailable `@otok/*` npm scope to `@kamod-ch/otok-*` so packages can publish under the kamod-ch organization (e.g. `@otok/vite-plugin` → `@kamod-ch/otok-vite-plugin`).

### Patch Changes

- Updated dependencies [620dce6]
  - @kamod-ch/otok-config@0.3.0

## 0.4.0

### Minor Changes

- Align scaffolded apps with otok / @kamod-ch/otok-vite-plugin 0.4.0 (deferred streaming, cache providers, Edge foundations).

## 0.3.0

### Patch Changes

- e853eb5: Harden Node production deployment with asset cache headers, HOST/graceful shutdown template support, deployment docs, Docker examples, and a production smoke test.
- 019e3fa: Add `_middleware.ts` route middleware scanning and Hono-compatible middleware execution for Otok loaders, actions, and rendering.
- Complete Phase 1 hardening and Phase 2 foundations: validationError helper, parseHtml testing utilities, Edge-safe createOtokWorkerApp, opt-in streaming SSR shells, CSRF recipes, examples CI, multi-browser Playwright, and docs sync.
- 5bef6c4: Add route actions with `actionData`, form method override support, opt-in progressive form submissions through soft navigation, and a route-level `client = true` escape hatch for no-island enhanced routes.
- f323daa: Add release automation metadata, package READMEs, and publishability checks for the Otok packages.
- 5a3751f: Add a typed `route()` URL builder to `virtual:otok-routes`, generated route file patterns, and runtime URL encoding for dynamic, catch-all, optional, grouped, query, and hash routes.
