---
title: Application Contracts
lang: fa
dir: rtl
chapter: 13
section: لایهٔ Application
tags:
  - clean-architecture
  - contracts
  - stable-dependency-principle
  - stable-abstraction-principle
created: 2026-11-14
---

> [!abstract] فصل ۱۳ — لایهٔ Application
> چرا یک لایهٔ **`Application.Contracts`** کنار `Application` ظاهر می‌شود: فقط وقتی ارزش دارد که بدانید *چرا* — و **دو دلیل** دارد: **Stable Dependency Principle (SDP)** و **Stable Abstraction Principle (SAP)**.

# ۱۳ — Application Contracts

## سؤال

> [!quote] چه وقت `Application.Contracts` ظاهر می‌شود؟
> یک لایهٔ `Application.Contracts` را کنار لایه‌هایی مثل `Application` می‌بینیم. این فقط **وقتی ارزش دارد که بدانیم چرا ساخته شده** — به **دو دلیل**:
> - **Stable Dependency Principle (SDP)**
> - **Stable Abstraction Principle (SAP)**

## دو اصل

| اصل | گزاره | پیامد در این چیدمان |
| --------- | --------- | -------------------------- |
| **Stable Dependency Principle (SDP)** | *در جهت پایداری وابسته شو* — یک module باید فقط به moduleهای **پایدارتر** از خودش وابسته باشد | پروژهٔ `Contracts` **کوچک و به‌ندرت تغییرپذیر** است، پس همه‌چیز می‌تواند با خیال راحت به آن وابسته باشد |
| **Stable Abstraction Principle (SAP)** | *یک package پایدار باید abstract باشد* — پایداری و انتزاع با هم رشد می‌کنند | `Contracts` **پایدار** است، پس باید از **abstractionها** ساخته شود (interfaceها، DTOها، بدون منطق) |

## چرا وابستگی به `Application` را کم می‌کند

> [!important] هدف
> یک لایهٔ `Application.Contracts` به ما اجازه می‌دهد وابستگی لایهٔ `Application` را **بدانیم** و **کمش کنیم** — این همان تکنیکی است که استفاده می‌کنیم.

```text
   without Contracts                     with Contracts
   ─────────────────                     ──────────────────────
   WebApi ──► Application                WebApi ──► Application.Contracts
             (full API surface)                       ▲
                                           Application ─┘  (implements it)
```

> [!info] چه چیزی در `Contracts` قرار می‌گیرد
> - **DTOهای request / response** که لایهٔ Presentation مصرف می‌کند.
> - **interfaceهایی** که Application پیاده‌سازی می‌کند یا لازم دارد (`IOrderService`).
> - **قراردادهای integration-event** که با سیستم‌های دیگر به اشتراک گذاشته می‌شود.
> این پروژه **هیچ رفتاری ندارد**، نه EF Core، نه منطق business — فقط شکل‌ها.

## چه وقت آن را **اضافه نکنید**

> [!warning] هزینه
> یک پروژهٔ جداگانه یک ارجاع بیشتر برای همه‌چیز و یک جای اضافه برای نگاه‌کردن اضافه می‌کند. آن را اضافه کنید وقتی:
> - چند مصرف‌کننده (Web API، یک worker پس‌زمینه، یک host دوم) شکل‌های request/response یکسانی را به اشتراک می‌گذارند، **یا**
> - می‌خواهید لایهٔ Presentation **بدون** دیدن جزئیات درونی Application کامپایل شود.

> [!tip] آزمون یک پروژهٔ `Contracts` سالم
> **کم‌تر** از `Application` تغییر می‌کند. اگر `Contracts` در هر قابلیت تغییر کند، DTOها مدل درونی را نشت می‌دهند — آن‌ها را صریحاً در مرز map کنید.

> [!info] مرتبط
> متریک‌های پایداری package برای این تصمیم: [[16 - Stable Dependency and Stable Abstraction]] · سمت انسجام: [[17 - Principle of Package Cohesion]].

---

**قبلی:** [[12 - Application Layer]] · **فهرست:** [[00 - Index]] · **بعدی:** [[14 - Infrastructure Layer]]

#clean-architecture/contracts
