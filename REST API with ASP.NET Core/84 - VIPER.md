---
title: VIPER
chapter: 84
section: Architecture
tags:
  - rest-api
  - aspnet-core
  - architecture
  - viper
created: 2026-11-14
---

> [!abstract] Chapter 84 — Architecture
> **VIPER** — five layers for large and complex applications.

# 84 — VIPER

## Definition

> **VIPER (View, Interactor, Presenter, Entity, Router):**
> - Designed for **large and complex applications**.
> - **Five layers**: View, Interactor (business logic), Presenter (data preparation), Entity (data models), Router (data flow coordination).
> - Enhances **modularity and maintainability** for massive projects.
> - Requires **meticulous planning and understanding** due to its complexity.

## The five layers

| Layer | Responsibility | Depends on |
| ----- | -------------- | ---------- |
| **View** | Displays data, forwards user actions | Presenter |
| **Interactor** | **Business logic** — the use cases | Entity |
| **Presenter** | **Data preparation** for display | Interactor, Router |
| **Entity** | **Data models** | Nothing |
| **Router** | **Data flow coordination** / navigation | Presenter |

## Structure

```text
        ┌──────────────┐
        │     View     │
        └──────┬───────┘
               ▼
        ┌──────────────┐        ┌──────────────┐
        │  Presenter   │◄──────►│    Router    │
        └──────┬───────┘        └──────────────┘
               ▼
        ┌──────────────┐
        │  Interactor  │  (business rules)
        └──────┬───────┘
               ▼
        ┌──────────────┐
        │    Entity    │
        └──────────────┘
```

## A module in practice

```csharp
public interface IProductInteractor
{
    Task<Product> GetAsync(int id, CancellationToken ct);
}

public class ProductInteractor : IProductInteractor
{
    private readonly IProductRepository _repository;
    public ProductInteractor(IProductRepository repository) => _repository = repository;

    public async Task<Product> GetAsync(int id, CancellationToken ct)
        => await _repository.FindAsync(id, ct)
           ?? throw new NotFoundException($"Product {id}");
}

public class ProductPresenter
{
    private readonly IProductInteractor _interactor;
    private readonly IProductRouter _router;

    public ProductPresenter(IProductInteractor interactor, IProductRouter router)
    {
        _interactor = interactor;
        _router = router;
    }

    public async Task PresentAsync(int id, CancellationToken ct)
    {
        var product = await _interactor.GetAsync(id, ct);
        await _router.ShowDetailAsync(product.Name, ct);
    }
}
```

## Cost/benefit

| ✅ Benefit | ⚠️ Cost |
| --------- | ------- |
| Sharply separated responsibilities | **Five** files per screen |
| Modules can be developed in parallel | High learning curve |
| Business logic is fully isolated | Excessive for small apps |

> [!warning] Over-engineering risk
> VIPER on a five-screen app produces more scaffolding than product. Adopt it only when the **team size and lifespan** of the app justify it.

> [!info] The API equivalent
> The **Interactor** is the layer worth stealing: business rules in a use-case class with no UI or infrastructure knowledge — the same shape as a MediatR handler (see [[54 - MediatR]]).

---

**Prev:** [[83 - MVVM]] · **Next:** [[85 - Anemic vs Rich Domain Model]]

#rest-api/viper
