---
title: HTTP Client و Resiliency — فهرست
lang: fa
dir: rtl
tags:
  - http-client
  - resiliency
  - polly
  - index
created: 2026-11-15
---

> [!abstract] HTTP Client و Resiliency
> یک مرجع کامل و فصل‌به‌فصل از یادداشت‌های **HTTP Client**: از **صدا زدن مستقیم یک API** (`new HttpClient()`)، از راه **سه ثبت factory** (named، typed، per-type)، مسئلهٔ lifetime **short-lived در برابر long-lived** و **port exhaustion**، تا **correlation ID** برای distributed tracing و پشتهٔ **resiliency** — **retry policy**، **exponential backoff با jitter**، و **circuit breaker**.
>
> **۱۱ یادداشت** · دقیقاً به ترتیب مطالب اصلی · همه‌ی متن‌های فارسی به انگلیسی بازنویسی شده‌اند.

---

**نویسنده:** Parham Darvishi
**LinkedIn:** [parham-darvishi](https://www.linkedin.com/in/parham-darvishi-26b6b8161/) · **GitHub:** [parhamdarvishi](https://github.com/parhamdarvishi) · **Telegram:** `codemasters`

---

## 🟪 ۱. مبانی · استفاده از `HttpClient` · `01 – 03`

| # | یادداشت |
| :-: | ---- |
| 01 | [[01 - Direct HttpClient]] |
| 02 | [[02 - Named HttpClient]] |
| 03 | [[03 - Typed HttpClient]] |

## 🟦 ۲. Lifetime و DNS · `04 – 06`

| # | یادداشت |
| :-: | ---- |
| 04 | [[04 - Long-lived vs Short-lived HttpClient]] |
| 05 | [[05 - Port Exhaustion]] |
| 06 | [[06 - Which Approach to Use]] |

## 🟩 ۳. Correlation · `07`

| # | یادداشت |
| :-: | ---- |
| 07 | [[07 - Correlation in HTTP Requests]] |

## 🟨 ۴. Resiliency · `08 – 10`

| # | یادداشت |
| :-: | ---- |
| 08 | [[08 - Resiliency in API Calls]] |
| 09 | [[09 - Retry Policy]] |
| 10 | [[10 - Circuit Breaker Pattern]] |

## ⬛ پیوست

| # | یادداشت |
| :-: | ---- |
| — | [[11 - Style Snippet]] *(CSS اختیاری این پوشه)* |
| — | [[HTTP Client]] *(مطالب منبع اصلی)* |

---

> [!tip] شیوه‌ی خواندن این مجموعه
> هر یادداشت با لینک‌های **Prev / Index / Next** تمام می‌شود، تا بتوانید کل مطالب را به‌صورت ترتیبی مطالعه کنید. هر یادداشت همچنین یک property به نام `section` و یک tag به شکل `#http-client/...` دارد، تا بتوانید در پنل **Tags** بر اساس موضوع فیلتر کنید.

> [!info] استایل‌دهی
> برای snippet اختیاری `http-client-notes.css` به [[11 - Style Snippet]] نگاه کنید — این snippet طرح رنگی آبی/teal، calloutهای رنگی، جدول‌های زبرا و palette آرام‌تری برای code اضافه می‌کند. یادداشت‌ها **بدون** آن هم کاملاً خوب رندر می‌شوند.

> [!note] سیاست ترجمه
> مطالب منبع تقریباً کاملاً انگلیسی است؛ تنها قطعه‌های غیرانگلیسی OCR به‌هم‌ریختهٔ اسلایدها بودند (مثلاً `evnc Task`، `Dr`، `ra)8`، `pS`). در این یادداشت‌ها کد به C# قابل‌کامپایل **بازسازی** شده، و هیچ متن غیرانگلیسی‌ای در هیچ جای پوشه باقی نمانده.
>
> نسخه‌ی `-fa` هر یادداشت، ترجمه‌ی فارسی همان مطالب است: **اصطلاحات تخصصی حوزه‌ی کامپیوتر به انگلیسی نگه داشته شده‌اند** و متن به‌صورت راست‌به‌چپ (`dir: rtl`) ارائه می‌شود.

> [!success] نمونه‌های تأییدشده
> هر بلوک C# در این پوشه (typed و named clientها، `IHttpClientFactory`، `PooledConnectionLifetime`، correlation handlerها، **Refit**، Polly retry / circuit-breaker و `AddStandardResilienceHandler` مایکروسافت) روی **.NET 10** با `Microsoft.Extensions.Http`، `Microsoft.Extensions.Http.Resilience`، `Microsoft.Extensions.Http.Polly`، `Polly` و `Refit` **کامپایل شده‌اند** — build با **۰ خطا** پاس می‌شود.

#http-client/index
