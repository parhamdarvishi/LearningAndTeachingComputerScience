---
title: ASP.NET Core gRPC — فهرست
lang: fa
dir: rtl
tags:
  - grpc
  - aspnet-core
  - index
created: 2026-11-14
---

> [!abstract] ASP.NET Core gRPC — Remote Procedure Call روی HTTP/2
> یک مرجع کامل و فصل‌به‌فصل از یادداشت‌های **ASP.NET Core gRPC**: از **اینکه RPC و gRPC چیست**، از راه **HTTP/1.1 در برابر HTTP/2**، **تعریف سرویس و Protocol Bufferها**، تا **انواع داده**، **streaming**، **gRPCurl / gRPCui** و **server reflection**.
>
> **۲۹ یادداشت** · دقیقاً به ترتیب مطالب اصلی · همهٔ متن‌های فارسی به انگلیسی بازنویسی شده‌اند.

---

**نویسنده:** Parham Darvishi
**LinkedIn:** [parham-darvishi](https://www.linkedin.com/in/parham-darvishi-26b6b8161/) · **GitHub:** [parhamdarvishi](https://github.com/parhamdarvishi) · **Telegram:** `codemasters`

---

## 🟪 ۱. مبانی · `01 – 05`

| # | یادداشت |
| :-: | ---- |
| 01 | [[01 - What is RPC]] |
| 02 | [[02 - What is gRPC]] |
| 03 | [[03 - HTTP 1.1 vs HTTP 2]] |
| 04 | [[04 - Benefits of gRPC]] |
| 05 | [[05 - Types of RPC Frameworks]] |

## 🟦 ۲. تعریف سرویس · `06 – 09`

| # | یادداشت |
| :-: | ---- |
| 06 | [[06 - What is gRPC (Service Interface)]] |
| 07 | [[07 - Service Definition]] |
| 08 | [[08 - Create gRPC Project (Server)]] |
| 09 | [[09 - Create gRPC Project (Client and Protos)]] |

## 🟩 ۳. Protocol Bufferها · `10 – 11`

| # | یادداشت |
| :-: | ---- |
| 10 | [[10 - Protocol Buffer File]] |
| 11 | [[11 - JSON vs Protobuf]] |

## 🟨 ۴. Message Flow و انواع داده · `12 – 18`

| # | یادداشت |
| :-: | ---- |
| 12 | [[12 - Client Server Message Flow]] |
| 13 | [[13 - Data Types]] |
| 14 | [[14 - Data Types (Well Known Types)]] |
| 15 | [[15 - Data Type Guid]] |
| 16 | [[16 - Data Type Nullable]] |
| 17 | [[17 - Data Type Notes]] |
| 18 | [[18 - Empty in gRPC]] |

## 🟧 ۵. ابزارها · `19 – 21`

| # | یادداشت |
| :-: | ---- |
| 19 | [[19 - gRPCurl]] |
| 20 | [[20 - gRPCui]] |
| 21 | [[21 - gRPC Server Reflection]] |

## 🟥 ۶. قرارداد، Streaming و مرور · `22 – 29`

| # | یادداشت |
| :-: | ---- |
| 22 | [[22 - Protocol Buffer]] |
| 23 | [[23 - Contract First and API Rules]] |
| 24 | [[24 - Streaming in gRPC]] |
| 25 | [[25 - Client Streaming]] |
| 26 | [[26 - Server Streaming]] |
| 27 | [[27 - Bidirectional Streaming]] |
| 28 | [[28 - Unary vs Streaming]] |
| 29 | [[29 - Checklist and Recap]] |

## ⬛ Appendix

| # | یادداشت |
| :-: | ---- |
| — | [[30 - Style Snippet]] *(CSS اختیاری برای این پوشه)* |
| — | [[ASP.net Core gRPC]] *(مطالب منبع اصلی)* |

---

> [!tip] شیوهٔ خواندن این مجموعه
> هر یادداشت با لینک‌های **Prev / Index / Next** تمام می‌شود، تا بتوانید کل مطالب را به‌صورت ترتیبی مطالعه کنید. هر یادداشت همچنین یک property به نام `section` و یک tag به شکل `#grpc/...` دارد، تا بتوانید در پنل **Tags** بر اساس موضوع فیلتر کنید.

> [!info] استایل‌دهی
> برای دیدن snippet اختیاری `grpc-notes.css` به [[30 - Style Snippet]] نگاه کنید که calloutهای رنگی، headingهای کارت‌مانند، نواربندی جدول‌ها و palette آرام‌تر برای code اضافه می‌کند.

> [!note] سیاست ترجمه
> فایل اصلی انگلیسی و فارسی را با هم ترکیب کرده است (پاراگراف فارسی راست‌به‌چپ paste شده بود و به‌هم‌ریخته رسیده بود). در این یادداشت‌ها **هر جملهٔ فارسی به انگلیسی بازنویسی شده است**؛ اصطلاح فارسی فقط جایی نگه داشته می‌شود که کلیدواژه‌ای ارزش شناختن دارد، و هرگز داخل کد، جدول‌ها یا متن جاری انگلیسی نیامده است.
>
> نسخهٔ `-fa` هر یادداشت، ترجمهٔ فارسی همان مطالب است: **اصطلاحات تخصصی حوزهٔ کامپیوتر به انگلیسی نگه داشته شده‌اند** و متن به‌صورت راست‌به‌چپ (`dir: rtl`) ارائه می‌شود.

> [!success] نمونه‌های تأییدشده
> هر بلوک `.proto` و snippet سی‌شارپ در یادداشت‌های [[07 - Service Definition]]، [[14 - Data Types (Well Known Types)]]، [[15 - Data Type Guid]]، [[16 - Data Type Nullable]]، [[18 - Empty in gRPC]] و [[25 - Client Streaming]] → [[27 - Bidirectional Streaming]] **کامپایل و اجرا** شدند، علیه `.NET 10`، `Grpc.AspNetCore 2.71.0`، `Grpc.Net.Client 2.71.0` و `Grpc.Tools 2.72.0` — هر چهار نوع call، `Empty`، `Timestamp` / `Duration`، `repeated`، `bytes` و خطاهای `grpc-status` به‌درستی round-trip می‌کنند.

#grpc/index
