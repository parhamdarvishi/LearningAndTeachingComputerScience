---
title: MediatR
lang: fa
dir: rtl
chapter: 54
section: Architecture
tags:
  - rest-api
  - aspnet-core
  - mediatr
  - mediator-pattern
created: 2026-12-19
---

> [!abstract] فصل ۵۴ — Architecture
> الگوی **Mediator** اعمال‌شده روی ASP.NET Core — نگه‌داشتن controllerها لاغر.

# ۵۴ — MediatR

## چرا controllerها لاغر می‌مانند

> وقتی اپلیکیشن می‌سازید — به‌ویژه اپلیکیشن‌های ASP.NET Core — یادتان باشد که کد داخل **controllerها باید همیشه تا حد ممکن کم باشد**. در تئوری، controllerها فقط **مکانیزم‌های routing** هستند: یک request دریافت می‌کنند، آن را دروناً به serviceهای دیگر می‌فرستند، و داده را برمی‌گردانند. واقعاً منطقی نیست که تمام validation و منطقتان را داخل controllerها بگذارید.

## الگوی Mediator

> الگوی **Mediator** به مدیریت وابستگی‌ها بین objectها کمک می‌کند با **جلوگیری از ارتباط مستقیم آن‌ها با یکدیگر**. به‌جای آن، ارتباط از طریق یک **mediator** انجام می‌شود. مثلاً یک service درخواستش را به mediator می‌فرستد، که آن هم آن را به **request handler** متناظر برای پردازش forward می‌کند. با یک mediator در میان، می‌توانیم **requestها را از handlerهایشان decouple کنیم**. فرستنده لازم نیست چیزی از handler بداند.

```text
Controller ──► IMediator.Send(command) ──► Mediator ──► CreateOrderHandler
                                                            │
                                                            ▼
                                                      IOrderRepository
```

> [!tip] همان پاراگراف، ترجمه‌شده
> وقتی اپلیکیشن می‌سازید — به‌ویژه اپلیکیشن‌های ASP.NET Core — یادتان باشد که کد داخل controllerها باید همیشه در کمترین حد نگه داشته شود. در تئوری، controllerها فقط مکانیزم‌های routing هستند که یک request دریافت می‌کنند، آن را دروناً به serviceهای دیگر می‌فرستند، و داده را برمی‌گردانند. واقعاً منطقی نیست که تمام validationها و منطقتان را داخل controllerها بگذارید.

## پیاده‌سازی

```csharp
public record CreateOrderCommand(int ProductId, int Quantity) : IRequest<int>;

public class CreateOrderHandler : IRequestHandler<CreateOrderCommand, int>
{
    private readonly IOrderRepository _repository;
    public CreateOrderHandler(IOrderRepository repository) => _repository = repository;

    public async Task<int> Handle(CreateOrderCommand request, CancellationToken ct)
    {
        var order = Order.Create(request.ProductId, request.Quantity);
        await _repository.AddAsync(order, ct);
        return order.Id;
    }
}
```

```csharp
[ApiController]
[Route("api/[controller]")]
public class OrdersController : ControllerBase
{
    private readonly IMediator _mediator;
    public OrdersController(IMediator mediator) => _mediator = mediator;

    [HttpPost]
    public async Task<IActionResult> Create(CreateOrderCommand command, CancellationToken ct)
        => Ok(await _mediator.Send(command, ct));
}
```

```csharp
builder.Services.AddMediatR(cfg => cfg.RegisterServicesFromAssemblyContaining<Program>());
```

## مزیت‌ها

| مزیت | توضیح |
| ------- | ----------- |
| **Controllerهای لاغر** | یک خط به‌ازای هر action |
| **Decoupling** | فرستنده به handler ارجاع ندارد |
| **Pipeline behaviourها** | دغدغه‌های cross-cutting به‌صورت behaviourهای قابل‌استفادهٔ مجدد |
| **Testability** | هر handler یک کلاس ساده با یک مسئولیت است |

> [!warning] نگذارید MediatR به یک service layer دوم تبدیل شود
> اگر هر handler یک pass-through یک‌خطی به یک service است، indirection هزینه اضافه می‌کند بدون سود. آن‌جا استفاده کنید که ارزشش را دارد — با pipeline behaviourها و مرزهای روشن command/query.

---

**قبلی:** [[53 - CQRS Pattern]] · **بعدی:** [[55 - Attributes in C Sharp]] · **مرتبط:** [[35 - Middleware]]

#rest-api/mediatr
