---
title: SSL در برابر TLS (قسمت ۲)
lang: fa
dir: rtl
chapter: 77
section: Security
tags:
  - rest-api
  - aspnet-core
  - security
  - tls
  - ssl
created: 2026-12-19
---

> [!abstract] فصل ۷۷ — Security
> گام‌های **۳ تا ۶**: certificate، key exchange، client certificate، و تکمیل.

# ۷۷ — SSL در برابر TLS — قسمت ۲

## ۳) Certificate سرور

> **SSL و TLS:** بعد از تبادل پیام‌های «ClientHello» و «ServerHello»، server **certificate دیجیتال** خود را به client می‌فرستد.

```text
Server ──► Certificate (public key + identity + CA signature) ──► Client
                │
                └─► Client verifies: chain, expiry, hostname, revocation
```

## ۴) Key exchange

> در این فاز، پروتکل‌ها **به‌طور چشمگیری** تفاوت دارند.

| پروتکل | Key exchange |
| -------- | ------------ |
| **SSL** | عمدتاً از **RSA** برای تبادل کلید استفاده می‌کند |
| **TLS** | از مکانیزم‌های دیگری مثل **DH** و **ECDH** استفاده می‌کند |

> [!info] چرا RSA key exchange کنار گذاشته شد
> با RSA key exchange، کلید session با کلید بلندمدت سرور رمزنگاری می‌شود. هر کسی که ترافیک را ضبط کند و بعداً آن کلید را به دست آورد، می‌تواند **همهٔ sessionهای گذشته** را رمزگشایی کند (بدون *forward secrecy*). DH/ECDH هر session یک کلید **تازه** تولید می‌کند، پس به خطر افتادن certificate، تاریخچه را افشا نمی‌کند.

## ۵) Certificate client (اختیاری)

> **SSL و TLS:** بعد از تبادل کلیدها، server می‌تواند **certificate client** را درخواست کند اگر باید هویت client را اعتبارسنجی کند.

```csharp
// Mutual TLS in Kestrel
builder.WebHost.ConfigureKestrel(options =>
{
    options.ConfigureHttpsDefaults(https =>
    {
        https.ClientCertificateMode = ClientCertificateMode.RequireCertificate;
    });
});
```

## ۶) پیام‌های «Finished» client و server

> **SSL و TLS:** پس از تکمیل فاز authentication، پیام‌های «Finished» فرستاده می‌شوند. تنها تفاوت بین پروتکل‌ها این‌جاست که **محاسبات رمزنگاری پشت پیام می‌تواند متفاوت باشد**.

| گام | SSL | TLS |
| ---- | --- | --- |
| Certificate | ✅ | ✅ |
| Key exchange | RSA | DH / ECDH |
| Certificate client | ✅ اختیاری | ✅ اختیاری |
| Handshake MAC | مبتنی بر MD5/SHA-1 | HMAC روی کل transcript |

> [!tip] بهداشت certificate
> تمدید را خودکار کنید (Let's Encrypt / ACME، یا certificateهای مدیریت‌شده)، انقضا را monitor کنید، و چیزی را دستی pin نکنید که نمی‌توانید بچرخانید.

---

**قبلی:** [[76 - SSL vs TLS (Part 1)]] · **بعدی:** [[78 - SSL vs TLS (Part 3)]]

#rest-api/tls
