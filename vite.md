---
title: "Asset Bundling (Vite)"
slug: "vite"
category: "Digging Deeper"
position: 2
description: "OstroJS uses Vite (via @ostro/vite) as the default frontend asset bundler for CSS, JavaScript, and TypeScript client assets, and Ostro Builder (@ostro/builder) "
---

# Asset Bundling (Vite)

## Introduction

OstroJS uses **Vite** (via `@ostro/vite`) as the default frontend asset bundler for CSS, JavaScript, and TypeScript client assets, and **Ostro Builder** (`@ostro/builder`) for compiling the server-side TypeScript application.

When you scaffold a new TypeScript project with `ostro new my-app ts`, both `@ostro/vite` and `@ostro/builder` are pre-configured out of the box.

## Configuration

Vite is configured via `vite.config.ts` (or `vite.config.js`) at the root of your project using the `@ostro/vite` plugin:

::: code-group
```ts [TS]
import { defineConfig } from 'vite';
import ostro from '@ostro/vite';

export default defineConfig({
    plugins: [
        ostro({
            buildDirectory: 'build',
            input: [
                'resources/assets/css/app.css',
                'resources/assets/js/app.ts',
            ],
            refresh: true,
        }),
    ],
});
```
```js [JS]
import { defineConfig } from 'vite';
import ostro from '@ostro/vite';

export default defineConfig({
    plugins: [
        ostro({
            buildDirectory: 'build',
            input: [
                'resources/assets/css/app.css',
                'resources/assets/js/app.js',
            ],
            refresh: true,
        }),
    ],
});
```
:::

If `buildDirectory` is left empty (`''`), Vite outputs assets and `manifest.json` directly into `public/`, and OstroJS automatically checks both `public/<buildDirectory>/manifest.json` and `public/manifest.json`.

## Running Vite & Static Asset Builds

Use the npm scripts defined in `package.json` to build or watch frontend static assets with Vite:

```bash
# Development build
npm run dev

# Watch for file changes during development
npm run watch

# Production static asset build
npm run prod
```

## Loading Assets in Views

In your EJS or HTML view templates, use the `helpers.vite(...)` helper to inject the compiled stylesheet and script tags:

```html
<%- helpers.vite([
    'resources/assets/css/app.css',
    'resources/assets/js/app.ts',
]) %>
```

## TypeScript Server Build (Ostro Builder)

While Vite bundles your frontend static assets, **Ostro Builder** (`@ostro/builder`) compiles your server-side TypeScript application into `.dist/` and copies non-TS assets configured in `tsconfig.json`:

```bash
# Lint and build server TypeScript + assets
npm run build

# Clean .dist and rebuild
npm run build:clean
```

To include or exclude non-TypeScript static assets during `ostro-build`, configure `compilerOptions.assets` in `tsconfig.json`:

```json
{
    "compilerOptions": {
        "outDir": ".dist",
        "assets": {
            "include": ["resources/views/**/*", "public/**/*"],
            "exclude": ["resources/views/**/dummy/*"]
        }
    }
}
```
