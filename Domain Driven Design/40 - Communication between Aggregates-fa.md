---
title: ارتباط بین Aggregateها
lang: fa
dir: rtl
chapter: 40
section: Aggregateها
tags:
  - ddd
  - aggregate
  - domain-events
  - integration-events
created: 2026-11-14
---

> [!abstract] فصل ۴۰ — Aggregateها
> سه سناریوی ارتباط — **درون** یک aggregate، **بین aggregateهای همان context**، و **در سراسر contextها** — و نوع eventی که به هر کدام تعلق دارد.

# ۴۰ — ارتباط بین Aggregateها

## سه سناریو

> [!important] سه حالت متفاوت وجود دارد
> برای ارتباط بین aggregateها **سه** حالت متفاوت وجود دارد:
>
> 1. **درونی aggregate** — درون یک مرز consistency.
> 2. **aggregate → aggregate درون همان Bounded Context فعلی**.
> 3. **aggregate یک Bounded Context → aggregate یک Bounded Context دیگر**.

```text
  ┌─────────────────── Bounded Context A ───────────────────┐
  │                                                          │
  │  ┌── Aggregate 1 ──┐  ──(2)──►  ┌── Aggregate 2 ──┐      │
  │  │  root           │           │  root           │      │
  │  │  ├ entity       │           │                 │      │
  │  │  └ value object │           │                 │      │
  │  └─────────────────┘           └─────────────────┘      │
  │        (1) method calls inside the boundary              │
  └───────────────────────────┬──────────────────────────────┘
                              │ (3) integration event
                              ▼
  ┌─────────────────── Bounded Context B ───────────────────┐
  │  ┌── Aggregate 3 ──┐                                    │
  │  └─────────────────┘                                    │
  └─────────────────────────────────────────────────────────┘
```

## ۱. درونی aggregate

> [!important] این‌جا event نداریم
> **در این سناریو از Domain Event استفاده نمی‌کنیم.**
>
> یک متد روی root فرزندان خودش را مستقیم تغییر می‌دهد — همه یک گراف شیء است، یک تراکنش.

```csharp
public void AddLine(ProductId productId, int quantity)   // inside the root
{
    _lines.Add(new OrderLine(productId, quantity));       // no event needed
    Total = _lines.Sum(l => l.Price * l.Quantity);        // recomputed
}
```

## ۲. aggregate → aggregate درون همان context

> [!info] dispatch در Application layer انجام می‌شود
> مثلاً یک layer **Application** با یک `Aggregate Root` کار می‌کند و دنیای بیرون چیزی از آن متوجه نمی‌شود.
>
> در این حالت **dispatch در Application layer رخ می‌دهد**. ممکن است dispatch **درونی** باشد (aggregate دیگر در همان context زندگی می‌کند) یا **بیرونی**.
>
> در حالت درونی مثل **`INotification` در MediatR** کار می‌کند.

| جنبه | dispatch درونی |
| ------ | ----------------- |
| چه کسی dispatch می‌کند | Application layer — **بعد از** تغییر aggregate |
| مکانیزم | event درون‌processی (مثلاً `INotification` در MediatR) |
| consistency | همان request؛ معمولاً یک تراکنش **به ازای هر aggregate** |
| نوع event | **Domain Event** ([[42 - Domain Events]]) |

```csharp
public async Task Handle(ConfirmOrderCommand cmd)
{
    var order = await _orders.GetAsync(cmd.OrderId);
    order.Confirm();                                   // raises OrderConfirmed

    await _orders.SaveAsync(order);
    await _mediator.Publish(new OrderConfirmed(order.Id));   // dispatch in the Application layer
}
```

> [!warning] از درون entity dispatch نکنید
> aggregateی که خودش `_mediator.Publish(...)` را صدا می‌زند بدون container قابل تست نیست، و ممکن است **قبل از** ذخیره شدن state منتشر کند. eventها را روی root جمع کنید، و **بعد از** persistence dispatch کنید.

## ۳. در سراسر Bounded Contextها

> [!important] قاعده
> **aggregate یک Bounded Context → aggregate یک Bounded Context دیگر** — این به یک **Integration Event** نیاز دارد، یعنی ارتباط **event-driven**.

| | Domain Event | Integration Event |
| --- | ------------ | ----------------- |
| دامنه | درون‌processی محض؛ **درونی** context | از مرز Bounded Context **عبور می‌کند** |
| هدف | اطلاع‌دادن به model از تغییر state | integrate با model دیگر |
| انتقال | MediatR / bus درون‌processی | message broker، HTTP، صف |
| شکل | غنی، ممکن است typeهای domain را نگه دارد | **زبان منتشرشده**، DTOهای تخت |
| consistency | آنی (همان request) | **Eventual** |

> [!example] مثالی که منبع می‌دهد
> وقتی **یک event رخ می‌دهد**، یک **Domain Event** برمی‌افرازیم — مثلاً `OrderConfirmed`.

## بنیاد مشترک

> [!important] همهٔ این‌ها روی یک ایده ساخته شده‌اند
> **بنیاد همهٔ این‌ها یک Domain Event است.**

```text
  aggregate.Confirm()
        │
        ├──► Domain Event  ──► in-process handler (same context)
        │                      └─► may publish an
        └──► Integration Event ──► other Bounded Context (event-driven)
```

> [!tip] یک event، دو شکل
> **یک** event در domain منتشر کنید، و بگذارید **outbox / publisher** ([[31 - Transaction Script Problems]]) آن را به یک **integration event** با schema منتشرشده و پایدار ترجمه کند ([[26 - Open-Host Service]]).

---

**قبلی:** [[39 - Why Aggregates]] · **فهرست:** [[00 - Index]] · **بعدی:** [[41 - Golden Rules]]
