---
title: رابطه‌های Object
lang: fa
dir: rtl
chapter: 6
section: تحلیل شی‌گرا
tags:
  - csharp
  - oop
  - uml
  - relationships
created: 2026-11-14
---

> [!abstract] فصل ۰۶ — تحلیل شی‌گرا
> خواندن خط‌های یک کلاس diagram: **multiplicity** (چند تا) و **نوع** رابطه (is-a / has-a / uses-a).

# ۰۶ — رابطه‌های Object

## Multiplicity — «چند تا؟»

UML multiplicity را در **انتهای** یک خط می‌نویسد:

| نماد | معنا |
| -------- | ------- |
| `1` | **یکی و فقط یکی** |
| `0..1` | **صفر یا یکی** |
| `*` (یا `1..*`) | **بسیار** / یکی یا بسیار |
| `0..*` | **صفر یا بسیار** |

```text
Customer 1 ────────── 0..*  Order      one customer has zero or many orders
Order    1 ────────── 1..*  OrderItem  one order has one or many items
OrderItem * ──────── 1     Product     many items point to one product
```

> [!tip] بلند بخوان
> diagram را به‌شکل جمله بخوان: *«یک Customer **دارد** صفر یا چند Order؛ یک Order **دارد** یک یا چند OrderItem؛ یک OrderItem **اشاره می‌کند به** یک Product.»* اگر جمله درست به نظر می‌رسد، multiplicity درست است.

## نوع رابطه

| رابطه | UML | خوانده می‌شود به‌عنوان | طول عمر |
| ------------ | --- | -------- | -------- |
| **Inheritance** | `Customer ─▷ User` | *is a* | — |
| **Composition** | `Order ◆── OrderItem` | *is part of* (مالکیت قوی) | فرزند با والد می‌میرد |
| **Aggregation** | `OrderItem ◇── Product` | *has a* (مالکیت ضعیف) | فرزند می‌تواند از والد عمر بیشتری کند |
| **Association / collaboration** | `A ── B` | *uses a* | مستقل |

هر یک از این‌ها در فصل خودش آمده:

- [[10 - Composition and Aggregation]]
- [[11 - Inheritance and Polymorphism#Polymorphism|Polymorphism]]
- [[06 - Object Relationships#Collaboration or Association (uses a)|Association]]

## نگاشت حل‌شده — یک فروشگاه

> [!example] از مطالب منبع
> ۱. **یک `Customer` (is a) نوعی از `User` است** → `User` والد `Customer` است → **Inheritance**.
> ۲. **یک `Order` (has an) `OrderItem` است** → order itemها *بخشی* از یک order هستند → **Composition**: رابطهٔ مالکیت قوی که در آن یک entity بخشی از دیگری است (order را حذف کن، itemها هم می‌روند).
> ۳. **یک `OrderItem` (has a) `Product` است** → **Aggregation**: item به محصولی *اشاره می‌کند* که خودش موجود است و از هر سفارش یکتایی عمر بیشتری می‌کند.

```csharp
// 1. Inheritance
public class User { /* ... */ }
public class Customer : User { /* ... */ }

// 2. Composition — Order owns its OrderItems
public class Order
{
    private readonly List<OrderItem> _items = new();
    public IReadOnlyList<OrderItem> Items => _items;

    public void AddItem(OrderItem item) => _items.Add(item);
}

// 3. Aggregation — OrderItem only references a Product
public class OrderItem
{
    public Product Product { get; init; }   // weak ownership: product lives on
    public int Quantity { get; set; }
}
```

## Collaboration یا Association (uses a)

> [!quote] تعریف
> رابطهٔ **association** را رابطهٔ **«uses a»** می‌نامند: یک کلاس از کلاس دیگری برای انجام یک کار مشخص استفاده می‌کند. رابطه‌ای است بین دو object — به بیان دیگر، association بین چند object را تعریف می‌کند. می‌توان آن را **collaboration** یا **delegation** هم دید.

```csharp
public class ReportService
{
    private readonly IEmailSender _emailSender;      // uses a

    public ReportService(IEmailSender emailSender) => _emailSender = emailSender;

    public void Send(Report report) => _emailSender.Send(report.ToHtml());
}
```

> [!warning] Composition در برابر Aggregation — آزمون
> بپرس: *«اگر والد را حذف کنم، فرزند باید ناپدید شود؟»*
> **بله** → composition. **نه** → aggregation.

---

**قبلی:** [[05 - Class and Object]] · **بعدی:** [[07 - OOP Four Pillars]]

#csharp/oop/relationships
