---
title: "Installation"
slug: "installation"
category: "Getting Started"
position: 0
description: "OstroJS is a web application framework with a syntax that is both expressive and beautiful. A web framework gives your application structure and a starting poin"
---

# Installation

## Meet OstroJS

OstroJS is a web application framework with a syntax that is both expressive and beautiful. A web framework gives your application structure and a starting point, allowing you to concentrate on building something wonderful while we sweat the specifics.

OstroJS aims to provide a fantastic developer experience while also delivering strong features like an expressive database abstraction layer, queues and scheduled tasks, unit and integration testing, and more.

OstroJS is a framework that can grow with you, whether you're new to NodeJS or web frameworks or have years of expertise. We'll guide you through your initial steps as a web developer or give you a boost as you advance your skills. We're excited to see what you come up with.

## Why OstroJS ?

When developing a web application, you may use a number of tools and frameworks. We think, however, that OstroJS is the finest framework for creating modern, full-stack online applications.

**A Framework for Progressive**  
OstroJS is a "progressive" framework, as we like to call it. That is to say, OstroJS improves along with you. If you're new to web development, OstroJS's extensive library of tutorials and instructions can help you get started without feeling stressed.

**A Framework That Scales**  
OstroJS is a very scalable framework. Horizontal scaling with OstroJS is a simple because to NodeJS's scaling-friendly architecture and OstroJS's built-in support for fast, distributed caching systems like Redis. In fact, OstroJS apps can manage hundreds of millions of requests each month with ease.

**A Community-Based Approach**  
OstroJS brings together the greatest NPM packages to create the most powerful and developer-friendly framework available.

## Node 22.0.0 Required

The new minimum `NodeJS` version is now `22.0.0` require to run OstroJS application.

## Installation Via NPM

If you already have NodeJS and NPM installed on your machine, you may use `NPM` to start a new OstroJS project. After the application has been constructed, use the Assistant CLI's to run OstroJS commands.

## Installation Via NPX

If you already have NodeJS (>=22.0.0) and NPM installed, you can scaffold a new OstroJS application without installing globally using `npx`:

```bash
# TypeScript (default)
npx @ostro/installer new example-app
cd example-app
npm run server:start

# JavaScript
npx @ostro/installer new example-js-app --format js
cd example-js-app
node app.js
```

### The OstroJS Installer

You can install the OstroJS Installer globally via NPM (provides both `ostro` and `craft` CLI commands):

```bash
npm install -g @ostro/installer

# Create a TypeScript application (default: ts + vite)
ostro new example-app
cd example-app
npm run server:start

# Create a JavaScript application
ostro new example-js-app js
cd example-js-app
node app.js
```

## CLI Options & Commands

The `@ostro/installer` CLI (`ostro` / `craft`) supports the following commands and options:

**Available Commands**

-   `ostro new [options] <name> [format]` — Create a new OstroJS application.
-   `ostro assistant [options] [commands...]` — Run application assistant commands inside an existing project.
-   `ostro help [command]` — Display help for a command.

**`ostro new` Arguments & Options**

-   `<name>` — Name (and directory) of the application.
-   `[format]` — Positional format argument (`js` or `ts`).
-   `--format <type>` — Format of the application framework: `"js"` or `"ts"` (default: `"ts"`).
-   `--builder <type>` — Frontend asset bundler: `"vite"` or `"mix"` (default: `"vite"`).
-   `--dev` — Installs the latest `"development"` release.
-   `--force` — Forces installation even if the target directory already exists (default: `false`).
-   `-h, --help` — Display help for the command.

**Examples**

```bash
# TypeScript + Vite (default)
ostro new my-ts-app
ostro new my-ts-app ts --builder vite

# JavaScript + Vite
ostro new my-js-app js
ostro new my-js-app --format js --builder vite

# TypeScript + Mix or JavaScript + Mix
ostro new my-ts-mix-app --format ts --builder mix
ostro new my-js-mix-app --format js --builder mix

# Overwrite existing directory or install development release
ostro new my-app --force
ostro new my-app --dev

# Run assistant commands via CLI
ostro assistant --help
```

## Building with Ostro Builder (TS) & Vite

For TypeScript applications, OstroJS includes **Ostro Builder** (`@ostro/builder`, providing the `ostro-build` CLI) to compile TypeScript and copy views, public files, and static assets into `.dist/`.

```bash
# Build frontend static assets with Vite
npm run dev        # development build (vite build)
npm run prod       # production build (vite build)

# Build TypeScript server application with Ostro Builder
npm run build      # runs: eslint . && ostro-build
npm run build:clean

# Run directly with ostro-build CLI
npx ostro-build
npx ostro-build --app
npx ostro-build --lib --prepare
```

**Starting the Server**

```bash
# TypeScript (direct via ts-node)
npm run server:start   # or: npx ts-node app.ts

# TypeScript (compiled production build)
node .dist/app.js

# JavaScript
node app.js
```
