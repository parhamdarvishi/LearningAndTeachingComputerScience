---
title: قوانین طلایی
lang: fa
dir: rtl
chapter: 11
section: Aggregateها
tags:
  - clean-architecture
  - aggregate
  - rules
  - best-practices
created: 2026-11-14
---

> [!abstract] فصل ۱۱ — Aggregateها
> **هفت‌گانهٔ طلایی** — قوانینی که aggregateها را درست، کوچک و ارزان برای تغییر نگه می‌دارند.

# ۱۱ — قوانین طلایی

## قوانین کلیدی (هفت‌گانهٔ طلایی)

> [!important] هفت‌گانهٔ طلایی
> - **یک root**؛ همهٔ دسترسی بیرونی از آن می‌گذرد.
> - **تراکنش = یک aggregate** (از تراکنش‌های چند-aggregate بپرهیزید).
> - **حفاظت از invariantها** داخل مرز.
> - **کوچک زیباست**: aggregateها را تا حد ممکن کوچک نگه دارید تا قفل و رقابت کم شود.
> - **ارجاع‌ها**: فقط **ID** به aggregateهای دیگر ذخیره کنید (بدون گراف object).
> - **Repositoryها** به ازای هر aggregate root (نه به ازای هر entity).
> - عملیات بین‌aggregate از **domain eventها** / **sagaها / process managerها** استفاده می‌کند (سازگاری نهایی).

## قاعده به قاعده

| # | قاعده | در Clean Architecture | نشانهٔ معمول وقتی نقض شود |
| :-: | ---- | --------------------- | --------------------------- |
| ۱ | **یک root** | فقط root عمومی است؛ entityهای درونی `internal`/private اند | یک controller مستقیماً `OrderLine` را تغییر می‌دهد |
| ۲ | **تراکنش = یک aggregate** | یک `SaveChangesAsync` به ازای هر aggregate | `Order` + `Customer` در یک تراکنش ذخیره می‌شوند |
| ۳ | **حفاظت از invariantها** | قوانین در متدهای root اجرا می‌شوند، نه در یک سرویس | یک سفارش نامعتبر در پایگاه داده وجود دارد |
| ۴ | **کوچک زیباست** | خوشه‌های بزرگ را بشکنید؛ واحد نوشتن را کوچک نگه دارید | قفل‌های طولانی، deadlock، timeout |
| ۵ | **ارجاع بر اساس Id** | `CustomerId`، `ProductId` — value objectهایی روی `Guid` | navigation property بین aggregateها |
| ۶ | **Repository برای هر root** | `IOrderRepository`، `ICustomerRepository` | `IOrderLineRepository` |
| ۷ | **Eventها برای کار بین‌aggregate** | domain eventهایی که Infrastructure مدیریت می‌کند | یک سرویس «خدا» که پنج aggregate را به‌روزرسانی می‌کند |

> [!example] ارجاع بر اساس Id، نه بر اساس object
> ```csharp
> // ✅ Order knows the customer only by Id
> public sealed class Order
> {
>     public CustomerId CustomerId { get; private set; }
> }
>
> // ❌ This drags a second aggregate into the Order aggregate's boundary
> public sealed class Order
> {
>     public Customer Customer { get; private set; } = default!;
> }
> ```

> [!warning] تراکنش‌های چند-aggregate
> وقتی دو aggregate باید *در نهایت* با هم تغییر کنند، روی root اول یک **domain event** raise کنید و آن را در یک handler (یا یک saga / process manager) مدیریت کنید. سازگاری **نهایی (eventual)** می‌شود، که بهای یک تراکنش **کوچک** است — در عوض throughput به دست می‌آورید و از قفل‌های توزیع‌شده جلوگیری می‌کنید.

> [!tip] چک‌لیست طراحی
> ۱. آیا می‌توانم **یک** root و یک `Id` را نام ببرم؟
> ۲. آیا هر قاعدهٔ این خوشه **داخل** آن root زندگی می‌کند؟
> ۳. آیا aggregate **هیچ aggregate دیگری را با ارجاع object** نگه می‌دارد؟ → آن را با یک `Id` جایگزین کنید.
> ۴. آیا تراکنش **یک** aggregate است؟
> ۵. آیا **یک** repository برای آن هست — و repositoryی برای entityهای درونی نیست؟

> [!info] مطالب مرتبط DDD
> *[[41 - Golden Rules]]* و *[[42 - Domain Events]]*.

---

**قبلی:** [[10 - Why Aggregates]] · **فهرست:** [[00 - Index]] · **بعدی:** [[12 - Application Layer]]

#clean-architecture/aggregates
