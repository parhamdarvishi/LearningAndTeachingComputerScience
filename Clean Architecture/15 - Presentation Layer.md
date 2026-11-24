---
title: Presentation Layer
chapter: 15
section: Outer Layers
tags:
  - clean-architecture
  - presentation-layer
  - web-api
  - controllers
  - composition-root
created: 2026-11-14
---

> [!abstract] Chapter 15 — Outer Layers
> The **entry point to the system** — typically implemented as a **Web API** project. It turns HTTP into use-case calls and use-case results back into HTTP.

# 15 — Presentation Layer

## Definition

> [!quote] Presentation Layer
> The Presentation layer is the **entry point** to our system. Typically, you would implement this as a **Web API** project.

## Responsibilities

| Responsibility | Detail |
| -------------- | ------ |
| **Transport** | Bind the request (route, query, body, headers) and return the response (status code, body, `ProblemDetails`) |
| **Translation** | Map a request DTO to a command/query; map the result back to a response DTO |
| **Cross-cutting** | Authentication, authorization, CORS, rate limiting, exception handling middleware |
| **Composition root** | Register the Application and Infrastructure services in `Program.cs` |
| **Nothing else** | No business rules, no EF Core queries, no `DbContext` |

> [!example] A thin controller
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

## Where it sits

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

> [!warning] The three leaks of the Presentation layer
> 1. A **LINQ query on `DbContext`** written in a controller → persistence in the outer ring, bypassing both the Application and the Domain.
> 2. The **domain entity returned as the response** → the wire contract is now coupled to the model (and to lazy-loading).
> 3. An `if` that encodes a **business rule** in the controller → the rule now exists only for HTTP callers.

> [!tip] Always pass `CancellationToken`
> The controller's `CancellationToken` must travel down through the Application and Infrastructure, otherwise a cancelled request keeps burning a database connection.

> [!info] Related REST API material
> *[[24 - Turning a Class into a Controller]]*, *[[27 - Dependency Injection]]*, *[[53 - CQRS Pattern]]* and *[[54 - MediatR]]*.

---

**Prev:** [[14 - Infrastructure Layer]] · **Index:** [[00 - Index]] · **Next:** [[16 - Stable Dependency and Stable Abstraction]]

#clean-architecture/presentation
