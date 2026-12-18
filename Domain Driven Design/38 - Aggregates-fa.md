---
title: Aggregateها
lang: fa
dir: rtl
chapter: 38
section: Aggregateها
tags:
  - ddd
  - aggregate
  - aggregate-root
  - consistency
created: 2026-11-14
---

> [!abstract] فصل ۳۸ — Aggregateها
> یک **Aggregate** خوشه‌ای از Entityها و Value Objectهاست که به‌شکل **یک مرز consistency واحد** رفتار می‌شود و فقط از طریق **Aggregate Root** خودش قابل‌دسترس است.

# ۳۸ — Aggregateها

## تعریف

> [!quote] Aggregate
> یک **Aggregate** یک **خوشه از domain objectها** (entityها + value objectها) است که آن را به‌شکل **یک مرز consistency واحد** در نظر می‌گیرید.
>
> - دقیقاً **یک Aggregate Root (AR)** به ازای هر aggregate.
> - **کد بیرونی** فقط می‌تواند به **root** ارجاع داشته باشد (نه مستقیم به entityهای درونی).
> - **Invariantها** (قواعد کسب‌وکاری که باید همیشه برقرار باشند) **درون** aggregate اعمال می‌شوند.
>
> به یک aggregate این‌طور فکر کنید: **«یک واحد تغییر + یک مرز تراکنش.»**

## Aggregate root

> [!info] root
> یک **Aggregate** را می‌توان نوعی **Entity** در نظر گرفت، و **باید یک Entity باشد**. **Aggregate Root** **تنها چیزی است که از بیرون قابل‌دسترس است**.

```text
                 outside world
                       │
                       │  only the root
                       ▼
      ┌──────────────────────────────────────┐
      │  Order  (Aggregate Root, Entity)     │
      │   ├── OrderLine      (Entity)        │
      │   ├── OrderLine      (Entity)        │
      │   └── ShippingAddress (Value Object) │
      └──────────────────────────────────────┘
             the consistency boundary
```

## Aggregate == مرز تراکنش

> [!important] معنای واقعی
> **Aggregate == Transaction Boundary.**
>
> در واقع، وضعیت درست زمانی است که **یک تراکنش دقیقاً یک aggregate را پوشش دهد**.
>
> منبع مستقیم می‌گوید: وضعیت درست زمانی است که یک تراکنش، یک aggregate باشد.

| قاعده | پیامد |
| ---- | ----------- |
| یک تراکنش = یک aggregate | بدون تراکنش توزیع‌شده درون model |
| consistency بین aggregateها | با **domain eventها** / eventual consistency حاصل می‌شود ([[42 - Domain Events]]) |
| دو aggregate در یک تراکنش | یک بوی بد — مرز احتمالاً غلط است |

> [!warning] رایج‌ترین خطای مدل‌سازی
> یک تراکنش که `Order`، `Customer` و `Inventory` را می‌نویسد «چون راحت‌تر است». یعنی یا مرزها غلط کشیده شده‌اند یا تراکنش حالا زمان‌بندی انتشار سه تیم را به هم گره زده.

## Aggregate در برابر Entity

> [!question] تفاوت Aggregate و Entity چیست؟
> - **Entity** — فقط یک entity که هویت دارد (مثلاً `Customer`، `Product`).
>
>   *objectی که عمدتاً با هویت آن تعریف می‌شود، entity نام دارد.* — [[34 - Entities]]
>
> - **Aggregate** — یک **گروه از entityها و value objectها** که با هم **یک واحد consistent** می‌سازند، و یکی از آن entityها به‌عنوان **root** رهبری می‌کند. این می‌طلبد که کل گروه مجموعه‌ای از **قواعد** (invariantها) را رعایت کنند.

| | Entity | Aggregate |
| --- | ------ | --------- |
| دامنه | یک object | یک خوشه از objectها |
| هویت | خودش | هویت **root** آن |
| دسترسی | مستقیم | **فقط از طریق root** |
| مرز | — | consistency + تراکنش |

> [!example] جفت کلاسیک
> ```csharp
> public sealed class Order                       // ← Aggregate Root
> {
>     private readonly List<OrderLine> _lines = new();
>
>     public IReadOnlyList<OrderLine> Lines => _lines;   // no direct mutation outside
>
>     public void AddLine(Product product, int quantity)
>     {
>         if (quantity <= 0) throw new DomainException("Quantity must be positive.");
>         if (_lines.Sum(l => l.Quantity) + quantity > 100)
>             throw new DomainException("An order cannot exceed 100 units.");   // invariant
>
>         _lines.Add(new OrderLine(product.Id, quantity));
>     }
> }
>
> // ✅ order.AddLine(...)   ❌ order.Lines.Add(...)
> ```

## نظریه در برابر عمل

| نظریه | عمل |
| ------ | -------- |
| هویت | یک `Id` پایدار، یک‌بار ثبت‌شده |
| برابری | با `Id`، نه با صفت‌ها |
| تغییر state | متدهایی که **قصد کسب‌وکاری** را بیان می‌کنند |
| مثال Product | `RetailPrice`، `SellingPrice` با زمان عوض می‌شوند — product همان product می‌ماند |

> [!tip] پرسش هویت برای یک Product
> **قیمت خرده‌فروشی** و **قیمت فروش** یک product عوض می‌شوند، **متدهایش** عوض می‌شوند — و همچنان *همان product* است. به همین دلیل `Product` یک `Entity`/Aggregate Root است نه یک value: هویت در برابر تغییر صفت‌ها باقی می‌ماند ([[34 - Entities]]).

---

**قبلی:** [[37 - Value Objects in Clean Architecture]] · **فهرست:** [[00 - Index]] · **بعدی:** [[39 - Why Aggregates]]
