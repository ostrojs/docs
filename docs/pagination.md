---
title: "Pagination"
slug: "pagination"
category: "Database"
position: 4
description: "Build page links with LengthAwarePaginator, preserve filters and return page metadata."
---

# Pagination

Use `LengthAwarePaginator` from `@ostro/pagination` when you know the total
number of matching records. Pass the rows for the current page, the total
count, the page size and the current page number, in that order. The paginator
does not fetch or slice the rows for you.

## Keep filters in page links

Suppose five posts match the news filter. Page two contains the third and
fourth posts. The next link should keep the filter and take the reader to
the results section.

::: code-group
```ts [TS]
import LengthAwarePaginator from '@ostro/pagination';

const posts = new LengthAwarePaginator<{ id: number }>([{ id: 3 }, { id: 4 }], 5, 2, 2);
posts.withPath('/posts').setPageName('p');
posts.appends({ tag: 'news' }).fragment('results');

console.log(posts.url(3)); // /posts?p=3&tag=news#results
```
```js [JS]
const LengthAwarePaginator = require('@ostro/pagination');

const posts = new LengthAwarePaginator([{ id: 3 }, { id: 4 }], 5, 2, 2);
posts.withPath('/posts').setPageName('p');
posts.appends({ tag: 'news' }).fragment('results');

console.log(posts.url(3)); // /posts?p=3&tag=news#results
```
:::

- `withPath()` sets the base path for generated links.
- `setPageName('p')` changes the page parameter from `page` to `p`. Set it
  before calling `appends()` so the paginator can ignore that key in the filters.
- `appends()` adds the query parameters you want to preserve across pages.
- `fragment()` takes the anchor name without the leading `#`.

## Return page data

Call `posts.toJson()` to get an object with the current rows, page numbers,
item range, total count and navigation links. For example, select these
fields from the paginator above:

::: code-group
```ts [TS]
const page = posts.toJson();
console.log(page.data);          // [{ id: 3 }, { id: 4 }]
console.log(page.current_page);  // 2
console.log(page.last_page);     // 3
console.log(page.total);         // 5
console.log(page.next_page_url); // /posts?p=3&tag=news#results
```
```js [JS]
const page = posts.toJson();
console.log(page.data);          // [{ id: 3 }, { id: 4 }]
console.log(page.current_page);  // 2
console.log(page.last_page);     // 3
console.log(page.total);         // 5
console.log(page.next_page_url); // /posts?p=3&tag=news#results
```
:::
