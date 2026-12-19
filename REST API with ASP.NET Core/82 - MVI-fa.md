---
title: MVI
lang: fa
dir: rtl
chapter: 82
section: Architecture
tags:
  - rest-api
  - aspnet-core
  - architecture
  - mvi
created: 2026-12-19
---

> [!abstract] فصل ۸۲ — Architecture
> **MVI** — state یک‌طرفه و intent-محور برای UIهای reactive.

# ۸۲ — MVI

## تعریف

> **MVI (Model-View-Intent):**
> - برای **برنامه‌نویسی reactive** ساخته شده.
> - view **intentها را emit می‌کند**، توسط model هندل می‌شود، و **state و view را به‌روز می‌کند**.
> - **جریان دادهٔ یک‌طرفه** را ترویج می‌کند و منطق UI را ساده می‌کند.
> - **ممکن است منحنی یادگیری تندتری نیاز داشته باشد**.

## حلقه

```text
        ┌──────────────────────────────────────────┐
        │                                          │
User action ──► View ──Intent──► Model ──State──► View re-renders
        (button tap)                            (immutable state)
```

```csharp
public record ProductState(IReadOnlyList<ProductDto> Items, bool IsLoading, string? Error);

public abstract record ProductIntent
{
    public sealed record Load : ProductIntent;
    public sealed record Refresh : ProductIntent;
}

public async IAsyncEnumerable<ProductState> Reduce(ProductIntent intent,
    [EnumeratorCancellation] CancellationToken ct)
{
    var state = new ProductState(Array.Empty<ProductDto>(), true, null);
    yield return state;

    try
    {
        var items = await _service.GetAllAsync(ct);
        yield return state with { Items = items, IsLoading = false };
    }
    catch (Exception ex)
    {
        yield return state with { IsLoading = false, Error = ex.Message };
    }
}
```

## چرا جریان یک‌طرفه کمک می‌کند

| جنبه | دوطرفه (MVC/MVVM) | یک‌طرفه (MVI) |
| ------ | ------------------------ | -------------------- |
| تغییرات state | از نقاط متعدد | **یک نقطه** (reducer) |
| Debugging | بازسازی ترتیب eventها | هر state یک مقدار قابل‌log است |
| Race conditionها | رایج | مرتب‌شده بر اساس stream intent |
| Testing | وابسته به UI | توابع خالص (state, intent) |

> [!tip] تطابق عالی برای streaming
> جریان intent → state به‌طور طبیعی با **SSE / WebSockets** سمت client map می‌شود، که دقیقاً همان نوع جریان به‌روزرسانی است که در [[06 - API Use Cases (Part 3)]] توصیف شده.

> [!warning] برای صفحه‌های کوچک نه
> برای یک فرم دو-فیلدی، reducer، سلسله‌مراتب intent و recordهای state صرفاً overhead هستند.

> [!info] همچنین ببینید
> [[79 - Software Architecture Patterns]] · [[83 - MVVM]]

---

**قبلی:** [[81 - MVP]] · **بعدی:** [[83 - MVVM]]

#rest-api/mvi
