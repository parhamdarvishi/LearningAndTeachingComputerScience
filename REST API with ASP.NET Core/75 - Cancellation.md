---
title: Cancellation
chapter: 75
section: Performance
tags:
  - rest-api
  - aspnet-core
  - cancellation
created: 2026-11-14
---

> [!abstract] Chapter 75 — Performance
> The **shape** of cancellation code: pass the token, check it, and stop cleanly.

# 75 — Cancellation

## The layer contract

Every async method that can take measurable time should accept a token:

```csharp
// Controller
public async Task<IActionResult> Search(string q, CancellationToken ct)

// Service
public Task<List<ProductDto>> SearchAsync(string q, CancellationToken ct)

// Repository
public Task<List<Product>> SearchAsync(string q, CancellationToken ct)

// External call
await _http.SendAsync(request, ct);
```

| Layer | Responsibility |
| ----- | -------------- |
| Controller | Receives the token from the framework |
| Service | Passes it down — never ignores it |
| Repository / EF Core | Aborts the query |
| `HttpClient` | Aborts the outbound call |

## Cooperative cancellation

```csharp
foreach (var item in batch)
{
    ct.ThrowIfCancellationRequested();

    if (ct.IsCancellationRequested)
        break;                       // graceful exit

    await ProcessAsync(item, ct);
}
```

| API | Behaviour |
| --- | --------- |
| `ct.ThrowIfCancellationRequested()` | Throws `OperationCanceledException` |
| `ct.IsCancellationRequested` | Lets you exit gracefully |
| `ct.Register(...)` | Runs a callback on cancellation |

## A timeout that does not leak

```csharp
public async Task<IActionResult> Slow(CancellationToken ct)
{
    using var cts = CancellationTokenSource.CreateLinkedTokenSource(ct);
    cts.CancelAfter(TimeSpan.FromSeconds(3));

    try
    {
        return Ok(await _service.SlowOperationAsync(cts.Token));
    }
    catch (OperationCanceledException) when (!ct.IsCancellationRequested)
    {
        return Problem(statusCode: StatusCodes.Status504GatewayTimeout,
                       title: "The upstream service timed out.");
    }
}
```

> [!info] Distinguish *who* cancelled
> - `ct.IsCancellationRequested == true` → the **client** gave up → return nothing, do not log as an error.
> - Only the linked source cancelled → **our timeout** → return `504` and log a warning.

> [!tip] Structured concurrency
> Using `CreateLinkedTokenSource` (rather than overwriting `ct`) preserves the caller's intent while adding your own deadline.

---

**Prev:** [[74 - CancellationToken]] · **Next:** [[70 - API Performance]]

#rest-api/performance
