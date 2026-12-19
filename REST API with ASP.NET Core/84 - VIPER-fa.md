---
title: VIPER
lang: fa
dir: rtl
chapter: 84
section: Architecture
tags:
  - rest-api
  - aspnet-core
  - architecture
  - viper
created: 2026-12-19
---

> [!abstract] فصل ۸۴ — Architecture
> **VIPER** — پنج لایه برای اپلیکیشن‌های بزرگ و پیچیده.

# ۸۴ — VIPER

## تعریف

> **VIPER (View, Interactor, Presenter, Entity, Router):**
> - برای **اپلیکیشن‌های بزرگ و پیچیده** طراحی شده.
> - **پنج لایه**: View، Interactor (business logic)، Presenter (آماده‌سازی داده)، Entity (مدل‌های داده)، Router (هماهنگی جریان داده).
> - **modularity و maintainability** را برای پروژه‌های عظیم بهبود می‌دهد.
> - به‌خاطر پیچیدگی‌اش، **برنامه‌ریزی و فهم دقیق** لازم دارد.

## پنج لایه

| لایه | مسئولیت | وابسته به |
| ----- | -------------- | ---------- |
| **View** | نمایش داده، forward کردن actionهای کاربر | Presenter |
| **Interactor** | **Business logic** — use caseها | Entity |
| **Presenter** | **آماده‌سازی داده** برای نمایش | Interactor، Router |
| **Entity** | **مدل‌های داده** | هیچ |
| **Router** | **هماهنگی جریان داده** / navigation | Presenter |

## ساختار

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

## یک ماژول در عمل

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

## هزینه/فایده

| ✅ فایده | ⚠️ هزینه |
| --------- | ------- |
| مسئولیت‌ها به‌شدت جدا | **پنج** فایل به‌ازای هر صفحه |
| ماژول‌ها را می‌توان موازی توسعه داد | منحنی یادگیری بالا |
| business logic کاملاً ایزوله | برای اپ‌های کوچک افراطی |

> [!warning] ریسک over-engineering
> VIPER روی یک اپ پنج‌صفحه‌ای، بیش از محصول scaffolding تولید می‌کند. فقط وقتی آن را بپذیرید که **اندازهٔ تیم و عمر** اپ توجیهش کند.

> [!info] معادل API
> **Interactor** همان لایه‌ای است که ارزش دزدیدن دارد: business ruleها در یک کلاس use case بدون دانش UI یا زیرساخت — همان شکلی که یک handler در MediatR دارد (به [[54 - MediatR]] نگاه کنید).

---

**قبلی:** [[83 - MVVM]] · **بعدی:** [[85 - Anemic vs Rich Domain Model]]

#rest-api/viper
