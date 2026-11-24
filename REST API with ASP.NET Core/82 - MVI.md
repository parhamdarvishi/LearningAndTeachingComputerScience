---
title: MVI
chapter: 82
section: Architecture
tags:
  - rest-api
  - aspnet-core
  - architecture
  - mvi
created: 2026-11-14
---

> [!abstract] Chapter 82 — Architecture
> **MVI** — unidirectional, intent-driven state for reactive UIs.

# 82 — MVI

## Definition

> **MVI (Model-View-Intent):**
> - Built for **reactive programming**.
> - The view **emits intents**, handled by the model, **updating state and view**.
> - Promotes **unidirectional data flow** and simplifies UI logic.
> - **May require a steeper learning curve**.

## The loop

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

## Why unidirectional flow helps

| Aspect | Bidirectional (MVC/MVVM) | Unidirectional (MVI) |
| ------ | ------------------------ | -------------------- |
| State changes | From many places | **One place** (the reducer) |
| Debugging | Reconstruct event order | Every state is a value you can log |
| Race conditions | Common | Ordered by intent stream |
| Testing | UI-dependent | Pure functions of (state, intent) |

> [!tip] Excellent match for streaming
> The intent → state stream maps naturally to **SSE / WebSockets** on the client, which is exactly the kind of update flow described in [[06 - API Use Cases (Part 3)]].

> [!warning] Not for small screens
> For a two-field form, the reducer, intent hierarchy and state records are pure overhead.

> [!info] See also
> [[79 - Software Architecture Patterns]] · [[83 - MVVM]]

---

**Prev:** [[81 - MVP]] · **Next:** [[83 - MVVM]]

#rest-api/mvi
