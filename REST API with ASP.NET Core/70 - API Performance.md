---
title: API Performance
chapter: 70
section: Performance
tags:
  - rest-api
  - aspnet-core
  - performance
created: 2026-11-14
---

> [!abstract] Chapter 70 — Performance
> The **checklist** of techniques that make an API fast — ordered from cheapest to most invasive.

# 70 — API Performance

## Techniques

| # | Technique | Impact | Notes |
| :-: | --------- | ------ | ----- |
| 1 | **Async process** | 🔼 High | `async/await` end-to-end; never `.Result` / `.Wait()` |
| 2 | **Caching** | 🔼🔼 Very high | Memory cache, distributed cache, response cache |
| 3 | **Load balancing** | 🔼🔼 Very high | Horizontal scale behind a reverse proxy |
| 4 | **Pagination** (for query-based APIs) | 🔼 High | Bounds response size |
| 5 | **Connection pooling** | 🔼 High | Reuse database connections |
| 6 | **Limit payload** (like GraphQL) | 🔼 Medium | Return only what the client needs |
| 7 | **Rate limiting** | 🔼 Medium | Protects against abuse and thundering herds |
| 8 | **Compress payload** | 🔼 Medium | gzip / Brotli / `ResponseCompression` |

## Pagination — two styles

> **Pagination (For Query Based API)** — `Skip` / `Take`, or `PageNumber` / `PageSize`

```csharp
[HttpGet]
public async Task<IActionResult> GetAll(
    [FromQuery] int pageNumber = 1,
    [FromQuery] int pageSize = 20,
    CancellationToken ct = default)
{
    pageSize = Math.Clamp(pageSize, 1, 100);      // ⚠️ always cap it

    var items = await _repository.Query()
        .Skip((pageNumber - 1) * pageSize)
        .Take(pageSize)
        .Select(p => new ProductDto { Id = p.Id, Name = p.Name })
        .ToListAsync(ct);

    return Ok(items);
}
```

| Style | Pros | Cons |
| ----- | ---- | ---- |
| **Offset** (`Skip`/`Take`) | Simple, allows jumping to page N | Slower on deep pages; skips/duplicates on inserts |
| **Keyset** (`Where Id > lastId`) | Fast at any depth, stable | No random access; needs a sort key |

## Compression

```csharp
builder.Services.AddResponseCompression(options =>
{
    options.EnableForHttps = true;
    options.Providers.Add<BrotliCompressionProvider>();
    options.Providers.Add<GzipCompressionProvider>();
});

app.UseResponseCompression();
```

## Rate limiting (.NET 7+)

```csharp
builder.Services.AddRateLimiter(options =>
{
    options.AddFixedWindowLimiter("fixed", o =>
    {
        o.PermitLimit = 100;
        o.Window = TimeSpan.FromMinutes(1);
        o.QueueLimit = 0;
    });
});

app.UseRateLimiter();
```

> [!warning] Uncapped `pageSize` is a denial-of-service waiting to happen
> `?pageSize=1000000` will happily load a million rows. Always `Math.Clamp` and validate against a maximum.

> [!tip] Measure before optimizing
> Use `dotnet-counters`, BenchmarkDotNet or OpenTelemetry traces to find the real bottleneck. Most slow APIs are slow because of **N+1 queries** and **chatty synchronous I/O**, not compression.

---

**Prev:** [[69 - Quartz.NET]] · **Next:** [[71 - Metrics]]

#rest-api/performance
