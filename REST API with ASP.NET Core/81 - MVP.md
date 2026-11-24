---
title: MVP
chapter: 81
section: Architecture
tags:
  - rest-api
  - aspnet-core
  - architecture
  - mvp
created: 2026-11-14
---

> [!abstract] Chapter 81 — Architecture
> **MVP** — placing a **Presenter** between view and model for testability.

# 81 — MVP

## Definition

> **MVP (Model-View-Presenter):**
> - Introduces a **Presenter** to mediate between view and model.
> - Improves **separation of concerns** and **testability**.
> - Requires additional **boilerplate code** compared to MVC.

## The three layers

| Layer | Responsibility |
| ----- | -------------- |
| **Model** | Data and business logic |
| **View** | Passive UI; exposes events; knows nothing about the model |
| **Presenter** | Listens to view events, talks to the model, updates the view |

## Flow

```text
User action ──► View ──event──► Presenter ──► Model
                                   │
                                   └──update──► View (via interface)
```

```csharp
public interface IProductView
{
    event EventHandler<int> ProductRequested;
    void ShowProduct(ProductDto dto);
    void ShowError(string message);
}

public class ProductPresenter
{
    private readonly IProductView _view;
    private readonly IProductService _service;

    public ProductPresenter(IProductView view, IProductService service)
    {
        _view = view;
        _service = service;
        _view.ProductRequested += OnProductRequested;
    }

    private async void OnProductRequested(object? sender, int id)
    {
        try
        {
            _view.ShowProduct(await _service.GetAsync(id, CancellationToken.None));
        }
        catch (Exception ex)
        {
            _view.ShowError(ex.Message);
        }
    }
}
```

> **This is the key advantage:** `ProductPresenter` can be unit-tested with a **fake view** — no UI, no HTTP, no browser.

## MVC vs MVP

| Aspect | MVC | MVP |
| ------ | --- | --- |
| View knows the model? | ✅ Often | ❌ Never |
| Updates the view | Controller → View | Presenter → View **interface** |
| Unit testing UI logic | ⚠️ Hard | ✅ Easy |
| Boilerplate | Low | **Higher** |

> [!warning] The "view" must stay passive
> The moment a view fetches data itself, the presenter becomes decorative and you are back to MVC with extra classes.

> [!info] See also
> [[79 - Software Architecture Patterns]] · [[82 - MVI]]

---

**Prev:** [[80 - MVC]] · **Next:** [[82 - MVI]]

#rest-api/mvp
