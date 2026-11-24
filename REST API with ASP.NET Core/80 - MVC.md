---
title: MVC
chapter: 80
section: Architecture
tags:
  - rest-api
  - aspnet-core
  - architecture
  - mvc
created: 2026-11-14
---

> [!abstract] Chapter 80 — Architecture
> **MVC** — the classic three-layer pattern, and the one ASP.NET Core uses for web APIs.

# 80 — MVC

## Definition

> **MVC (Model-View-Controller):**
> - **Classic pattern** separating code into **three layers**:
> - **Model**: data and business logic
> - **View**: presentation of data to the user
> - **Controller**: handles user input and updates model/view
> - Simple and familiar, but **can lead to tightly coupled components** in complex applications.

## The three layers

| Layer | Responsibility | In an API |
| ----- | -------------- | --------- |
| **Model** | Data + business rules | Entities, DTOs, domain services |
| **View** | Presentation | JSON serialization (no Razor views) |
| **Controller** | Input handling + coordination | `ProductsController` |

## Flow

```text
Client ──► Controller ──► Model ──► (View) ──► Response
              │             ▲
              └── reads ────┘
```

```csharp
public class ProductsController : ControllerBase   // Controller
{
    private readonly IProductService _service;
    public ProductsController(IProductService service) => _service = service;

    [HttpGet("{id:int}")]
    public async Task<ActionResult<ProductDto>> GetById(int id, CancellationToken ct)
        => await _service.GetAsync(id, ct) is { } dto ? Ok(dto) : NotFound();  // Model → View(JSON)
}
```

## Strengths and weaknesses

| ✅ Strengths | ⚠️ Weaknesses |
| ----------- | ------------- |
| Simple and familiar | Controllers tend to grow into god-classes |
| Built into ASP.NET Core | Business logic leaks into controllers |
| Great for CRUD | Hard to test when not kept thin |
| Clear routing model | Tight coupling without discipline |

> [!tip] Keeping MVC healthy in an API
> Treat the controller as a **router only**: bind input → call one service/handler → map the result to a status code. Everything else belongs in a service or handler (see [[54 - MediatR]]).

> [!info] MVC vs the other patterns
> See [[79 - Software Architecture Patterns]] for the comparison table.

---

**Prev:** [[79 - Software Architecture Patterns]] · **Next:** [[81 - MVP]]

#rest-api/mvc
