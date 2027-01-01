---
title: "Controllers"
slug: "controller"
category: "The Basics"
position: 3
description: "Instead of specifying all of your request handling logic as closures in your route files, you might want to use \"controller\" classes to arrange this activity. C"
---

# Controllers

## Introduction

Instead of specifying all of your request handling logic as closures in your route files, you might want to use "controller" classes to arrange this activity. Controllers can use a single class to bundle together similar request processing code. A `UserController` class, for example, may manage all user-related inbound requests, such as viewing, creating, updating, and removing users. Controllers are kept in the `app/http/controllers` directory by default.

## Writing Controllers

Controllers in OstroJS live in `app/http/controllers` and extend the base `Controller` class. Each controller method receives `HttpContext` (`request`, `response`, `params`, `view`, `auth`, `redirect`):

::: code-group
```ts [TS]
import Controller from '~/app/http/controllers/controller';
import User from '~/app/models/user';
import type { HttpContext } from '@ostro/contracts/router';

class UserController extends Controller {
    public async show({ params, response, view }: HttpContext): Promise<void> {
        const user = await User.find(params.id);
        if (!user) {
            response.status(404);
            return view.engine('ejs').render('errors.404');
        }

        response.json({ user });
    }
}

export default UserController;
```
```js [JS]
const Controller = require('~/app/http/controllers/controller');
const User = require('~/app/models/user');

class UserController extends Controller {
    async show({ params, response, view }) {
        const user = await User.find(params.id);
        if (!user) {
            response.status(404);
            return view.engine('ejs').render('errors.404');
        }

        return response.json({ user });
    }
}

module.exports = UserController;
```
:::

Bind the controller method to a route in `routes/web` using the `controller::method` syntax:

```ts
import type { RouteRegistrar } from '@ostro/contracts/router';

export default function webRoutes(route: RouteRegistrar): void {
    route.get('/users/:id', 'userController::show').name('users.show');
}
```

### Basic Controllers

Below is an example of a basic controller class. Note that the controller extends the base controller class included with OstroJS:

::: code-group
```ts [TS]
import type { HttpContext } from '@ostro/contracts/router';
import Controller from '~/app/http/controllers/controller';
import User from '~/app/models/user';

class UserController extends Controller {
    public async show({ view, params }: HttpContext): Promise<void> {
        view('user.profile', {
            user: await User.findOrFail(params.id)
        });
    }
}

export default UserController;
```
```js [JS]
const Controller = require('~/app/http/controllers/controller');
const User = require('~/app/models/user');

class UserController extends Controller {
    async show({ view, params }) {
        view('user.profile', {
            user: await User.findOrFail(params.id)
        });
    }
}

module.exports = UserController;
```
:::

## Resource Controllers
