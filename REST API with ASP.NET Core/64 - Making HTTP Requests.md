---
title: Making HTTP Requests
chapter: 64
section: ASP.NET Core
tags:
  - rest-api
  - aspnet-core
  - http
  - httpclient
created: 2026-11-14
---

> [!abstract] Chapter 64 — ASP.NET Core
> Calling **other** APIs from your API — safely, without socket exhaustion.

# 64 — Making HTTP Requests

## `IHttpClientFactory`

Do **not** `new HttpClient()` per call, and do not hold one forever in a static field. Use the factory.

```csharp
builder.Services.AddHttpClient<IGitHubClient, GitHubClient>(client =>
{
    client.BaseAddress = new Uri("https://api.github.com/");
    client.DefaultRequestHeaders.UserAgent.ParseAdd("MyApi/1.0");
    client.Timeout = TimeSpan.FromSeconds(10);
});
```

```csharp
public class GitHubClient : IGitHubClient
{
    private readonly HttpClient _http;
    public GitHubClient(HttpClient http) => _http = http;

    public async Task<RepoDto?> GetRepoAsync(string owner, string name, CancellationToken ct)
    {
        using var response = await _http.GetAsync($"repos/{owner}/{name}", ct);

        if (response.StatusCode == HttpStatusCode.NotFound) return null;
        response.EnsureSuccessStatusCode();

        return await response.Content.ReadFromJsonAsync<RepoDto>(ct);
    }
}
```

## With a typed client and Polly resilience

```csharp
builder.Services
    .AddHttpClient<IInventoryClient, InventoryClient>(c =>
        c.BaseAddress = new Uri(builder.Configuration["Services:Inventory"]!))
    .AddStandardResilienceHandler();   // .NET 8: retry, timeout, circuit breaker
```

## Comparison

| Approach | Socket issue | Testability | Recommendation |
| -------- | ------------ | ----------- | -------------- |
| `new HttpClient()` per call | ❌ Socket exhaustion | ⚠️ | Avoid |
| `static readonly HttpClient` | ✅ | ❌ Hard to fake | Only for tiny apps |
| `IHttpClientFactory` | ✅ | ✅ | **Default choice** |
| Typed client (`AddHttpClient<T>`) | ✅ | ✅ | Best for real integrations |

> [!warning] Always pass `CancellationToken`
> `ct` from the controller flows from the client connection. Without it, a closed tab keeps a downstream call alive and holds a thread (see [[74 - CancellationToken]]).

> [!danger] Never log authorization headers
> `Authorization`, `Cookie` and `Set-Cookie` must be redacted in logs and telemetry, or the logs become a credential store.

---

**Prev:** [[63 - Environments]] · **Next:** [[65 - Logging]]

#rest-api/http-client
