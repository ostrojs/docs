---
title: "Roles and Permissions"
slug: "permissions"
category: "Security"
position: 2
description: "@ostro/permission brings Laravel / Spatie Permission v8-style Roles and Permissions (RBAC) to OstroJS 2.x, seamlessly integrated with @ostro/auth Gates, Policie"
---

# Roles and Permissions

## Introduction & Installation

**`@ostro/permission`** brings Laravel / Spatie Permission v8-style **Roles and Permissions (RBAC)** to OstroJS 2.x, seamlessly integrated with `@ostro/auth` Gates, Policies, multi-guard authentication, Assistant CLI, and `@ostro/contracts` exception handling.

Install the package from npm:

```bash
npm install @ostro/permission
```

Register `PermissionServiceProvider` in `config/app.ts`:

::: code-group
```ts [TS]
import permissionServiceProvider from '@ostro/permission/permissionServiceProvider';
import Gate from '@ostro/support/facades/gate';
import { PermissionFacade as Permission } from '@ostro/permission';

// Inside config/app.ts:
'providers': [
    authServiceProvider,
    permissionServiceProvider,
    // ...
],
'aliases': {
    // ...
    'Gate': Gate,
    'Permission': Permission,
},
```
```js [JS]
const permissionServiceProvider = require('@ostro/permission/permissionServiceProvider');
const Gate = require('@ostro/support/facades/gate');
const { PermissionFacade: Permission } = require('@ostro/permission');

// Inside config/app.js:
providers: [
    authServiceProvider,
    permissionServiceProvider,
],
```
:::

Publish the configuration file and 5 database migrations using OstroJS's `package:publish` Assistant command (required — requests will reject with `PermissionConfigNotFound` until published):

```bash
node assistant package:publish --provider="PermissionServiceProvider"
# Creates:
#   config/permission.ts
#   database/migrations/YYYY_MM_DD_HHMMSS_create_permissions_table.ts
#   database/migrations/YYYY_MM_DD_HHMMSS_create_roles_table.ts
#   database/migrations/YYYY_MM_DD_HHMMSS_create_model_has_permissions_table.ts
#   database/migrations/YYYY_MM_DD_HHMMSS_create_model_has_roles_table.ts
#   database/migrations/YYYY_MM_DD_HHMMSS_create_role_has_permissions_table.ts

node assistant migrate
```

## Basic Usage

Compose the `HasRoles` trait onto your `User` model using `implement()` from `@ostro/support/function`. `HasRoles` provides role assignment, direct permissions, role-inherited permissions, multi-guard support, and Gate `can()` integration.

### Adding HasRoles to User

::: code-group
```ts [TS]
import Authenticatable from '@ostro/foundation/auth/user';
import { implement } from '@ostro/support/function';
import { HasRoles } from '@ostro/permission';

class User extends implement(Authenticatable, HasRoles) {
    public $table: string = 'users';
    public $primaryKey: string = 'id';
    public $guardName: string[] = ['web', 'api'];
}

export default User;
```
```js [JS]
const Authenticatable = require('@ostro/foundation/auth/user');
const { implement } = require('@ostro/support/function');
const { HasRoles } = require('@ostro/permission');

class User extends implement(Authenticatable, HasRoles) {
    $table = 'users';
    $primaryKey = 'id';
    $guardName = ['web', 'api'];
}

module.exports = User;
```
:::

### Creating Roles & Permissions

Once `PermissionServiceProvider` has booted, you can create and look up roles and permissions with the zero-boilerplate static API:

::: code-group
```ts [TS]
import { Role, Permission } from '@ostro/permission';

// Create permissions & roles (guard resolves automatically from config/auth.ts)
await Permission.create({ name: 'posts.view' });
await Permission.create({ name: 'posts.edit' });
await Permission.findOrCreate({ name: 'posts.publish' });

const editor = await Role.create({ name: 'editor' });
await editor.givePermissionTo('posts.view', 'posts.edit', 'posts.publish');

// Or replace all permissions on a role at once:
await editor.syncPermissions('posts.view', 'posts.edit');
```
```js [JS]
const { Role, Permission } = require('@ostro/permission');

await Permission.create({ name: 'posts.view' });
await Permission.create({ name: 'posts.edit' });
await Permission.findOrCreate({ name: 'posts.publish' });

const editor = await Role.create({ name: 'editor' });
await editor.givePermissionTo('posts.view', 'posts.edit', 'posts.publish');
await editor.syncPermissions('posts.view', 'posts.edit');
```
:::

### Assigning & Checking Access

::: code-group
```ts [TS]
// Assign, sync, or revoke roles & direct permissions
await user.assignRole('editor');
await user.syncRoles(['editor', 'moderator']);
await user.removeRole('moderator');

await user.givePermissionTo('posts.publish');
await user.revokePermissionTo('posts.publish');

// Role checks
await user.hasRole('editor');                     // true
await user.hasAnyRole(['admin', 'editor']);       // true
await user.hasAllRoles(['editor', 'admin']);      // false
await user.hasExactRoles(['editor']);             // true
await user.getRoleNames();                        // ['editor']

// Permission checks (direct + via roles + Gate)
await user.hasPermissionTo('posts.edit');         // true
await user.checkPermissionTo('posts.unknown');    // false (never throws)
await user.hasPermissionViaRole('posts.edit');    // true
await user.hasDirectPermission('posts.edit');     // false
await user.can('posts.edit');                     // true (hooks into Gate)
```
```js [JS]
await user.assignRole('editor');
await user.syncRoles(['editor', 'moderator']);
await user.removeRole('moderator');

await user.hasRole('editor');
await user.hasAnyRole(['admin', 'editor']);
await user.hasPermissionTo('posts.edit');
await user.checkPermissionTo('posts.unknown');
await user.can('posts.edit');
```
:::

## Route Middleware

Register `StartPermission` in `$defaultMiddlewares` (right after `startAuth`) and alias `role`, `permission`, `role_or_permission`, and `can` in `app/http/kernel.ts`:

::: code-group
```ts [TS]
// app/http/kernel.ts
import startAuth from '@ostro/auth/middleware/startAuth';
import authorize from '@ostro/auth/middleware/authorize';
import {
    StartPermission,
    RoleMiddleware,
    PermissionMiddleware,
    RoleOrPermissionMiddleware,
} from '@ostro/permission';

public override $defaultMiddlewares: unknown[] = [
    // ...
    startAuth,
    StartPermission,
];

public override $namedMiddlewares: Record<string, unknown> = {
    'auth': authenticate,
    'can': authorize,
    'role': RoleMiddleware,
    'permission': PermissionMiddleware,
    'role_or_permission': RoleOrPermissionMiddleware,
};

// routes/web.ts
route.middleware('role:admin|super-admin').get('/admin', [AdminController, 'panel']);
route.middleware('permission:posts.publish').get('/posts/:id/publish', [PostController, 'publish']);
route.middleware('role_or_permission:admin|posts.publish').get('/moderator', [AdminController, 'moderator']);
route.middleware('can:view-analytics').get('/analytics', [AdminController, 'analytics']);
```
```js [JS]
// app/http/kernel.js
const startAuth = require('@ostro/auth/middleware/startAuth');
const authorize = require('@ostro/auth/middleware/authorize');
const {
    StartPermission,
    RoleMiddleware,
    PermissionMiddleware,
    RoleOrPermissionMiddleware,
} = require('@ostro/permission');

// routes/web.js
route.middleware('role:admin|super-admin').get('/admin', [AdminController, 'panel']);
route.middleware('permission:posts.publish').get('/posts/:id/publish', [PostController, 'publish']);
route.middleware('role_or_permission:admin|posts.publish').get('/moderator', [AdminController, 'moderator']);
```
:::

## View Helpers

`StartPermission` dynamically attaches `can`, `cannot`, `canAny`, `hasRole`, `unlessRole`, `hasAnyRole`, `hasAllRoles`, `hasPermission`, `hasAnyPermission`, and `hasAllPermissions` onto `request.auth` (exposed as `helpers.auth` in views).

For synchronous templates (EJS/Twig without async), preload the user's roles and permissions in your controller with `createViewHelpers(user)`:

::: code-group
```ts [TS]
import { createViewHelpers } from '@ostro/permission';

public async index({ request, view }: HttpContext) {
    const user = await request.auth?.guard('web').user();
    const authz = await createViewHelpers(user);
    const canViewAnalytics = await (request.auth as any).can('view-analytics');

    return view('dashboard', { user, authz, canViewAnalytics });
}

// In resources/views/dashboard.html (EJS):
// <% if (authz.hasRole('admin|super-admin')) { %> ... <% } %>
// <% if (authz.can('posts.publish')) { %> ... <% } %>
```
```js [JS]
const { createViewHelpers } = require('@ostro/permission');

async index({ request, view }) {
    const user = await request.auth?.guard('web').user();
    const authz = await createViewHelpers(user);
    const canViewAnalytics = await request.auth.can('view-analytics');

    return view('dashboard', { user, authz, canViewAnalytics });
}
```
:::

## Advanced Features

`@ostro/permission` supports multi-guard isolation, dot-separated wildcard permissions, multi-tenant teams, caching, and opt-in events — all configured in your published `config/permission.ts`.

### Multiple Guards

Pass an explicit guard name when creating roles/permissions or as the second middleware parameter after a comma:

::: code-group
```ts [TS]
// Create API-guard role & permission
await Permission.create({ name: 'api.posts.read', guard_name: 'api' });
const apiAdmin = await Role.create({ name: 'api-admin', guard_name: 'api' });
await apiAdmin.givePermissionTo('api.posts.read');

// routes/api.ts
route.middleware('permission:api.posts.read,api').get('/posts', [ApiPostController, 'index']);
route.middleware('role:api-admin,api').get('/admin', [ApiAdminController, 'index']);
```
```js [JS]
await Permission.create({ name: 'api.posts.read', guard_name: 'api' });
const apiAdmin = await Role.create({ name: 'api-admin', guard_name: 'api' });
await apiAdmin.givePermissionTo('api.posts.read');

// routes/api.js
route.middleware('permission:api.posts.read,api').get('/posts', [ApiPostController, 'index']);
```
:::

### Wildcard Permissions

Set `'enable_wildcard_permission': true` in `config/permission.ts` to grant hierarchical dot-separated and comma-subpart permissions:

::: code-group
```ts [TS]
await Permission.create({ name: 'posts.*' });
await adminRole.givePermissionTo('posts.*');

await adminUser.checkPermissionTo('posts.edit');         // true
await adminUser.checkPermissionTo('posts.archive.2026'); // true

// Subparts also supported: 'posts.create,edit.*' matches 'posts.edit.42'
```
```js [JS]
await Permission.create({ name: 'posts.*' });
await adminRole.givePermissionTo('posts.*');

await adminUser.checkPermissionTo('posts.edit');         // true
await adminUser.checkPermissionTo('posts.archive.2026'); // true
```
:::

### Teams (Multi-Tenancy) & Cache

Enable `'teams': true` in `config/permission.ts` before running the migrations to add `team_id` columns, then scope each request in middleware using `PermissionFacade.setPermissionsTeamId(teamId)`:

::: code-group
```ts [TS]
import { PermissionFacade } from '@ostro/permission';

// In tenant middleware:
PermissionFacade.setPermissionsTeamId(request.user.current_team_id);

// Flush cached roles & permissions programmatically:
await PermissionFacade.forgetCachedPermissions();
```
```js [JS]
const { PermissionFacade } = require('@ostro/permission');

PermissionFacade.setPermissionsTeamId(request.user.current_team_id);
await PermissionFacade.forgetCachedPermissions();
```
:::

## Assistant CLI Commands

Registering `PermissionServiceProvider` automatically registers all permission commands on OstroJS's `assistant` CLI:

```bash
# Publish config/permission.ts and the 5 timestamped permission migrations (or pass --tag="permission-config" / --tag="permission-migrations")
node assistant package:publish --provider="PermissionServiceProvider"

# Create a permission or role (with optional pipe-separated permissions)
node assistant permission:create-permission posts.publish web
node assistant permission:create-role editor web "posts.view|posts.edit|posts.publish"

# Display roles & permissions table per guard
node assistant permission:show

# Flush the permission cache
node assistant permission:cache-reset
```

## Exception Contracts

Every exception thrown by `@ostro/permission` extends a runtime contract class in `@ostro/contracts/permission/*` so you can match them cleanly with `instanceof` inside `app/exceptions/handler.ts`:

-   `@ostro/contracts/permission/unauthorizedException` (HTTP `403`)
-   `@ostro/contracts/permission/permissionConfigNotFound` (HTTP `500` — thrown if `package:publish` was not run)
-   `@ostro/contracts/permission/roleDoesNotExist` / `permissionDoesNotExist` (HTTP `404`)
-   `@ostro/contracts/permission/roleAlreadyExists` / `permissionAlreadyExists` / `guardDoesNotMatch` (HTTP `422`)

::: code-group
```ts [TS]
import ExceptionHandler from '@ostro/foundation/exception/handler';
import UnauthorizedException from '@ostro/contracts/permission/unauthorizedException';
import PermissionConfigNotFound from '@ostro/contracts/permission/permissionConfigNotFound';

class Handler extends ExceptionHandler {
    public override unauthorized(request: any, response: any, exception: any) {
        if (exception instanceof UnauthorizedException) {
            return response.json({
                error: 'RBAC_FORBIDDEN',
                message: exception.message,
                required_roles: exception.requiredRoles || [],
                required_permissions: exception.requiredPermissions || [],
            }, 403);
        }
        return super.unauthorized(request, response, exception);
    }

    public override render(request: any, response: any, exception: any = {}) {
        if (exception instanceof PermissionConfigNotFound) {
            return response.json({ error: 'PERMISSION_CONFIG_MISSING', message: exception.message }, 500);
        }
        return super.render(request, response, exception);
    }
}

export default Handler;
```
```js [JS]
const ExceptionHandler = require('@ostro/foundation/exception/handler');
const UnauthorizedException = require('@ostro/contracts/permission/unauthorizedException');

class Handler extends ExceptionHandler {
    unauthorized(request, response, exception) {
        if (exception instanceof UnauthorizedException) {
            return response.json({ error: 'RBAC_FORBIDDEN', message: exception.message }, 403);
        }
        return super.unauthorized(request, response, exception);
    }
}

module.exports = Handler;
```
:::
