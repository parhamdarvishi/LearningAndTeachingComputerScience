---
title: Aggregate
lang: fa
dir: rtl
chapter: 9
section: Aggregateها
tags:
  - clean-architecture
  - aggregate
  - aggregate-root
  - consistency
created: 2026-11-14
---

> [!abstract] فصل ۹ — Aggregateها
> یک **Aggregate** خوشه‌ای از domain objectها (entityها + value objectها) است که به‌عنوان یک **مرز سازگاری واحد** در نظر گرفته می‌شود، با دقیقاً **یک Aggregate Root** — تنها درِ ورود به خوشه.

# ۹ — Aggregate

## تعریف

> [!quote] Aggregate
> یک **Aggregate** یک **خوشه از domain objectها** (entityها + value objectها) است که آن را یک **مرز سازگاری واحد** در نظر می‌گیرید.
> - دقیقاً **یک Aggregate Root (AR)** به ازای هر aggregate.
> - **کد بیرونی** فقط می‌تواند به **root** ارجاع نگه دارد (نه مستقیماً به entityهای درونی).
> - **Invariantها** (قوانین business که باید همیشه برقرار باشند) **داخل** aggregate اجرا می‌شوند.
>
> یک aggregate را این‌طور در نظر بگیرید: **«یک واحد تغییر + یک مرز تراکنش.»**

## Entity در برابر Aggregate

> [!info] تفاوت در یک پاراگراف
> یک **Entity** فقط یک object است که **هویت دارد** (مثل `Customer` یا `Product`).
> یک **Aggregate** یک **گروه از entityها و Value Objectها** است که با هم **یک واحد سازگار** تشکیل می‌دهند، و **یکی از آن entityها ریشهٔ آن می‌شود** (**Aggregate Root**).

| سؤال | **Entity** | **Aggregate** |
| -------- | ---------- | ------------- |
| چیست؟ | یک object با یک **Id** | یک **خوشه** از entityها + value objectها |
| هویت | `Id` خودش | **یک root** با `Id`؛ objectهای درونی هویت *محلی* دارند |
| دسترسی بیرونی | مستقیم | **فقط از طریق root** |
| واحد تراکنش | تعریف‌شده نیست | **دقیقاً یک** aggregate به ازای هر تراکنش |
| Invariantها | روی همان object | روی **کل خوشه** اجرا می‌شوند |

## شکل یک aggregate

```text
             ┌──────────── Aggregate ─────────────────┐
             │                                        │
   client ──►│  Order  ◄── Aggregate Root (OrderId)    │
             │   ├── OrderLine   (inner entity)        │
             │   ├── OrderLine   (inner entity)        │
             │   └── Money       (value object)        │
             │                                        │
             │  invariants checked by Order methods    │
             └────────────────────────────────────────┘
                       CustomerId (another aggregate → stored as an Id)
```

> [!example] در کد
> ```csharp
> // Domain/Entities/Order.cs — the root
> public sealed class Order                       // aggregate root
> {
>     private readonly List<OrderLine> _lines = new();
>
>     public Guid Id { get; private set; }
>     public CustomerId CustomerId { get; private set; }   // reference by Id only
>     public IReadOnlyCollection<OrderLine> Lines => _lines;
>     public Money Total { get; private set; } = Money.Zero("EUR");
>
>     public void AddLine(ProductId productId, Money price, int quantity)
>     {
>         if (quantity <= 0) throw new DomainException("Quantity must be positive.");
>         if (_lines.Any(l => l.ProductId == productId))
>             throw new DomainException("The product is already in the order.");
>
>         _lines.Add(new OrderLine(productId, price, quantity));
>         RecalculateTotal();
>     }
>
>     private void RecalculateTotal() => Total = _lines.Aggregate(Money.Zero(Total.Currency), (sum, l) => sum + l.LineTotal);
> }
> ```

> [!warning] نقض‌های کلاسیک
> - یک repository یک **entity درونی** (`OrderLine`) را برمی‌گرداند و caller آن را تغییر می‌دهد → invariantهای root دور زده می‌شوند.
> - یک تراکنش **دو** aggregate را در بر می‌گیرد (`Order` + `Customer`) → به‌جایش از یک domain event استفاده کنید ([[11 - Golden Rules]]).
> - aggregate root یک `List<OrderLine>` با public setter را expose می‌کند → مجموعه باید از بیرون فقط‌خواندنی باشد.

> [!info] بعدی
> چرا این شکل ارزش این انتظام را دارد: [[10 - Why Aggregates]].

---

**قبلی:** [[08 - Storing Value Objects in the Database]] · **فهرست:** [[00 - Index]] · **بعدی:** [[10 - Why Aggregates]]

#clean-architecture/aggregates
