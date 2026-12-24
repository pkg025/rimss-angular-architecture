# RimssApp

RIMSS working-sample app, built with [Angular](https://angular.dev) 22 (Angular CLI 22) on the
`@angular/build` build system.

## Prerequisites

- **Node.js 22+** (`^22.22.3 || ^24.15.0 || >=26`). A `.nvmrc` pins Node 22 — run `nvm use` before any
  `npm`/`ng` command.
- Install dependencies with `npm install`.

## Development server

To start a local development server, run:

```bash
ng serve
```

Once the server is running, open your browser and navigate to `http://localhost:4200/`. The application will automatically reload whenever you modify any of the source files.

## Code scaffolding

Angular CLI includes powerful code scaffolding tools. To generate a new component, run:

```bash
ng generate component component-name
```

For a complete list of available schematics (such as `components`, `directives`, or `pipes`), run:

```bash
ng generate --help
```

## Building

To build the project run:

```bash
ng build
```

This will compile your project and store the build artifacts in the `dist/` directory. By default, the production build optimizes your application for performance and speed.

## Server-side rendering (SSR)

The app is server-rendered via the `@angular/build:application` builder and the `AngularNodeAppEngine`
(see `src/server.ts`). Render modes per route are configured in `src/app/app.routes.server.ts`
(`product/:id` is server-rendered on request; the other routes are prerendered).

To build and run the SSR server:

```bash
ng build
npm run serve:ssr:rimss-app
```

The server listens on `http://localhost:4000`.

> **Security note:** `angular.json` sets `security.allowedHosts` to `["localhost", "127.0.0.1"]` for
> local use. An empty list denies all hosts, so when deploying, add your production domain(s) here.
> This value is baked into the build, so changing it requires a rebuild.

## Running unit tests

Unit tests run on [Vitest](https://vitest.dev) via the `@angular/build:unit-test` builder:

```bash
ng test
```

Business-layer logic (`SearchService`, `PluginRegistry`) is covered by dedicated specs alongside the
component tests.

## Running end-to-end tests

For end-to-end (e2e) testing, run:

```bash
ng e2e
```

Angular CLI does not come with an end-to-end testing framework by default. You can choose one that suits your needs.

## Additional Resources

For more information on using the Angular CLI, including detailed command references, visit the [Angular CLI Overview and Command Reference](https://angular.dev/tools/cli) page.
