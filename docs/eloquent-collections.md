---
title: "Collections"
slug: "eloquent-collections"
category: "Eloquent ORM"
position: 2
description: "OstroJS provides a fluent, chainable Collection wrapper (@ostro/support/collection) for working with arrays of data and Eloquent query results. All Eloquent mul"
---

# Collections

## Introduction

OstroJS provides a fluent, chainable `Collection` wrapper (`@ostro/support/collection`) for working with arrays of data and Eloquent query results. All Eloquent multi-result queries return a `Collection` instance.

::: code-group
```ts [TS]
import Collection from '@ostro/support/collection';
import User from '~/app/models/user';

// From an Eloquent query
const users = await User.where('active', 1).get();
const names = users.pluck('name');

// Creating a collection manually
const items = new Collection([
    { name: 'Taylor', role: 'admin', score: 10 },
    { name: 'Abigail', role: 'editor', score: 25 },
]);

const admins = items.where('role', 'admin').pluck('name').all();
```
```js [JS]
const Collection = require('@ostro/support/collection');
const User = require('~/app/models/user');

// From an Eloquent query
const users = await User.where('active', 1).get();
const names = users.pluck('name');

// Creating a collection manually
const items = new Collection([
    { name: 'Taylor', role: 'admin', score: 10 },
    { name: 'Abigail', role: 'editor', score: 25 },
]);

const admins = items.where('role', 'admin').pluck('name').all();
```
:::

#### Available Methods

-   `all()` / `toArray()`
-   `first()` / `last()`
-   `count()` / `isEmpty()` / `isNotEmpty()`
-   `map(cb)` / `forEach(cb)`
-   `flatMap(cb)` / `flatten(depth)`
-   `filter(cb)` / `reject(cb)`

-   `where(key, value)` / `only(...keys)`
-   `pluck(key, valueKey?)` / `keyBy(key)`
-   `groupBy(key)` / `sortBy(key)`
-   `unique()` / `contains(value)`
-   `chunk(size)` / `take(limit)` / `skip(n)`
-   `slice(index, end)` / `concat(arr)`

-   `reduce(cb, init)` / `join(glue)`
-   `min(key?)` / `max(key?)`
-   `push(...items)` / `prepend(...items)`
-   `put(key, value)` / `pull()`
-   `keys()` / `has(key)`
-   `shuffle()` / `countBy(key)`
