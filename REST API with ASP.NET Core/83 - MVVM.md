---
title: MVVM
chapter: 83
section: Architecture
tags:
  - rest-api
  - aspnet-core
  - architecture
  - mvvm
created: 2026-11-14
---

> [!abstract] Chapter 83 — Architecture
> **MVVM** — data binding between the view and a view model.

# 83 — MVVM

## Definition

> **MVVM (Model-View-ViewModel):**
> - The **View** binds to a **ViewModel** holding data and display logic.
> - The **ViewModel** is updated by the model, then updates the view.
> - Well-suited for **reactive frameworks** and complex UIs.
> - Requires **additional ViewModel setup** compared to MVP.

## The three layers

| Layer | Responsibility |
| ----- | -------------- |
| **Model** | Data and business logic |
| **ViewModel** | Display-ready state + commands; no reference to the view |
| **View** | Declarative bindings to the view model |

## Flow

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

## Strengths and weaknesses

| ✅ Strengths | ⚠️ Weaknesses |
| ----------- | ------------- |
| No manual view updates | Binding bugs are hard to trace |
| Highly testable view model | More setup than MVP |
| Great with XAML/blazor bindings | Debugging binding chains is painful |
| Reusable presentation logic | Can become a "second model" |

> [!tip] ViewModel ≠ DTO
> A ViewModel is **display-shaped** (formatted strings, `IsEnabled` flags); a DTO is **wire-shaped**. Do not collapse them in an API client — and do not confuse either with the **domain model** (see [[85 - Anemic vs Rich Domain Model]]).

> [!info] See also
> [[79 - Software Architecture Patterns]] · [[84 - VIPER]]

---

**Prev:** [[82 - MVI]] · **Next:** [[84 - VIPER]]

#rest-api/mvvm
