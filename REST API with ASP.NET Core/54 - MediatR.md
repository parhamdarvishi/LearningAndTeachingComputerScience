---
title: MediatR
chapter: 54
section: Architecture
tags:
  - rest-api
  - aspnet-core
  - mediatr
  - mediator-pattern
created: 2026-11-14
---

> [!abstract] Chapter 54 — Architecture
> The **Mediator pattern** applied to ASP.NET Core — keeping controllers thin.

# 54 — MediatR

## Why controllers stay thin

> When building applications — especially ASP.NET Core applications — it is very important to remember that the code inside **controllers should always be minimized as much as possible**. Theoretically, controllers are just **routing mechanisms**: they receive a request, forward it internally to other services, and return the data. It really does not make sense to put all your validation and logic inside controllers.

## The Mediator pattern

> The **Mediator** pattern helps manage dependencies between objects by **preventing them from communicating with each other directly**. Instead, communication goes through a **mediator**. For example, a service sends its request to the mediator, which in turn forwards it to the corresponding **request handler** for processing. With a mediator in between, we can **decouple requests from their handlers**. The sender does not need to know anything about the handler.

```text
Controller ──► IMediator.Send(command) ──► Mediator ──► CreateOrderHandler
                                                            │
                                                            ▼
                                                      IOrderRepository
```

> [!tip] Same paragraph, translated
> While constructing applications — particularly ASP.NET Core ones — it is very important to keep in mind that the code inside controllers must always be kept to a minimum. Theoretically, controllers are only routing mechanisms that receive a request, internally send it to other services, and return the data. It really does not make sense to put all your validations and logic inside controllers.

## Implementation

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

## Benefits

| Benefit | Explanation |
| ------- | ----------- |
| **Thin controllers** | One line per action |
| **Decoupling** | The sender does not reference the handler |
| **Pipeline behaviours** | Cross-cutting concerns as reusable behaviours |
| **Testability** | Each handler is a plain class with one responsibility |

> [!warning] Do not let MediatR become a second service layer
> If every handler is a one-line pass-through to a service, the indirection adds cost without benefit. Use it where it earns its keep — with pipeline behaviours and clear command/query boundaries.

---

**Prev:** [[53 - CQRS Pattern]] · **Next:** [[55 - Attributes in C Sharp]] · **Related:** [[35 - Middleware]]

#rest-api/mediatr
