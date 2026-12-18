---
title: لایهٔ Presentation
lang: fa
dir: rtl
chapter: 15
section: لایه‌های بیرونی
tags:
  - clean-architecture
  - presentation-layer
  - web-api
  - controllers
  - composition-root
created: 2026-11-14
---

> [!abstract] فصل ۱۵ — لایه‌های بیرونی
> **نقطهٔ ورود به سیستم** — معمولاً به‌شکل یک پروژهٔ **Web API** پیاده می‌شود. HTTP را به callهای use case و نتیجهٔ use case را دوباره به HTTP تبدیل می‌کند.

# ۱۵ — لایهٔ Presentation

## تعریف

> [!quote] Presentation Layer
> لایهٔ Presentation **نقطهٔ ورود** به سیستم ماست. معمولاً آن را به‌عنوان یک پروژهٔ **Web API** پیاده می‌کنید.

## مسئولیت‌ها

| مسئولیت | جزئیات |
| -------------- | ------ |
| **Transport** | bind کردن request (route، query، body، headerها) و برگرداندن response (status code، body، `ProblemDetails`) |
| **Translation** | map کردن یک request DTO به command/query؛ map کردن نتیجه به‌صورت معکوس به response DTO |
| **Cross-cutting** | authentication، authorization، CORS، rate limiting، middleware خطاگیری |
| **Composition root** | ثبت سرویس‌های Application و Infrastructure در `Program.cs` |
| **چیز دیگر** | نه قوانین business، نه queryهای EF Core، نه `DbContext` |

> [!example] یک controller نازک
> ```csharp
> [ApiController]
> [Route("api/orders")]
> public sealed class OrdersController : ControllerBase
> {
>     private readonly ISender _sender;
>     public OrdersController(ISender sender) => _sender = sender;
>
>     [HttpPost]
>     public async Task<ActionResult<Guid>> Create(CreateOrderRequest request, CancellationToken ct)
>     {
>         var id = await _sender.Send(new CreateOrderCommand(request.CustomerId, request.Total, request.Currency, request.Lines), ct);
>         return CreatedAtAction(nameof(GetById), new { id }, id);
>     }
>
>     [HttpGet("{id:guid}")]
>     public async Task<ActionResult<OrderDto>> GetById(Guid id, CancellationToken ct)
>     {
>         var order = await _sender.Send(new GetOrderByIdQuery(id), ct);
>         return order is null ? NotFound() : Ok(order);
>     }
> }
> ```

## کجا می‌نشیند

```text
   HTTP client
        │
        ▼
   ┌───────────────────────────────────────────────┐
   │  Presentation (WebApi)                        │  ← this chapter
   │   controllers · middleware · Program.cs        │
   ├───────────────────────────────────────────────┤
   │  Application (use cases)                      │
   ├───────────────────────────────────────────────┤
   │  Domain (rules)                               │
   ├───────────────────────────────────────────────┤
   │  Infrastructure (adapters)                    │
   └───────────────────────────────────────────────┘
```

> [!warning] سه نشتیِ لایهٔ Presentation
> ۱. یک **query LINQ روی `DbContext`** که در controller نوشته شده → persistence در حلقهٔ بیرونی، دور زدن هم Application و هم Domain.
> ۲. **entity دامنه به‌عنوان response برگردانده شود** → قرارداد روی wire اکنون به مدل (و به lazy-loading) گره خورده است.
> ۳. یک `if` که یک **قانون business** را در controller کد می‌کند → قاعده اکنون فقط برای callerهای HTTP وجود دارد.

> [!tip] همیشه `CancellationToken` را پاس بدهید
> `CancellationToken` controller باید از طریق Application و Infrastructure پایین برود، وگرنه یک request لغوشده یک اتصال پایگاه داده را می‌سوزاند.

> [!info] مطالب مرتبط REST API
> *[[24 - Turning a Class into a Controller]]*، *[[27 - Dependency Injection]]*، *[[53 - CQRS Pattern]]* و *[[54 - MediatR]]*.

---

**قبلی:** [[14 - Infrastructure Layer]] · **فهرست:** [[00 - Index]] · **بعدی:** [[16 - Stable Dependency and Stable Abstraction]]

#clean-architecture/presentation
