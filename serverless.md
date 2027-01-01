---
title: "Serverless"
slug: "serverless"
category: "Getting Started"
position: 4
description: "OstroJS provides @ostro/serverless to run your OstroJS HTTP application inside serverless environments (such as AWS Lambda + API Gateway) without rewriting your"
---

# Serverless

## Introduction

OstroJS provides `@ostro/serverless` to run your OstroJS HTTP application inside serverless environments (such as AWS Lambda + API Gateway) without rewriting your routes, middleware, or controllers.

## Installation

Install `@ostro/serverless` in your OstroJS project:

```bash
npm install @ostro/serverless
```

## Configuration & Usage

Create a serverless entrypoint (e.g. `lambda.ts` or `lambda.js`) that wraps your application entry with `Serverless` and exports the `handler`:

::: code-group
```ts [TS]
import Serverless from '@ostro/serverless';

const app = new Serverless({
    serverless: {
        handler: './app',
        platform: 'aws',
        gateway: 'apigw-v2',
    },
});

export const handler = app.handler;
```
```js [JS]
const Serverless = require('@ostro/serverless');

const app = new Serverless({
    serverless: {
        handler: './app',
        platform: 'aws',
        gateway: 'apigw-v2',
    },
});

exports.handler = app.handler;
```
:::

## Building for Serverless Deployment

For TypeScript applications, compile your server code with `npm run build` (`ostro-build`) and bundle frontend static assets with `npm run prod` (`vite build`) before packaging your serverless artifact:

```bash
npm run prod
npm run build
```
