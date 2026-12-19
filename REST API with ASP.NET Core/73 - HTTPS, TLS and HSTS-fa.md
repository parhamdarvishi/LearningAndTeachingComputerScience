---
title: HTTPS، TLS و HSTS
lang: fa
dir: rtl
chapter: 73
section: Security
tags:
  - rest-api
  - aspnet-core
  - security
  - tls
  - https
created: 2026-12-19
---

> [!abstract] فصل ۷۳ — Security
> امنیت transport برای یک API: **redirect به HTTPS**، **اعمال TLS**، و **pin کردن آن با HSTS**.

# ۷۳ — HTTPS، TLS، HSTS

## سه لایه

| لایه | چه می‌کند | API در ASP.NET Core |
| ----- | ------------ | ---------------- |
| **HTTPS** | HTTP روی TLS | `app.UseHttpsRedirection()` |
| **TLS** | اتصال را رمزنگاری و احراز هویت می‌کند | اتصال certificate (Kestrel / proxy) |
| **HSTS** | به مرورگرها می‌گوید *فقط* از HTTPS برای این host استفاده کنند | `app.UseHsts()` |

## پیکربندی معمول

```csharp
var app = builder.Build();

if (!app.Environment.IsDevelopment())
{
    app.UseHsts();                 // 1. Strict-Transport-Security header
}

app.UseHttpsRedirection();         // 2. redirect http→https

app.UseRouting();
app.UseAuthentication();
app.UseAuthorization();
app.MapControllers();
```

```csharp
builder.Services.AddHsts(options =>
{
    options.MaxAge = TimeSpan.FromDays(365);
    options.IncludeSubDomains = true;
    options.Preload = true;
});
```

## هدر پاسخ

```http
Strict-Transport-Security: max-age=31536000; includeSubDomains; preload
```

| Directive | اثر |
| --------- | ------ |
| `max-age` | مرورگر چه مدت به اجبار HTTPS را به یاد می‌آورد |
| `includeSubDomains` | روی هر زیردامنه اعمال می‌شود |
| `preload` | اجازهٔ ورود به فهرست‌های preload مرورگر |

> [!danger] HSTS سخت برگشت‌پذیر است
> به محض اینکه مرورگری `max-age=31536000` را ببیند، برای یک **سال** از HTTP ساده به آن host سر باز می‌زند — حتی اگر هدر را حذف کنید. اول در Development تست کنید، و با `max-age` کوتاه شروع کنید.

> [!warning] HSTS فقط روی پاسخ‌های HTTPS اعمال می‌شود
> مرورگرها `Strict-Transport-Security` ارسال‌شده روی HTTP ساده را **نادیده می‌گیرند**. و هرگز آن را در Development فعال نکنید: `https://localhost` برای همیشه pin می‌شود و خطاهای certificate محلی‌تان پاک‌کردنش بسیار سخت‌تر می‌شود.

> [!tip] پشت یک reverse proxy
> TLS را در Nginx/IIS/Azure Front Door تمام کنید و `X-Forwarded-Proto` را forward کنید. سپس `ForwardedHeaders` را پیکربندی کنید تا `UseHttpsRedirection()` باعث redirect loop نشود.

---

**قبلی:** [[72 - Prometheus]] · **بعدی:** [[76 - SSL vs TLS (Part 1)]] · **مرتبط:** [[12 - HTTP Transport Layer - TCP and TLS]]

#rest-api/security
