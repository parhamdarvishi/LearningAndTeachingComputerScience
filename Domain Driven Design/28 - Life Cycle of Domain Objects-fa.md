---
title: چرخه‌ی حیات Domain Objectها
lang: fa
dir: rtl
chapter: 28
section: Implementing Business Logic
tags:
  - ddd
  - lifecycle
  - persistence
created: 2026-11-14
---

> [!abstract] فصل ۲۸ — Implementing Business Logic
> domain objectها ایستا نیستند: **ساخته، تغییر داده، اعتبارسنجی، ذخیره و نابود می‌شوند**. دانستن این چرخه همان چیزی است که به شما می‌گوید منطق کجا باید زندگی کند.

# ۲۸ — چرخه‌ی حیات Domain Objectها

## چهار وضعیت

| وضعیت | پرسش | قواعد کجا زندگی می‌کنند |
| ----- | -------- | -------------------- |
| **Created** | آیا این object می‌تواند در وضعیت نامعتبر وجود داشته باشد؟ | Constructor / factory |
| **Changed** | چه کسی مجاز است تغییرش دهد، و زیر کدام قواعد؟ | متدهای روی object |
| **Persisted** | چطور از process جان سالم به در می‌برد؟ | Repository / ORM ([[32 - Active Record]]) |
| **Retired** | بعدش با داده چه می‌شود؟ | domain eventها، policyها |

```text
   new ──► valid instance ──► modified (always valid) ──► stored ──► archived
             ▲                       │
             └────── invariants ─────┘   (never violated, not even briefly)
```

## چرا این برای DDD مهم است

> [!important] پیوند میان چرخهٔ حیات و غنای model
> - اگر object **چرخهٔ حیاتی دارد که باید مدیریتش کنید**، آن را به‌شکل یک **Entity** model کنید.
> - اگر فقط **مقادیر را توصیف می‌کند** و هویت خودش را ندارد، آن را به‌شکل یک **Value Object** model کنید — ببینید [[35 - Value Objects]].
>
> همان یک پرسش — *آیا باید در طول زمان ردیابی شود؟* — بیش از هر چیز دیگری model شما را تعیین می‌کند.

## ساخت: تنها لحظهٔ امن

> [!example] اعتبار از راه ساخت
> ```csharp
> public sealed class Email
> {
>     public string Value { get; }
>
>     public Email(string value)               // the only entry point
>     {
>         if (string.IsNullOrWhiteSpace(value) || !value.Contains('@'))
>             throw new DomainException("Invalid e-mail.");
>
>         Value = value.Trim().ToLowerInvariant();
>     }
> }
> ```

> [!warning] وضعیت نامعتبرِ در میانه
> ```csharp
> var email = new Email();          // ❌ no value yet
> email.Value = "not-an-email";     // ❌ invalid, and compiles
> ```
> وقتی ساخت بدون invariant را مجاز کنید، هر خط بعدی باید دوباره اعتبارسنجی کند، و یک نفر فراموش خواهد کرد. ببینید [[35 - Value Objects]].

## تغییر: model غنی

| جنبه | Anemic | غنی |
| ------ | ------ | ---- |
| Mutation | public setterها | متدهایی با نام کسب‌وکاری |
| اعتبارسنجی | در service layer | درون خود object |
| Invariant | «امیدوارم» برقرار | با ساخت برقرار |

## Persistence: دو پاسخ کلاسیک

| رویکرد | چطور persist می‌شود | چه وقت استفاده شود |
| -------- | --------------- | -------- |
| **Transaction Script** | procedure سطرها را می‌نویسد | CRUD ساده — [[30 - Transaction Script]] |
| **Active Record** | object می‌داند چطور خودش را ذخیره کند | domain ساده، پشتهٔ ORM-محور — [[32 - Active Record]] |
| **Domain Model + Repository** | object چیزی نمی‌داند؛ یک repository کار را می‌کند | domain پیچیده — [[33 - Domain Model]] |

> [!info] پل به فصل‌های بعدی
> تا وقتی پیچیدگی رشد نکرده، *چطور* business logic را پیاده کنیم یک انتخاب آزاد است. این آزادی دقیقاً همان چیزی است که سه فصل بعدی توصیفش می‌کنند — و بعد از دست می‌رود.

---

**قبلی:** [[27 - Bubble Context]] · **فهرست:** [[00 - Index]] · **بعدی:** [[29 - Implementing Business Logic]]
