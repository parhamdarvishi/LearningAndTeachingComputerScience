---
title: Direct HttpClient
chapter: 1
section: Foundations
tags:
  - http-client
  - direct-httpclient
  - getfromjsonasync
  - antipattern
created: 2026-11-15
---

> [!abstract] Chapter 01 — Foundations
> The **simplest possible** way to call an API from inside an ASP.NET Core action: create a `new HttpClient()`, set a `BaseAddress`, call `GetFromJsonAsync<T>()` and return the result.

# 01 — Direct HttpClient

## The idea

> [!quote] Definition
> **Direct `HttpClient`** means the application code creates the client itself — `using var client = new HttpClient();` — configures it right there, and disposes it at the end of the method.

This is the pattern every tutorial starts with. It works, it reads well, and for a console script or a one-off call it is perfectly fine. In a **server** it is a problem — see [[05 - Port Exhaustion]].

## The source's sample

> [!example] ProductController — direct HTTP call
> ```csharp
> [HttpGet(Name = "DirectHttpClient")]
> public async Task<IActionResult> DirectHttpClient()
> {
>     using var client = new HttpClient();
>     client.BaseAddress = new Uri("https://api.restful-api.dev");
>
>     var products = await client.GetFromJsonAsync<List<Product>>("objects");
>
>     return Ok(products);
> }
> ```

`GetFromJsonAsync<T>()` is an extension method from `System.Net.Http.Json`: it sends a `GET`, checks the status code, and **deserializes the JSON body** into `T` in one call (internally `System.Text.Json`).

> [!warning] The slide text arrived as OCR garbage
> In the original picture the signature came out as `public evnc Task<IActionResult> DirectHttpClient()`. The block above is the **reconstructed, compilable** version — `async` instead of `evnc`, and the closing `}` that the OCR lost.

## Step by step

| Step | Code | What it does |
| ---- | ---- | ------------ |
| 1 | `new HttpClient()` | Creates a client with a brand-new connection pool |
| 2 | `client.BaseAddress` | Relative URIs are resolved against this base |
| 3 | `GetFromJsonAsync<List<Product>>("objects")` | `GET https://api.restful-api.dev/objects` → `List<Product>` |
| 4 | `return Ok(products)` | 200 OK with the list serialized back to JSON |
| 5 | `using` | Disposes the client — **and its socket pool** — immediately |

## The response shape of the demo API

> [!example] `GET https://api.restful-api.dev/objects` (abridged)
> ```json
> [
>   {
>     "id": "1",
>     "name": "Google Pixel 6 Pro",
>     "data": { "color": "Cloudy White", "capacity": "128 GB" }
>   }
> ]
> ```
>
> ```csharp
> public sealed class Product
> {
>     public string Id { get; set; } = string.Empty;
>     public string Name { get; set; } = string.Empty;
>     public JsonElement? Data { get; set; }   // the API uses a free-form object
> }
> ```
>
> The `data` property is different for every product, so `JsonElement` (or `Dictionary<string, object?>`) is the honest type — a fixed DTO would silently drop fields.

## What is wrong with it in a server

> [!danger] Two problems, one root cause
> - **Socket exhaustion** — every call creates and throws away a connection pool; TCP ports stay in `TIME_WAIT` ([[05 - Port Exhaustion]]).
> - **Nothing is configurable** — no timeout policy, no retry, no resilience, no logging, no correlation header, and no way to fake the client in a unit test.
>
> The fix is not "make the client static" — it is **let the DI container own the client**. Continue with [[02 - Named HttpClient]].

> [!tip] When direct is still acceptable
> - A throw-away script, a migration tool, or a one-shot console job.
> - Inside a **typed client** you may still `new SocketsHttpHandler()` once — but you register that client, you do not create an `HttpClient` per request.

> [!important] Always pass a CancellationToken
> The production version of this action should be `DirectHttpClient(CancellationToken ct)` and pass `ct` to `GetFromJsonAsync`. Without it, a closed browser tab keeps the downstream call alive and holds a thread.

---

**Index:** [[00 - Index]] · **Next:** [[02 - Named HttpClient]]

#http-client/foundations
