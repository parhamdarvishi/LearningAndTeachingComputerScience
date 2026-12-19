---
title: MVVM
lang: fa
dir: rtl
chapter: 83
section: Architecture
tags:
  - rest-api
  - aspnet-core
  - architecture
  - mvvm
created: 2026-12-19
---

> [!abstract] فصل ۸۳ — Architecture
> **MVVM** — data binding بین view و یک view model.

# ۸۳ — MVVM

## تعریف

> **MVVM (Model-View-ViewModel):**
> - **View** به یک **ViewModel** که داده و منطق نمایش را نگه می‌دارد bind می‌شود.
> - **ViewModel** توسط model به‌روز می‌شود، سپس view را به‌روز می‌کند.
> - مناسب **frameworkهای reactive** و UIهای پیچیده.
> - در مقایسه با MVP به **setup اضافهٔ ViewModel** نیاز دارد.

## سه لایه

| لایه | مسئولیت |
| ----- | -------------- |
| **Model** | داده و business logic |
| **ViewModel** | state آمادهٔ نمایش + commandها؛ بدون ارجاع به view |
| **View** | bindingهای اعلانی به view model |

## جریان

```text
      ┌──────────── binding ────────────┐
      ▼                                 │
   View  ◄── property change ──  ViewModel  ◄── Model
      │                                                      
      └──── command ───────────────────────► 
```

```csharp
public class ProductViewModel : INotifyPropertyChanged
{
    private readonly IProductService _service;
    private string? _name;

    public ProductViewModel(IProductService service) => _service = service;

    public string? Name
    {
        get => _name;
        private set
        {
            _name = value;
            PropertyChanged?.Invoke(this, new PropertyChangedEventArgs(nameof(Name)));
        }
    }

    public async Task LoadAsync(int id, CancellationToken ct)
        => Name = (await _service.GetAsync(id, ct))?.Name;

    public event PropertyChangedEventHandler? PropertyChanged;
}
```

## نقاط قوت و ضعف

| ✅ نقاط قوت | ⚠️ نقاط ضعف |
| ----------- | ------------- |
| بدون به‌روزرسانی دستی view | باگ‌های binding سخت trace می‌شوند |
| view model بسیار قابل‌test | setup بیشتر از MVP |
| عالی با bindingهای XAML/blazor | debug کردن زنجیره‌های binding دردناک |
| منطق نمایش قابل‌استفادهٔ مجدد | می‌تواند «مدل دوم» شود |

> [!tip] ViewModel ≠ DTO
> یک ViewModel **شکلِ نمایش** است (رشته‌های فرمت‌شده، flagهای `IsEnabled`)؛ یک DTO **شکلِ wire** است. آن‌ها را در client یک API به هم نچسبانید — و هیچ‌کدام را با **domain model** اشتباه نگیرید (به [[85 - Anemic vs Rich Domain Model]] نگاه کنید).

> [!info] همچنین ببینید
> [[79 - Software Architecture Patterns]] · [[84 - VIPER]]

---

**قبلی:** [[82 - MVI]] · **بعدی:** [[84 - VIPER]]

#rest-api/mvvm
