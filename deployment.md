---
title: "Deployment"
slug: "deployment"
category: "Getting Started"
position: 3
description: "When you're ready to put your OstroJS application into production, there are a few things you should do to ensure it runs as smoothly as possible. We'll go thro"
---

# Deployment

## Introduction

When you're ready to put your OstroJS application into production, there are a few things you should do to ensure it runs as smoothly as possible. We'll go through some fantastic beginning points in this article for ensuring that your OstroJS application is correctly deployed.

## Server Requirements

There are a few system requirements for the OstroJS framework. You need make sure your web server has the following version of `NodeJS >=22.0.0`

## Server Configuration

### Nginx

You may use the following configuration file as a starting point for setting your web server if you're deploying your application to a server that runs Nginx. Depending on your server's configuration, this file will most likely need to be modified.

```nginx
server {
    server_name www.example.com;
    location / {
            proxy_pass http: //localhost:8080; # your app's port
            proxy_http_version 1.1;
            proxy_set_header Upgrade $http_upgrade;
            proxy_set_header Connection 'upgrade';
            proxy_set_header Host $host;
            proxy_cache_bypass $http_upgrade;
    }
}
```

## Debug Mode

The debug option in your config/app.ts configuration file controls how much error information is presented to the user. This option is set by default to respect the value of the APP DEBUG environment variable contained in your.env file.

**This value should always be** `**false**` **in your production environment. You risk exposing sensitive configuration data to your application's end users if the** `**APP_DEBUG**` **option is set to** `**true**` **in production.**

## Optimization

If you set `VIEW_CACHE` to true, you will save time by not having to rebuild the view file for each request.

## Building for Production

Before deploying your OstroJS application to production, build your frontend static assets with **Vite**, and if your project uses TypeScript, compile your server code with **Ostro Builder** (`@ostro/builder`).

**1\. Build Frontend Static Assets (Vite — TS & JS)**

```bash
npm run prod
```

This runs `vite build` using `vite.config.ts` (TypeScript projects) or `vite.config.js` (JavaScript projects) and outputs compiled CSS, JS, and `manifest.json` into `public/build` (or directly into `public` if `buildDirectory` is empty).

**2\. Build & Start Server (TypeScript vs. JavaScript)**

*TypeScript Projects (`ostro new my-app ts`):*

```bash
# Option A: Lint, compile TypeScript, and copy views/assets into .dist/
npm run build

# Start compiled production server
node .dist/app.js

# Option B: Run TypeScript directly via ts-node
npx ts-node app.ts
```

Use `npm run build:clean` to wipe `.dist/` before rebuilding, or `npm run server:start` as a shortcut for `ts-node app.ts`.

*JavaScript Projects (`ostro new my-app js`):*

```bash
# No TypeScript build step required — start directly
node app.js
```
