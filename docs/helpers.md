---
title: "Helpers"
slug: "helpers"
category: "Digging Deeper"
position: 6
description: "OstroJS provides string and utility helper functions through @ostro/support, including Str.mask() and Str.squish()."
---

# Helpers

Import the string helpers from `@ostro/support/string` as a namespace or as named functions.

> These two helpers are available on the `dev` branch of `@ostro/support`. The published version `2.1.0` does not include them.

## `Str.mask()`

`Str.mask(string = '', character = '*', index = 0, length?)` replaces a portion of a string with a repeated character. Non-string values passed as the first argument are converted with `String(string)`.

::: code-group
```ts [TS]
import * as Str from '@ostro/support/string';

Str.mask('taylor@example.com', '*', 3, 6); // 'tay******ample.com'
Str.mask('555-123-4567', '*', 0, 8);       // '********4567'
Str.mask('1234567890', '*', 3);            // '123*******'
Str.mask('1234567890');                    // '**********'
```
```js [JS]
const Str = require('@ostro/support/string');

Str.mask('taylor@example.com', '*', 3, 6); // 'tay******ample.com'
Str.mask('555-123-4567', '*', 0, 8);       // '********4567'
Str.mask('1234567890', '*', 3);            // '123*******'
Str.mask('1234567890');                    // '**********'
```
:::

### Negative index and length behavior

- **Negative `index`.** Counts backward from the end of the string. If `index` reaches before the start of the string (`string.length + index < 0`), masking starts at index `0`.
- **Positive `index` past the end.** Returns the original string unchanged when `index >= string.length`.
- **Omitted `length`.** Replaces all characters from the resolved start index through the end of the string.
- **Zero or negative `length`.** Clamps to `0`, so zero characters are replaced and the original string is returned unchanged.
- **Long `length`.** Stops at the end of the string without padding past its length.
- **Non-integer `index` or `length`.** Truncates toward zero with `Math.trunc`.
- **Empty `character`.** Removes the masked slice because `''` repeated produces `''`.

::: code-group
```ts [TS]
import * as Str from '@ostro/support/string';

Str.mask('1234567890', '*', -4);     // '123456****'
Str.mask('1234567890', '#', -4, 2);  // '123456##90'
Str.mask('1234567890', '*', 3, -2);  // '1234567890'
```
```js [JS]
const Str = require('@ostro/support/string');

Str.mask('1234567890', '*', -4);     // '123456****'
Str.mask('1234567890', '#', -4, 2);  // '123456##90'
Str.mask('1234567890', '*', 3, -2);  // '1234567890'
```
:::

## `Str.squish()`

`Str.squish(string = '')` removes leading and trailing whitespace and collapses any run of whitespace (spaces, tabs, and newlines) into a single space. Non-string inputs are converted with `String(string)`, and calling `Str.squish()` with no arguments or only whitespace returns `''`.

::: code-group
```ts [TS]
import * as Str from '@ostro/support/string';

Str.squish('  ostro   js\tframework\n\nrocks  '); // 'ostro js framework rocks'
Str.squish('   ');                               // ''
```
```js [JS]
const Str = require('@ostro/support/string');

Str.squish('  ostro   js\tframework\n\nrocks  '); // 'ostro js framework rocks'
Str.squish('   ');                               // ''
```
:::
