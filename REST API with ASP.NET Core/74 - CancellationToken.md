---
title: CancellationToken
chapter: 74
section: Performance
tags:
  - rest-api
  - aspnet-core
  - cancellation
created: 2026-11-14
---

> [!abstract] Chapter 74 — Performance
> Stop the server from doing work nobody is waiting for.

# 74 — CancellationToken

## Why it exists

> Cancellation tokens in ASP.NET Core serve a practical purpose: they **stop the server from doing unnecessary work**. This is essential in web development, where **resources are finite and user patience is even more so**. A well-designed API takes both into account.

```text
Client closes the tab
        │
        ▼
Kestrel cancels the request token
        │
        ▼
CancellationToken fires ──► EF Core query aborted
                        ──► HttpClient call aborted
                        ──► loop exits
```

## How to use it

```csharp
[HttpGet("{id:int}")]
public async Task<ActionResult<ProductDto>> GetById(int id, CancellationToken cancellationToken)
{
    var product = await _repository.GetAsync(id, cancellationToken);

    return product is null
        ? NotFound()
        : Ok(product);
}
```

```csharp
public async Task<Product?> GetAsync(int id, CancellationToken ct)
    => await _db.Products.AsNoTracking()
        .FirstOrDefaultAsync(p => p.Id == id, ct);
```

## Where the token comes from

| Source | Triggered by |
| ------ | ------------ |
| Action parameter | ASP.NET Core binds `HttpContext.RequestAborted` |
| `HttpContext.RequestAborted` | Client disconnect or request timeout |
| `stoppingToken` (hosted services) | Application shutdown |
| Manual `CancellationTokenSource` | Your own timeout logic |

## Combining tokens (.NET 8)

```csharp
using var cts = CancellationTokenSource.CreateLinkedTokenSource(
    requestToken, _shutdownToken);
cts.CancelAfter(TimeSpan.FromSeconds(5));

await _client.GetAsync(url, cts.Token);
```

> [!warning] Swallowing `OperationCanceledException` is a bug
> If the client disconnected, do not log it as an error and do not retry. Filter it:
> ```csharp
> catch (OperationCanceledException) when (ct.IsCancellationRequested) { /* expected */ }
> ```

> [!tip] Do not cancel writes carelessly
> Cancelling *inside* a write transaction can leave partial state. Either make the operation atomic, or ignore cancellation after the point of no return.

---

**Prev:** [[66 - Serilog]] · **Next:** [[71 - Metrics]]

#rest-api/performance
