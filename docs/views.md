---
title: "Views"
slug: "views"
category: "The Basics"
position: 6
description: "OstroJS supports multiple templating engines configured in config/view (defaulting to VIEWENGINE=ejs). You can render views using the default engine or switch e"
---

# Views

## Introduction

OstroJS supports multiple templating engines configured in `config/view` (defaulting to `VIEW_ENGINE=ejs`). You can render views using the default engine or switch engines per response with `view.engine('...')`.

#### Available View Drivers

-   **EJS** (`ejs`) — Embedded JavaScript templates. [Official EJS Docs →](https://ejs.co/)
-   **Twig** (`twig`) — Flexible, Symfony-inspired templating engine. [Official Twig Docs →](https://twig.symfony.com/doc/)
-   **Pug** (`pug`) — Clean, whitespace-sensitive HTML templates. [Official Pug Docs →](https://pugjs.org/)
-   **Nunjucks** (`nunjucks`) — Rich, Jinja2-inspired templating for JavaScript. [Official Nunjucks Docs →](https://mozilla.github.io/nunjucks/templating.html)
-   **Handlebars** (`handlebars`) — Minimal, logicless Mustache-compatible templates. [Official Handlebars Docs →](https://handlebarsjs.com/guide/)

::: code-group
```ts [TS]
import route from '@ostro/support/facades/route';
import type { HttpContext } from '@ostro/contracts/router';

route.get('/hello', ({ view }: HttpContext) => {
    // Default engine (ejs)
    view.render('web.home', { name: 'OstroJS' });

    // Or specify an engine explicitly
    view.engine('pug').render('web.home', { name: 'OstroJS' });
});
```
```js [JS]
route.get('/hello', function ({ view }) {
    // Default engine (ejs)
    view.render('web.home', { name: 'OstroJS' });

    // Or specify an engine explicitly
    view.engine('pug').render('web.home', { name: 'OstroJS' });
});
```
:::

## Creating &amp; Rendering Views

Of course, returning full HTML document strings directly from your routes and controllers isn't realistic. Thankfully, views make it simple to divide all of our HTML into different files. Views are located in the `resources/views` directory and separate your controller / application code from your display logic. A straightforward perspective may look like this:

::: code-group
```ts [TS]
<!-- View stored in resources/views/greeting.html -->

<html>
    <body>
        <h1>Hello, <%= name %></h1>
    </body>
</html>
```
```js [JS]
<!-- View stored in resources/views/greeting.html -->

<html>
    <body>
        <h1>Hello, <%= name %></h1>
    </body>
</html>
```
:::

We can use the view function of response object to return this view, which is located in `resources/views/greeting.html`

::: code-group
```ts [TS]
import type { HttpContext } from '@ostro/contracts/router';

Route.get('/', ({view}: HttpContext) => {
    view('greeting', {'name' : 'James'});
});
```
```js [JS]
Route.get('/', function ({view}) {
    view('greeting', {'name' : 'James'});
});
```
:::

### Nested View Directories

Views can also be nested within the `resources/views` directory's subdirectories. To refer to nested views, use the "dot" notation. If your view is located in `resources/views/admin/profile.html`, for example, you may retrieve it from one of your application's routes / controllers like follows:

## Passing Data To Views

You may pass an object of data to a view as the second argument to `view.engine('ejs').render()` or `view.render()`:

::: code-group
```ts [TS]
import route from '@ostro/support/facades/route';
import type { HttpContext } from '@ostro/contracts/router';

route.get('/greeting', ({ view }: HttpContext) => {
    view.engine('ejs').render('web.home', { name: 'OstroJS' });
});
```
```js [JS]
route.get('/greeting', function ({ view }) {
    view.engine('ejs').render('web.home', { name: 'OstroJS' });
});
```
:::

### Sharing Data With All Views

You may need to share data with all views displayed by your application on occasion. You may do so by using the share method on the View class. Typically, calls to the share method should be made within the `boot` method of a service provider. You may either include them in the `app/providers/appServiceProvider` class or create a new service provider for them:

::: code-group
```ts [TS]
import ServiceProvider from '@ostro/support/serviceProvider';
class ViewServiceProvider extends ServiceProvider {
    /**
     * Register any application services.
     *
     * @return void
     */
    public register(): void {
        //
    }

    /**
     * Bootstrap any application services.
     *
     * @return void
     */
    public boot(): void {
   
    }
}
```
```js [JS]
const ServiceProvider = require('@ostro/support/serviceProvider')
class ViewServiceProvider extends ServiceProvider {
    /**
     * Register any application services.
     *
     * @return void
     */
    register()    {
        //
    }

    /**
     * Bootstrap any application services.
     *
     * @return void
     */
    boot()    {
   
    }
}
```
:::
