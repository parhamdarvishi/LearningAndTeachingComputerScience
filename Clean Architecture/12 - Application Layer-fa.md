---
title: لایهٔ Application
lang: fa
dir: rtl
chapter: 12
section: لایهٔ Application
tags:
  - clean-architecture
  - application-layer
  - use-cases
  - cqrs
  - mediator
created: 2026-11-14
---

> [!abstract] فصل ۱۲ — لایهٔ Application
> لایه‌ای **دقیقاً بالای Domain**: **هماهنگ‌کننده (orchestrator)**. مهم‌ترین **use caseهای** application را نگه می‌دارد، نازک می‌ماند، و هرگز قوانین business ندارد.

# ۱۲ — لایهٔ Application

## تعریف

> [!quote] Application Layer
> لایهٔ Application دقیقاً **بالای** لایهٔ Domain قرار دارد. به‌عنوان یک **orchestrator** برای لایهٔ Domain عمل می‌کند و مهم‌ترین **use caseهای** application شما را در خود دارد.

```text
        ┌───────────────────────────────────────────────┐
        │  Presentation                                 │
        ├───────────────────────────────────────────────┤
        │  Application   ◄── use cases, orchestration    │  ← this chapter
        │      depends ▼                                 │
        ├───────────────────────────────────────────────┤
        │  Domain        (the rules this layer drives)   │
        └───────────────────────────────────────────────┘
```

## ساختار پروژه

> [!example] چیدمان پوشه‌های منبع
> ```text
> Application/
> ├── 📁 Abstractions   ← interfaces the outer layers implement
> │     ├── 📁 Data          (DbContext / unit of work / clock)
> │     ├── 📁 Email
> │     └── 📁 Messaging
> ├── 📁 Behaviors      ← pipeline behaviours (validation, logging, transactions)
> ├── 📁 Contracts      ← request / response contracts  (see ch. 13)
> └── 📁 Entity         ← one folder per use-case group
>       ├── 📁 Entity1
>       │     ├── 📁 Commands
>       │     ├── 📁 Events
>       │     └── 📁 Queries
>       └── 📁 Entity2
>             ├── 📁 Commands
>             ├── 📁 Events
>             └── 📁 Queries
> ```

| پوشه | هدف | مثال |
| ------ | ------- | ------- |
| `Abstractions/Data` | portها به persistence | `IApplicationDbContext`، `IUnitOfWork` |
| `Abstractions/Email` | port به ایمیل | `IEmailSender` |
| `Abstractions/Messaging` | port به broker | `IEventBus`، `IOutbox` |
| `Behaviors` | مراحل cross-cutting در pipeline | `ValidationBehavior<TRequest,TResponse>` |
| `Contracts` | شکل‌های **عمومی** request/response | `CreateOrderRequest` → [[13 - Application Contracts]] |
| `<Entity>/Commands` | use caseهای تغییردهندهٔ state | `CreateOrderCommand` |
| `<Entity>/Queries` | use caseهای فقط‌خواندنی | `GetOrderByIdQuery` |
| `<Entity>/Events` | واکنش‌ها به domain / integration eventها | `OrderPaidEventHandler` |

## یک use case

> [!example] هماهنگی نازک — بدون قوانین business
> ```csharp
> // Application/Orders/Commands/CreateOrder/CreateOrderCommandHandler.cs
> public sealed class CreateOrderCommandHandler : IRequestHandler<CreateOrderCommand, Guid>
> {
>     private readonly IApplicationDbContext _db;
>     private readonly IOrderRepository _orders;
>
>     public CreateOrderCommandHandler(IApplicationDbContext db, IOrderRepository orders)
>     {
>         _db = db;
>         _orders = orders;
>     }
>
>     public async Task<Guid> Handle(CreateOrderCommand request, CancellationToken ct)
>     {
>         // 1. build the aggregate — the RULES are inside Order
>         var order = Order.Place(new CustomerId(request.CustomerId), new Money(request.Total, request.Currency));
>
>         foreach (var line in request.Lines)
>             order.AddLine(new ProductId(line.ProductId), new Money(line.Price, request.Currency), line.Quantity);
>
>         // 2. persist
>         await _orders.AddAsync(order, ct);
>         await _db.SaveChangesAsync(ct);
>
>         // 3. answer
>         return order.Id;
>     }
> }
> ```

> [!important] نازک نگهش دارید
> لایهٔ Application **قوانین یا دانش business ندارد** — فقط **کارها را هماهنگ می‌کند** و **کار را به domain objectها واگذار می‌کند**. **stateای که وضعیت business را بازتاب دهد ندارد**؛ فقط می‌تواند **stateای دربارهٔ پیشرفت یک task** نگه دارد.

> [!warning] نشتی که باید مواظبش بود
> یک `if` که یک قانون business را کد می‌کند (`if (order.Total > 10_000) giveDiscount()`) درون یک handler، متعلق به **Domain** است. اگر قاعده در یک application دیگر از همین business هم درست می‌بود، آن یک قاعدهٔ **Domain** است.

> [!info] بعدی
> چرا اصلاً یک پروژهٔ `Contracts` جداگانه وجود دارد: [[13 - Application Contracts]].

---

**قبلی:** [[11 - Golden Rules]] · **فهرست:** [[00 - Index]] · **بعدی:** [[13 - Application Contracts]]

#clean-architecture/application-layer
