---
title: Subdomain Distilling
lang: fa
dir: rtl
chapter: 12
section: Domain
tags:
  - ddd
  - domain
  - distilling
  - problem-space
created: 2026-11-14
---

> [!abstract] فصل ۱۲ — Domain
> **Distill** کردن subdomainها: برای شناسایی domainها باید اول **مرزهایشان** را بشناسید — و برای آن باید مطمئن شوید مسئلهٔ درست را حل می‌کنید.

# ۱۲ — Subdomain Distilling

## اصل

> [!quote] Distilling subdomainها
> برای اینکه بتوانیم domainها را **شناسایی** کنیم، باید اول **مرز** هر domain را **بشناسیم**.

Distilling عملِ **ته‌نشین کردن کسب‌وکار** است: برداشتن بخش‌هایی که مهم نیستند و نام‌گذاری بخش‌هایی که مهم‌اند، تا آنچه می‌ماند Core ([[09 - Core Subdomain]]) و مرزهای دور آن باشد.

```text
Business  (everything the company does)
   │  filter: what differentiates us?
   ▼
Core Domain  +  Supporting  +  Generic
   │  filter: where do the words change meaning?
   ▼
Bounded Contexts   → [[16 - Bounded Context (Part 1)]]
```

## «مسئله» چیست؟

> [!info] مسئله چیست؟
> چیزی است که **به شما کمک می‌کند درست تصمیم بگیرید و منابع را مدیریت کنید**. ممکن است به **کل Domain** مربوط باشد، یا **فقط بخشی از آن**.

نام‌گذاری دقیق مسئله همان چیزی است که به شما اجازه می‌دهد بگویید *«این subdomain در scope است و آن یکی نیست»*. بدون آن، همه چیز در scope است، و بنابراین هیچ چیز نیست.

## دو الگوی شکست

**دو** چیز در یک مسئله می‌تواند اشتباه شود:

> [!warning] دو پاسخ اشتباه
> 1. **راه‌حل اشتباه برای مسئلهٔ درست** — تحلیل درست بود، پیاده‌سازی نه. قابل جبران: کد را درست کنید.
> 2. **راه‌حل برای مسئله‌ای که درست شناسایی نشد** (یا اشتباه شناسایی شد) — تحلیل غلط بود، پس *کد را نمی‌توان درست کرد*، فقط می‌توان حذفش کرد. **بسیار گران‌تر.**

| شکست | علت ریشه‌ای | هزینه |
| ------- | ---------- | ---- |
| راه‌حل اشتباه، مسئلهٔ درست | پیاده‌سازی | متوسط — بازآرایی |
| راه‌حل درست، مسئلهٔ اشتباه | سوءتفاهم | **بسیار بالا** — بازسازی |

> [!tip] زمان را از اول خرج کنید
> ارزان‌ترین لحظه برای شناسایی مسئله **قبل از** وجود کد است. Distilling کار آهسته و گفتگومحور است — workshop، domain storytelling، event storming — و پربازده‌ترین فعالیت در DDD است.

## تکنیک‌های عملی distilling

| تکنیک | چه چیزی می‌گیرید |
| --------- | ------------ |
| **Domain storytelling** (ddd-crew) | تصویری از اینکه چه کسی چه کاری می‌کند، به زبان خود کسب‌وکار |
| **Event storming** | eventهای domain، و مرزهایی که واژگان عوض می‌شود |
| **Core Domain chart** | subdomainها روی محورهای ارزش / پیچیدگی → [[08 - Subdomains]] |
| **Bounded Context canvas** (ddd-crew) | یک قرارداد یک‌صفحه‌ای برای هر context → [[17 - Bounded Context (Definition)]] |

> [!info] خروجی distilling
> Distilling یک دیاگرام کلاس **تولید نمی‌کند**. یک **فهرست کوتاه** تولید می‌کند: حوزه‌های Core، Supporting و Generic، و یک جمله به ازای هر حوزه که توضیح می‌دهد **چرا** این‌طور طبقه‌بندی شده.

---

**قبلی:** [[11 - Supporting Subdomain]] · **فهرست:** [[00 - Index]] · **بعدی:** [[13 - Communication with Domain Experts]]
