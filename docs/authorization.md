---
title: "Authorization"
slug: "authorization"
category: "Security"
position: 1
description: "In addition to built-in authentication services, OstroJS provides a simple, expressive way to authorize user actions against any resource using Gates and Polici"
---

# Authorization

## Introduction

In addition to built-in authentication services, OstroJS provides a simple, expressive way to authorize user actions against any resource using **Gates** and **Policies** (available in `@ostro/framework` `^2.1.0` and `@ostro/auth` `^2.1.0`).

**Gates** are closure-based checks for actions unrelated to a specific model (such as viewing an analytics dashboard), while **Policies** group authorization logic around a specific model or resource (such as a `PostPolicy`).

For full Role-Based Access Control (RBAC) with roles, permissions, wildcards, teams, and multi-guard support, see the dedicated [Roles & Permissions (`@ostro/permission`)](/docs/{{version}}/permissions) guide.

## Gates

Gates are registered in the `boot` method of your `AppServiceProvider` using the `Gate` facade (`@ostro/support/facades/gate`). Gates always receive the authenticated user (or `null` for guests) as their first argument, followed by any additional arguments such as a model instance.

### Writing Gates

Define named abilities using `Gate.define()`. You can also register global `Gate.before()` and `Gate.after()` hooks — for example, granting Super Admins implicit access to all abilities:

::: code-group
```ts [TS]
import ServiceProvider from '@ostro/support/serviceProvider';
import Gate from '@ostro/support/facades/gate';
import type User from '~/app/models/user';
import type Post from '~/app/models/post';

class AppServiceProvider extends ServiceProvider {
    public boot(): void {
        // Super-admin global bypass (return null to fall through to normal checks)
        Gate.before(async (user: User | null) => {
            if (user && (await (user as any).hasRole?.('super-admin'))) {
                return true;
            }
            return null;
        });

        // Standalone ability
        Gate.define('view-analytics', (user: User | null) => {
            return Boolean(user && user.isAdmin);
        });

        // Resource-scoped ability
        Gate.define('update-post', (user: User | null, post: Post) => {
            return Boolean(user && user.id === post.user_id);
        });
    }
}

export default AppServiceProvider;
```
```js [JS]
const ServiceProvider = require('@ostro/support/serviceProvider');
const Gate = require('@ostro/support/facades/gate');

class AppServiceProvider extends ServiceProvider {
    boot() {
        Gate.before(async (user) => {
            if (user && (await user.hasRole?.('super-admin'))) {
                return true;
            }
            return null;
        });

        Gate.define('view-analytics', (user) => {
            return Boolean(user && user.isAdmin);
        });

        Gate.define('update-post', (user, post) => {
            return Boolean(user && user.id === post.user_id);
        });
    }
}

module.exports = AppServiceProvider;
```
:::

### Authorizing Actions

Use `Gate.forUser(user)` inside controllers or services to check abilities with `allows()`, `denies()`, `any()`, `none()`, or `authorize()` (which automatically throws `AuthorizationException` with HTTP `403` when denied):

::: code-group
```ts [TS]
import Controller from './controller';
import type { HttpContext } from '@ostro/contracts/router';
import Gate from '@ostro/support/facades/gate';
import Post from '~/app/models/post';

class PostController extends Controller {
    public async update({ request, response, params }: HttpContext) {
        const user = await request.auth?.guard('web').user();
        const post = await Post.findOrFail(params?.id);

        // Throws AuthorizationException (403) if denied
        await Gate.forUser(user).authorize('update-post', post);

        // Boolean checks
        const canPublish = await Gate.forUser(user).allows('publish-post', post);
        const cannotDelete = await Gate.forUser(user).denies('delete-post', post);

        return response.json({ updated: true, canPublish, cannotDelete });
    }
}

export default PostController;
```
```js [JS]
const Controller = require('./controller');
const Gate = require('@ostro/support/facades/gate');
const Post = require('../models/post');

class PostController extends Controller {
    async update({ request, response, params }) {
        const user = await request.auth?.guard('web').user();
        const post = await Post.findOrFail(params?.id);

        await Gate.forUser(user).authorize('update-post', post);

        const canPublish = await Gate.forUser(user).allows('publish-post', post);
        const cannotDelete = await Gate.forUser(user).denies('delete-post', post);

        return response.json({ updated: true, canPublish, cannotDelete });
    }
}

module.exports = PostController;
```
:::

### Gate Responses

Instead of returning a plain boolean, gates and policies can return an authorization `Response` (`@ostro/auth/access/response`) with custom denial messages and HTTP status codes (such as `404` to hide private resources):

::: code-group
```ts [TS]
import Response from '@ostro/auth/access/response';
import Gate from '@ostro/support/facades/gate';

Gate.define('edit-settings', (user: any) => {
    return user?.isAdmin
        ? Response.allow()
        : Response.deny('You must be an administrator to edit settings.');
});

// Return 404 Not Found instead of 403 Forbidden
Gate.define('view-secret', (user: any, doc: any) => {
    return user?.id === doc.owner_id
        ? Response.allow()
        : Response.denyWithStatus(404, 'Document not found.');
});

// Inspect the full Response object
const result = await Gate.forUser(user).inspect('edit-settings');
if (result.denied()) {
    console.log(result.message(), result.status());
}
```
```js [JS]
const Response = require('@ostro/auth/access/response');
const Gate = require('@ostro/support/facades/gate');

Gate.define('edit-settings', (user) => {
    return user?.isAdmin
        ? Response.allow()
        : Response.deny('You must be an administrator to edit settings.');
});

Gate.define('view-secret', (user, doc) => {
    return user?.id === doc.owner_id
        ? Response.allow()
        : Response.denyWithStatus(404, 'Document not found.');
});

const result = await Gate.forUser(user).inspect('edit-settings');
if (result.denied()) {
    console.log(result.message(), result.status());
}
```
:::

## Policies

Policies organize authorization logic around a specific model or resource class. Each policy method corresponds to an action such as `viewAny`, `view`, `create`, `update`, or `delete`.

### Writing & Registering Policies

Create a policy class (for example `app/policies/postPolicy.ts`) and register it in `AppServiceProvider.boot()` using `Gate.policy(Post, PostPolicy)`:

::: code-group
```ts [TS]
// app/policies/postPolicy.ts
import Response from '@ostro/auth/access/response';
import type User from '~/app/models/user';
import type Post from '~/app/models/post';

class PostPolicy {
    public view(user: User | null, post: Post): Response {
        if (post.published || user?.id === post.user_id) {
            return Response.allow();
        }
        return Response.deny('Draft posts are only visible to their author.');
    }

    public update(user: User | null, post: Post): Response {
        return user && user.id === post.user_id
            ? Response.allow()
            : Response.deny('Only the post author can edit this post.');
    }

    public delete(user: User | null, post: Post): Response {
        return user && user.id === post.user_id
            ? Response.allow()
            : Response.deny('Only the post author can delete this post.');
    }
}

export default PostPolicy;

// app/providers/appServiceProvider.ts
import Gate from '@ostro/support/facades/gate';
import Post from '~/app/models/post';
import PostPolicy from '~/app/policies/postPolicy';

Gate.policy(Post, PostPolicy);

// In a controller:
await Gate.forUser(user).authorize('update', post);
```
```js [JS]
// app/policies/postPolicy.js
const Response = require('@ostro/auth/access/response');

class PostPolicy {
    view(user, post) {
        if (post.published || user?.id === post.user_id) {
            return Response.allow();
        }
        return Response.deny('Draft posts are only visible to their author.');
    }

    update(user, post) {
        return user && user.id === post.user_id
            ? Response.allow()
            : Response.deny('Only the post author can edit this post.');
    }
}

module.exports = PostPolicy;

// app/providers/appServiceProvider.js
const Gate = require('@ostro/support/facades/gate');
const Post = require('../models/post');
const PostPolicy = require('../policies/postPolicy');

Gate.policy(Post, PostPolicy);
```
:::

## Middleware & Model Authorization

OstroJS ships with the `@ostro/auth/middleware/authorize` route middleware (`can:`) and the `Authorizable` model trait so you can authorize directly on routes or user instances.

### Via Route Middleware (can)

Register `authorize` as `'can'` in `app/http/kernel.ts` and attach it to routes:

::: code-group
```ts [TS]
// app/http/kernel.ts
import authorize from '@ostro/auth/middleware/authorize';

public override $namedMiddlewares: Record<string, unknown> = {
    'auth': authenticate,
    'can': authorize,
};

// routes/web.ts
route.middleware('can:view-analytics').get('/analytics', [AdminController, 'analytics']);
route.middleware('can:posts.create').post('/posts', [PostController, 'store']);
```
```js [JS]
// app/http/kernel.js
const authorize = require('@ostro/auth/middleware/authorize');

$namedMiddlewares = {
    auth: authenticate,
    can: authorize,
};

// routes/web.js
route.middleware('can:view-analytics').get('/analytics', [AdminController, 'analytics']);
route.middleware('can:posts.create').post('/posts', [PostController, 'store']);
```
:::

### Via User Model (Authorizable)

Compose `Authorizable` onto your `User` model with `implement()` from `@ostro/support/function` to call `user.can()`, `user.cannot()`, and `user.canAny()`:

::: code-group
```ts [TS]
import Authenticatable from '@ostro/foundation/auth/user';
import Authorizable from '@ostro/auth/access/authorizable';
import { implement } from '@ostro/support/function';

class User extends implement(Authenticatable, Authorizable) {}

if (await user.can('update', post)) {
    // Allowed
}
if (await user.cannot('delete', post)) {
    // Denied
}
```
```js [JS]
const Authenticatable = require('@ostro/foundation/auth/user');
const Authorizable = require('@ostro/auth/access/authorizable');
const { implement } = require('@ostro/support/function');

class User extends implement(Authenticatable, Authorizable) {}

if (await user.can('update', post)) {
    // Allowed
}
```
:::

## Customizing Authorization Exceptions

Failed gate and policy checks throw `AuthorizationException`, which extends the contract class `@ostro/contracts/auth/access/authorizationException`. You can customize 403 responses in `app/exceptions/handler.ts` by overriding `unauthorized()`:

::: code-group
```ts [TS]
import ExceptionHandler from '@ostro/foundation/exception/handler';
import AuthorizationException from '@ostro/contracts/auth/access/authorizationException';

class Handler extends ExceptionHandler {
    public override unauthorized(request: any, response: any, exception: any) {
        if (exception instanceof AuthorizationException) {
            return response.json(
                { error: 'FORBIDDEN', message: exception.message || 'This action is unauthorized.' },
                exception.statusCode || 403
            );
        }
        return super.unauthorized(request, response, exception);
    }
}

export default Handler;
```
```js [JS]
const ExceptionHandler = require('@ostro/foundation/exception/handler');
const AuthorizationException = require('@ostro/contracts/auth/access/authorizationException');

class Handler extends ExceptionHandler {
    unauthorized(request, response, exception) {
        if (exception instanceof AuthorizationException) {
            return response.json(
                { error: 'FORBIDDEN', message: exception.message || 'This action is unauthorized.' },
                exception.statusCode || 403
            );
        }
        return super.unauthorized(request, response, exception);
    }
}

module.exports = Handler;
```
:::
