---
title: "Responses"
slug: "responses"
category: "The Basics"
position: 5
description: "All routes and controllers should provide back a response to the user's browser. OstroJS allows you to return replies in a variety of ways. Returning a string f"
---

# Responses

## Creating Responses

### Strings &amp; Arrays

All routes and controllers should provide back a `response` to the user's browser. OstroJS allows you to return replies in a variety of ways. Returning a string from a route or controller is the most basic answer. The framework will transform the string to a complete HTTP response automatically:

::: code-group
```ts [TS]
import type { HttpContext } from '@ostro/contracts/router';

Route.get('/', ({ response }: HttpContext) => {
    response.send('Hello World');
});
```
```js [JS]
Route.get('/', function ({ response }) {
    response.send('Hello World');
});
```
:::

You may now return arrays from your routes and controllers in addition to strings. The framework will transform the array into a JSON response automatically:

::: code-group
```ts [TS]
import type { HttpContext } from '@ostro/contracts/router';

Route.get('/', ({ response }: HttpContext) => {
    response.send([1, 2, 3]);
});
```
```js [JS]
Route.get('/', function ({ response }) {
    response.send([1, 2, 3]);
});
```
:::

You may change the response's HTTP status code and headers by returning a complete Response object. The `@ostro/http/response` class, which provides a range of methods for generating HTTP replies, is inherited by a Response instance.

::: code-group
```ts [TS]
import type { HttpContext } from '@ostro/contracts/router';

Route.get('/home', ({ response }: HttpContext) => {
	response.header('Content-Type', 'text/plain')
    response.send('Hello World', 200);
});
```
```js [JS]
Route.get('/home', function ({ response }) {
	response.header('Content-Type', 'text/plain')
    response.send('Hello World', 200);
});
```
:::

### Response Objects

In OstroJS, every route handler and controller method receives the `response` object from `HttpContext`. You can chain `status()` and `header()` before sending text, HTML, or JSON responses:

::: code-group
```ts [TS]
import route from '@ostro/support/facades/route';
import type { HttpContext } from '@ostro/contracts/router';

route.get('/hello', ({ response }: HttpContext) => {
    response.status(200)
        .header('Content-Type', 'text/plain; charset=utf-8')
        .send('Hello World');
});

route.get('/api/status', ({ response }: HttpContext) => {
    response.status(200).json({ status: 'ok' });
});
```
```js [JS]
route.get('/hello', function ({ response }) {
    response.status(200)
        .header('Content-Type', 'text/plain; charset=utf-8')
        .send('Hello World');
});

route.get('/api/status', function ({ response }) {
    response.status(200).json({ status: 'ok' });
});
```
:::

### Attaching Headers To Responses

Keep in mind that most response methods may be chained together to create response instances quickly. For example, before sending the answer back to the user, you might use the header method to add a sequence of headers to it:

::: code-group
```ts [TS]
return response
            .header('Content-Type', $type)
            .header('X-Header-One', 'Header Value')
            .header('X-Header-Two', 'Header Value')
            .send(content);
```
```js [JS]
return response
            .header('Content-Type', $type)
            .header('X-Header-One', 'Header Value')
            .header('X-Header-Two', 'Header Value')
            .send(content);
```
:::

You can also specify an array of headers to be added to the response using the `withHeaders` method:

::: code-group
```ts [TS]
return response
            .withHeaders({
                'Content-Type' : $type,
                'X-Header-One' : 'Header Value',
                'X-Header-Two' : 'Header Value',
            }).send(content);
```
```js [JS]
return response
            .withHeaders({
                'Content-Type' : $type,
                'X-Header-One' : 'Header Value',
                'X-Header-Two' : 'Header Value',
            }).send(content);
```
:::

### Attaching Cookies To Responses

The cookie method may be used to attach a cookie to an outgoing `@ostro/http/response` object. This method should be passed the name, value, and amount of minutes the cookie should be deemed valid:

::: code-group
```ts [TS]
response.cookie(
    'name', 'value', $minutes
);
return response.send('Hello World')
```
```js [JS]
response.cookie(
    'name', 'value', $minutes
);
return response.send('Hello World')
```
:::

There are a couple additional parameters that the cookie method accepts, but they aren't used very often. These parameters serve the same purpose and have the same value as the ones passed to NodeJS's native `setcookie` method:

::: code-group
```ts [TS]
response.cookie(
    'name', 'value', $minutes, $path, $domain, $secure, $httpOnly
);
return response.send('Hello World')
```
```js [JS]
response.cookie(
    'name', 'value', $minutes, $path, $domain, $secure, $httpOnly
);
return response.send('Hello World')
```
:::

### Expiring Cookies Early

You may use the request `cookie` expire function to expire a cookie if you don't already have an instance of the outgoing response:

::: code-group
```ts [TS]
cookie.expire('name');
```
```js [JS]
cookie.expire('name');
```
:::

### Cookies &amp; Encryption

By default, all cookies produced by OstroJS are encrypted and signed, making them impossible for the client to modify or access. You may utilise the `$except` property of the `app/http/middleware/encryptCookies` middleware, which is located in the `app/http/middleware` directory, to deactivate encryption for a subset of cookies created by your application:

::: code-group
```ts [TS]
/**
 * The names of the cookies that should not be encrypted.
 *
 * @var array
 */
public $except: unknown[] = [
    'cookie_name',
];
```
```js [JS]
/**
 * The names of the cookies that should not be encrypted.
 *
 * @var array
 */
$except = [
    'cookie_name',
];
```
:::

## Redirects

Redirect replies are `@ostro/http/response` objects that include the appropriate headers for redirecting the user to another URL. A `RedirectResponse` instance can be created in a variety of ways:

::: code-group
```ts [TS]
import type { HttpContext } from '@ostro/contracts/router';

Route.get('/dashboard', ({ redirect }: HttpContext) => {
    redirect.to('home/dashboard');
});
```
```js [JS]
Route.get('/dashboard', function ({ redirect }) {
    redirect.to('home/dashboard');
});
```
:::

When a submitted form is invalid, you may want to return the user back to their prior position. You may accomplish this by use the `back` function. Because this functionality makes use of the session, ensure that the route using the `back` function uses the web middleware group:

::: code-group
```ts [TS]
import type { HttpContext } from '@ostro/contracts/router';

Route.post('/user/profile', ({ redirect }: HttpContext) => {
    // Validate the request...

    redirect.back().withInput();
});
```
```js [JS]
Route.post('/user/profile', function ({ redirect }) {
    // Validate the request...

    redirect.back().withInput();
});
```
:::

### Redirecting To Named Routes

When you call the redirect without any parameters, you'll get an instance of `@ostro/routing/redirector`, which you may use to call any method on. You may use the route method to produce a `RedirectResponse` to a specified route, for example:

::: code-group
```ts [TS]
redirect.route('login');
```
```js [JS]
redirect.route('login');
```
:::

If your route includes parameters, you may give them to the `route` method as the second argument:

::: code-group
```ts [TS]
// For a route with the following URI: /profile/{id}

redirect.route('profile', {'id' : 1});
```
```js [JS]
// For a route with the following URI: /profile/{id}

redirect.route('profile', {'id' : 1});
```
:::

### Redirecting To External Domains

It's possible that you'll need to redirect to a domain outside of your application at some point. You may do so by using the `away` method, which generates a `RedirectResponse` with no further URL encoding, validation, or verification:

::: code-group
```ts [TS]
redirect.away('https://www.google.com');
```
```js [JS]
redirect.away('https://www.google.com');
```
:::

### Redirecting With Flashed Session Data

Usually, redirecting to a new URL and flashing data to the session happen at the same moment. When you flash a success message to the session after successfully completing an activity, this is often done. Create a `RedirectResponse` object and flash data to the session in a single, fluent method chain for convenience:

::: code-group
```ts [TS]
import type { HttpContext } from '@ostro/contracts/router';

Route.post('/user/profile', ({ redirect }: HttpContext) => {
    // ...
    redirect.to('dashboard').with('status', 'Profile updated!');
});
```
```js [JS]
Route.post('/user/profile', function ({ redirect }) {
    // ...
    redirect.to('dashboard').with('status', 'Profile updated!');
});
```
:::

You can show the flashing message from the `session` after the user is redirected. For instance, consider the following EJS syntax:

::: code-group
```ts [TS]
<% if (helpers.session('status')) { %>
    <div class="alert alert-success">
        <%= helpers.session('status') %>
    </div>
<% } %>
```
```js [JS]
<% if (helpers.session('status')) { %>
    <div class="alert alert-success">
        <%= helpers.session('status') %>
    </div>
<% } %>
```
:::

### Redirecting With Input

Before redirecting the user to a new location, you may use the `withInput` function offered by the `RedirectResponse` class to save the current request's input data to the session. If the user encounters a validation error, this is usually done. You can simply recover the input once it has been flashed to the session on the next request to repopulate the form:

::: code-group
```ts [TS]
redirect.back().withInput();
```
```js [JS]
redirect.back().withInput();
```
:::

## Other Response Types

Other sorts of `response` instances can be generated using the response object. When the response is invoked without any parameters, an `@ostro/contracts/routing/responseFactory` contract implementation is returned. This contract has a number of options for creating replies.

### View Responses

Use the `view` method if you require control over the response's status and headers but also need to return a view as the response's content:

::: code-group
```ts [TS]
response.view('hello', $data, 200).header('Content-Type', $type);
```
```js [JS]
response.view('hello', $data, 200).header('Content-Type', $type);
```
:::

Of course, you may use the response view method if you don't need to pass a custom HTTP status code or custom headers.

### JSON Responses

The `json` method will set the `Content-Type` header to `application/json` and use the `JSON.stringify` NodeJS function to convert the supplied array to JSON:

::: code-group
```ts [TS]
return response.json({
    'name' :  'Abigail',
    'state':  'CA',
});
```
```js [JS]
return response.json({
    'name' :  'Abigail',
    'state':  'CA',
});
```
:::

You may use the json method in conjunction with the `withCallback` method to generate a `JSONP` response:

::: code-group
```ts [TS]
return response
            .jsonp({'name' :  'Abigail', 'state' :  'CA'], request.input('callback'))
```
```js [JS]
return response
            .jsonp({'name' :  'Abigail', 'state' :  'CA'], request.input('callback'))
```
:::

## File Downloads

The `download` method may be used to provide a response that instructs the user's browser to download the file at the specified location. The second input to the `download` function is a filename, which will decide the filename that the user sees while downloading the item. Finally, as the method's third argument, you may send an array of HTTP headers:

::: code-group
```ts [TS]
return response.download($pathToFile);

return response.download($pathToFile, $name, $headers);
```
```js [JS]
return response.download($pathToFile);

return response.download($pathToFile, $name, $headers);
```
:::

## Response Macros

You may use the `macro` method on the `Response` class to construct a custom response that you can reuse in a variety of your routes and controllers. This function is often called from one of your application's service providers' `boot` method, such as the `app/providers/appServiceProvider` service provider:

::: code-group
```ts [TS]
import ServiceProvider from '@ostro/support/serviceProvider';
import Response from '@ostro/foundation/http/response';
class AppServiceProvider extends ServiceProvider {

    /**
     * Bootstrap any application services.
     *
     * @return void
     */
    public boot(): void {
        Response.macro('caps', ($value: any) => {
            return $value.capitalize();
        });
    }
}
export default AppServiceProvider
```
```js [JS]
const ServiceProvider = require('@ostro/support/serviceProvider')
const Response = require('@ostro/foundation/http/response')
class AppServiceProvider extends ServiceProvider {

    /**
     * Bootstrap any application services.
     *
     * @return void
     */
    boot() {
        Response.macro('caps', function($value) {
            return $value.capitalize();
        });
    }
}
module.exports = AppServiceProvider
```
:::

The first parameter to the macro function is a name, and the second argument is a closure. When invoking the macro name from a `ResponseFactory` implementation or the response helper, the macro's closure will be executed:

::: code-group
```ts [TS]
response.caps('foo')
```
```js [JS]
response.caps('foo')
```
:::
