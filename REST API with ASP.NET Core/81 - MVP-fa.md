---
title: MVP
lang: fa
dir: rtl
chapter: 81
section: Architecture
tags:
  - rest-api
  - aspnet-core
  - architecture
  - mvp
created: 2026-12-19
---

> [!abstract] فصل ۸۱ — Architecture
> **MVP** — گذاشتن یک **Presenter** بین view و model برای testability.

# ۸۱ — MVP

## تعریف

> **MVP (Model-View-Presenter):**
> - یک **Presenter** معرفی می‌کند تا بین view و model میانجی‌گری کند.
> - **جداسازی دغدغه‌ها (separation of concerns)** و **testability** را بهبود می‌دهد.
> - در مقایسه با MVC به **کد boilerplate اضافه** نیاز دارد.

## سه لایه

| لایه | مسئولیت |
| ----- | -------------- |
| **Model** | داده و business logic |
| **View** | UI منفعل؛ eventها را در معرض می‌گذارد؛ از model چیزی نمی‌داند |
| **Presenter** | eventهای view را می‌شنود، با model حرف می‌زند، view را به‌روز می‌کند |

## جریان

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

> **این مزیت کلیدی است:** `ProductPresenter` را می‌توان با یک **fake view** unit test کرد — بدون UI، بدون HTTP، بدون مرورگر.

## MVC در برابر MVP

| جنبه | MVC | MVP |
| ------ | --- | --- |
| view مدل را می‌شناسد؟ | ✅ اغلب | ❌ هرگز |
| view را چه کسی به‌روز می‌کند | Controller → View | Presenter → **interface** view |
| unit testing منطق UI | ⚠️ سخت | ✅ آسان |
| Boilerplate | کم | **بیشتر** |

> [!warning] «view» باید منفعل بماند
> همان لحظه که view خودش داده fetch کند، presenter تزئینی می‌شود و شما به MVC با کلاس‌های اضافه برگشته‌اید.

> [!info] همچنین ببینید
> [[79 - Software Architecture Patterns]] · [[82 - MVI]]

---

**قبلی:** [[80 - MVC]] · **بعدی:** [[82 - MVI]]

#rest-api/mvp
