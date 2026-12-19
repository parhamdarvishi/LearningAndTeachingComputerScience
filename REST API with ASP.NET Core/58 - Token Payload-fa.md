---
title: Token Payload
lang: fa
dir: rtl
chapter: 58
section: Security
tags:
  - rest-api
  - aspnet-core
  - jwt
  - security
created: 2026-12-19
---

> [!abstract] فصل ۵۸ — Security
> چه چیزی واقعاً **داخل یک JWT** است، و چرا payload برای همه **خوانا** است.

# ۵۸ — Token Payload

## ساختار

یک JWT سه بخش Base64Url است که با نقطه به هم چسبیده‌اند:

```text
header.payload.signature
  │        │        │
  │        │        └── HMAC-SHA256(header + "." + payload, secret)
  │        └────────── claims (JSON) — رمزنگاری‌نشده
  └─────────────────── { "alg": "HS256", "typ": "JWT" }
```

## یک payload رمزگشایی‌شده

```json
{
  "sub": "8f1c2e4a-9b77-4b08-8c39-7a3e2d1f0c11",
  "email": "user@example.com",
  "role": ["Admin", "Editor"],
  "jti": "0c3f7a52-2b1d-4e6a-9d43-5a1e8f0b7c22",
  "iss": "https://localhost:5001",
  "aud": "https://localhost:5001",
  "iat": 1763100000,
  "nbf": 1763100000,
  "exp": 1763100900
}
```

## Claimهای ثبت‌شده (registered)

| Claim | معنا |
| ----- | ------- |
| `sub` | Subject — شناسهٔ کاربر |
| `iss` | Issuer |
| `aud` | Audience — token برای چه کسی است |
| `exp` | زمان انقضا |
| `nbf` | معتبر **نه پیش از** |
| `iat` | زمان **صدور** |
| `jti` | شناسهٔ یکتای token (برای revocation) |
| `role` | نقش اپلیکیشن (ASP.NET Core آن را به `ClaimTypes.Role` map می‌کند) |

## چه چیزی نباید در payload باشد

> [!danger] payload امضا می‌شود، رمزنگاری نمی‌شود
> هر کسی که token را دارد می‌تواند آن را **Base64Url-decode** کند و هر claim را بخواند. هرگز نگذارید:
> - رمزها یا hash رمزها
> - شمارهٔ ملی / شمارهٔ کارت اعتباری
> - secretهای داخلی یا connection stringها
> - ماتریس‌های کامل مجوز که جزئیات داخلی شما را فاش می‌کنند

## اندازه‌گذاری

| نگرانی | راهنما |
| ------- | -------- |
| اندازهٔ token | زیر ~۴ کیلوبایت نگه دارید — tokenهای بزرگ به محدودیت‌های header در proxyها می‌خورند |
| claimهای نقش | چند نقش درشت را به صدها claim ریز ترجیح دهید |
| مجوزها | به‌ازای هر request از سرور fetch کنید، یا از reference token استفاده کنید |

> [!tip] `aud` و `iss` را هم اعتبارسنجی کنید
> بررسی امضا به‌تنهایی کافی نیست: بدون `ValidateAudience` و `ValidateIssuer`، یک token صادرشده برای یک اپلیکیشن **دیگر** که همان کلید را به اشتراک می‌گذارد پذیرفته می‌شود.

---

**قبلی:** [[57 - Identity Service (Part 3)]] · **بعدی:** [[85 - Anemic vs Rich Domain Model]]

#rest-api/jwt
