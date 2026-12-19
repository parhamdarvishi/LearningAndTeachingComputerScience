---
title: ساخت HTTP Request
lang: fa
dir: rtl
chapter: 64
section: ASP.NET Core
tags:
  - rest-api
  - aspnet-core
  - http
  - httpclient
created: 2026-12-19
---

> [!abstract] فصل ۶۴ — ASP.NET Core
> صدا زدن **APIهای دیگر** از API شما — به‌شکل ایمن، بدون socket exhaustion.

# ۶۴ — ساخت HTTP Request

## `IHttpClientFactory`

به‌ازای هر فراخوانی `new HttpClient()` نسازید، و یکی را تا ابد در یک فیلد static نگه ندارید. از factory استفاده کنید.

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

## با typed client و Polly resilience

```csharp
builder.Services
    .AddHttpClient<IInventoryClient, InventoryClient>(c =>
        c.BaseAddress = new Uri(builder.Configuration["Services:Inventory"]!))
    .AddStandardResilienceHandler();   // .NET 8: retry, timeout, circuit breaker
```

## مقایسه

| رویکرد | مشکل socket | Testability | توصیه |
| -------- | ------------ | ----------- | -------------- |
| `new HttpClient()` به‌ازای هر فراخوانی | ❌ socket exhaustion | ⚠️ | پرهیز کنید |
| `static readonly HttpClient` | ✅ | ❌ سخت برای fake | فقط برای اپ‌های ریز |
| `IHttpClientFactory` | ✅ | ✅ | **انتخاب پیش‌فرض** |
| Typed client (`AddHttpClient<T>`) | ✅ | ✅ | بهترین برای integrationهای واقعی |

> [!warning] همیشه `CancellationToken` پاس بدهید
> `ct` از controller از اتصال client می‌آید. بدون آن، یک تب بسته‌شده یک فراخوانی پایین‌دست را زنده نگه می‌دارد و یک thread را نگه می‌دارد (به [[74 - CancellationToken]] نگاه کنید).

> [!danger] هرگز headerهای authorization را log نکنید
> `Authorization`، `Cookie` و `Set-Cookie` باید در logها و telemetry redacted شوند، وگرنه logها به یک مخزن credential تبدیل می‌شوند.

---

**قبلی:** [[63 - Environments]] · **بعدی:** [[65 - Logging]]

#rest-api/http-client
