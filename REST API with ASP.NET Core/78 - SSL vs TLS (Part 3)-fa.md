---
title: SSL در برابر TLS (قسمت ۳)
lang: fa
dir: rtl
chapter: 78
section: Security
tags:
  - rest-api
  - aspnet-core
  - security
  - tls
  - ssl
created: 2026-12-19
---

> [!abstract] فصل ۷۸ — Security
> گام‌های **۷ تا ۸**: انتقال دادهٔ رمزنگاری‌شده و termination — جایی که تفاوت عملی نمایان می‌شود.

# ۷۸ — SSL در برابر TLS — قسمت ۳

## ۷) انتقال دادهٔ رمزنگاری‌شده

> اتصال برقرار شده، تنظیمات توافق شده، و authentication کامل شده — **انتقال داده بالاخره می‌تواند شروع شود**.

| پروتکل | رمزنگاری |
| -------- | ---------- |
| **SSL** | از **الگوریتم‌های رمزنگاری قدیمی‌تر** استفاده می‌کند، بعضی‌شان **آسیب‌پذیر** |
| **TLS** | از الگوریتم‌های رمزنگاری **به‌روز و مقاوم‌تر** استفاده می‌کند |

| نسل | cipher معمول | وضعیت |
| ---------- | -------------- | ------ |
| SSL 3.0 | RC4, 3DES-CBC, MD5 MAC | ❌ شکسته (POODLE) |
| TLS 1.0 / 1.1 | AES-CBC, SHA-1, RSA key exchange | ❌ منسوخ |
| TLS 1.2 | AES-GCM, SHA-256, ECDHE | ✅ قابل‌قبول |
| TLS 1.3 | AES-GCM / ChaCha20-Poly1305، فقط AEAD | ✅ توصیه‌شده |

## ۸) Termination

> **SSL و TLS:** بعد از تکمیل انتقال داده، **پیام‌های alert** می‌توانند توسط client و server برای **پایان‌دادن به اتصال** فرستاده شوند.

```text
Client ──► close_notify ──► Server
Client ◄── close_notify ◄── Server
        (TCP connection closed)
```

## اعمال TLS مدرن در ASP.NET Core

```csharp
// Kestrel — فقط TLS 1.2 و 1.3
builder.WebHost.ConfigureKestrel(options =>
{
    options.ConfigureHttpsDefaults(https =>
        https.SslProtocols = SslProtocols.Tls12 | SslProtocols.Tls13);
});

// HttpClient خروجی — سرورهای ضعیف‌تر را رد می‌کند
builder.Services.AddHttpClient("secure", c => { })
    .ConfigurePrimaryHttpMessageHandler(() => new HttpClientHandler
    {
        SslProtocols = SslProtocols.Tls12 | SslProtocols.Tls13
    });
```

> [!danger] بافت انطباق (compliance)
> PCI-DSS، HIPAA و بیشتر حسابرسان حالا **حداقل TLS 1.2** را الزامی می‌کنند. ابزارهای scan (SSL Labs) TLS 1.0/1.1 را به‌عنوان failure علامت می‌زنند — پیش از audit حذفشان کنید، نه حین آن.

> [!tip] وقتی هر دو سر را کنترل می‌کنید TLS 1.3 را ترجیح دهید
> round-trip کمتر، حذف کامل cipherهای غیر-AEAD، و رمزنگاری بخش بیشتری از handshake. تنها دلیل نگه‌داشتن 1.2، clientهای قدیمی‌تر است.

---

**قبلی:** [[77 - SSL vs TLS (Part 2)]] · **بعدی:** [[79 - Software Architecture Patterns]]

#rest-api/tls
