---
title: "Validation"
slug: "validation"
category: "The Basics"
position: 8
description: "OstroJS offers a variety of methods for validating incoming data in your application. The validate method, which is accessible on all incoming HTTP requests, is"
---

# Validation

## Introduction

OstroJS offers a variety of methods for validating incoming data in your application. The validate method, which is accessible on all incoming HTTP requests, is most commonly used. Other ways to validation, however, will be discussed as well.

OstroJS comes with a number of useful validation rules that you can use on data, including the ability to check if entries in a database table are unique. We'll go through each of these rules in depth so you're familiar with all of OstroJS's validation options.

## Validation Quickstart

Let's take a look at a comprehensive example of validating a form and returning the error messages to the user to understand more about OstroJS's robust validation features. You'll be able to get a decent basic knowledge of how to validate incoming request data with OstroJS by reading this high-level overview:

### Writing The Validation Logic

Now we can fill in the logic to validate the new blog post in our store function. We'll utilise the validate function offered by the @ostro/http/request object to do this. If the validation rules pass, your code will continue to run normally; however, if validation fails, an @ostro/validation/validationException exception will be produced, and the user will receive the appropriate error response.

A redirect response to the previous URL will be provided if validation fails during a standard HTTP request. If the inbound request is an XHR request, the validation error messages will be returned in a JSON response.

Let's go back to the store method to obtain a better grasp of the validate method:  

::: code-group
```ts [TS]
/**
 * Store a new blog post.
 */
async store({ request }) {
    await request.validate({
        'title': 'required|unique:posts|max:255',
        'body': 'required',
    });

    // The blog post is valid...
}
```
```js [JS]
/**
 * Store a new blog post.
 */
async store({ request }) {
    await request.validate({
        'title': 'required|unique:posts|max:255',
        'body': 'required',
    });

    // The blog post is valid...
}
```
:::

The validation criteria are supplied into the validate function, as you can see. Don't worry; we've recorded all of the possible validation rules. If the validation fails, the appropriate response will be created automatically. Our controller will continue to run normally if the validation succeeds.

Instead of a single | delimited text, validation rules can be supplied as arrays of rules:

::: code-group
```ts [TS]
await request.validate({
    'title': ['required', 'unique:posts', 'max:255'],
    'body': ['required'],
});
```
```js [JS]
await request.validate({
    'title': ['required', 'unique:posts', 'max:255'],
    'body': ['required'],
});
```
:::

### Stopping On First Validation Failure

After the first validation failure, you may want to cease performing validation rules on an attribute. Assign the bail rule to the following attribute:

::: code-group
```ts [TS]
await request.validate({
    'title': 'bail|required|unique:posts|max:255',
    'body': 'required',
});
```
```js [JS]
await request.validate({
    'title': 'bail|required|unique:posts|max:255',
    'body': 'required',
});
```
:::

The max rule will not be tested in this case if the unique rule on the title property fails. The validation of rules will take place in the order in which they are allocated.

### A Note On Nested Attributes

If the incoming HTTP request contains "nested" field data, you may use the "dot" syntax to indicate these fields in your validation rules:

::: code-group
```ts [TS]
await request.validate({
    'title': 'required|unique:posts|max:255',
    'author.name': 'required',
    'author.description': 'required',
});
```
```js [JS]
await request.validate({
    'title': 'required|unique:posts|max:255',
    'author.name': 'required',
    'author.description': 'required',
});
```
:::

If your field name, on the other hand, contains a literal period, you may avoid it being read as "dot" syntax by escaping the period with a backslash:

### Displaying The Validation Errors

So, what if the fields in the incoming request don't pass the validation rules? OstroJS will instantly return the user to their previous location, as previously stated. In addition, any validation problems and request input will be flashed to the session automatically.

The @ostro/view/middleware/shareErrorsFromSession middleware, which is offered by the web middleware group, shares a $errors variable with all of your application's views. When you use this middleware, a $errors variable will always be present in your views, enabling you to safely assume that the $errors variable is always defined. The $errors variable will be an @ostro/support/messageBag object. Check out the documentation for further information on how to use this object.

When validation fails, the user will be routed to our controller's create function, allowing us to display the following error messages in the view:

```ejs
<!-- /resources/views/post/create.html-->

<h1>Create Post</h1>

<% if(helpers.error.has('username')){ %>
    <div class="alert alert-danger">
        <ul>
            <% for(let error in helpers.error.all()){ %>
                <li><%= error %></li>
            <% } %>
        </ul>
    </div>
<% } %>

<!-- Create Post Form -->
```

### Customizing The Error Messages

Each of OstroJS's built-in validation rules has an error message that can be found in the resources/lang/en/validation.js file of your application. There is a translation item for each validation rule in this file. You can update or modify these messages to fit your application's requirements.

You may also transfer this file to another translation language directory to translate the messages for the language of your application. Check out the whole OstroJS localization manual for additional information.

### XHR Requests &amp; Validation

We used a standard form to provide data to the programme in this example. Many programmes, on the other hand, get XHR queries via a JavaScript frontend. OstroJS does not provide a redirect response when the validate method is used in an XHR request. OstroJS instead sends a JSON response with all of the validation problems. The HTTP status code for this JSON response will be 422.

## Manually Creating Validators

If you do not want to use `request.validate()`, you may create a validator instance manually using the `@ostro/support/facades/validator` facade. The `make` method generates a new validator instance, and `await validator.check()` runs the validation rules:

::: code-group
```ts [TS]
import validator from '@ostro/support/facades/validator';
import type { HttpContext } from '@ostro/contracts/router';

class PostController {
    public async store({ request, response, redirect }: HttpContext) {
        const v = validator.make(request.all(), {
            title: 'required|max:255',
            body: 'required',
        });

        if (!(await v.check())) {
            return redirect.back().withErrors(v.errors()).withInput();
        }

        const validated = request.only(['title', 'body']);
        // Store the post...
        return response.json({ created: true, data: validated });
    }
}

export default PostController;
```
```js [JS]
const validator = require('@ostro/support/facades/validator');

class PostController {
    async store({ request, response, redirect }) {
        const v = validator.make(request.all(), {
            title: 'required|max:255',
            body: 'required',
        });

        if (!(await v.check())) {
            return redirect.back().withErrors(v.errors()).withInput();
        }

        const validated = request.only(['title', 'body']);
        // Store the post...
        return response.json({ created: true, data: validated });
    }
}

module.exports = PostController;
```
:::

#### Direct Validation & Custom Rules

You can also call `await validator.validate(inputs, rules, customMessages)` to automatically throw a `ValidationException` on failure, or register custom synchronous/asynchronous rules with `validator.extend()` and `validator.extendAsync()`:

```ts
import validator from '@ostro/support/facades/validator';

// Throws ValidationException if validation fails
await validator.validate(request.all(), {
    email: 'required|email',
    password: 'required|min:8',
});

// Register a custom rule
validator.extend('uppercase', (value: unknown) => {
    return typeof value === 'string' && value === value.toUpperCase();
}, 'The :attribute must be uppercase.');
```

## Working With Error Messages

## Available Validation Rules

Below is a list of all available validation rules and their function in `@ostro/validation`:

##### Presence & Types

-   `required`
-   `required_if:field,value`
-   `required_unless:field,value`
-   `required_with:foo,bar`
-   `required_without:foo,bar`
-   `present`
-   `accepted`
-   `boolean`
-   `string`
-   `numeric`
-   `integer`
-   `array`

##### Strings & Formats

-   `alpha`
-   `alpha_dash`
-   `alpha_num`
-   `email`
-   `url`
-   `ip`
-   `json`
-   `regex:pattern`
-   `not_regex:pattern`
-   `digits:value`
-   `digits_between:min,max`
-   `hex`
-   `uuid` — Validates that the field is an RFC 4122 UUID string (versions 1–5).

##### Size, Comparison & Dates

-   `min:value` / `max:value`
-   `between:min,max`
-   `size:value`
-   `confirmed`
-   `same:field` / `different:field`
-   `in:foo,bar` / `not_in:foo,bar`
-   `date`
-   `after:date` / `before:date`
-   `after_or_equal:date`
-   `before_or_equal:date`
-   `exists:table,column`
-   `unique:table,column`

### UUID

The field under validation must be a hyphenated RFC 4122 universally unique identifier (UUID), version 1–5. Uppercase and lowercase hexadecimal digits are accepted.

::: code-group
```ts [TS]
await request.validate({
    'id': 'required|uuid',
});
```
```js [JS]
await request.validate({
    'id': 'required|uuid',
});
```
:::

## Validating Arrays
