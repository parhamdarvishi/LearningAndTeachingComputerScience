---
title: Async Task and Async Task of T
chapter: 19
section: Asynchrony in CSharp
tags:
  - async
  - task
  - csharp
created: 2026-11-15
---

> [!abstract] Chapter 19 — Asynchrony in CSharp
> The **return type** rules of an `async` method: `Task`, `Task<TResult>`, `void` (event handlers only) — and what `await` actually lets you do.

# 19 — Async Task and Async Task of T

## Return types

> [!quote] From the source — translated from Persian
> The **return type** of an `async` method must be **`Task`**, **`Task<TResult>`** — returning a value of type `TResult` — or **`void`**.

> [!quote] From the source — translated from Persian
> The `void` keyword is commonly used for **event handlers**.
>
> `async` lets us use the **`await`** keyword inside the method body, so that we can **wait for the completion of other asynchronous methods** whose results our method depends on.

## The table

| Return type | Use it when | Caller can `await`? | Exceptions observable? |
| ----------- | ----------- | ------------------- | ---------------------- |
| **`Task`** | async work with **no result** | ✅ | ✅ |
| **`Task<TResult>`** | async work that **returns `TResult`** | ✅ — gives you the `TResult` | ✅ |
| **`void`** | **only** event handlers (`button.Click += …`) | ❌ | ❌ (crashes the process on most pools) |
| **`ValueTask` / `ValueTask<T>`** | hot paths that usually complete **synchronously** | ✅ | ✅ — see [[20 - ValueTask vs Task]] |

```csharp
// no result → Task
public async Task SaveAsync(Order order, CancellationToken ct)
{
    await _db.SaveChangesAsync(ct);
}

// a result → Task<TResult>
public async Task<decimal> GetTotalAsync(int orderId, CancellationToken ct)
{
    var order = await _db.Orders.FindAsync(new object[] { orderId }, ct);
    return order.Total;
}
```

## What `await` unlocks

```text
  async Task<int> LongProcess()
  {
      Console.WriteLine("LongProcess Started");
      await Task.Delay(4000);          // ← only possible because the method is async
      Console.WriteLine("LongProcess Completed");
      return 10;
  }

  // 3 lines after await run only when the awaited Task completes,
  // but the THREAD was free in the meantime.
```

> [!warning] `void` is not “just a Task without a value”
> `async void` cannot be awaited, so the caller has **no idea** when it finished — and an unhandled exception inside it is raised on a thread-pool thread, which **terminates the process** (or is silently swallowed in older ASP.NET contexts). Use `async Task` and the compiler stops shouting.

> [!tip] Naming and shape rules
> - Suffix the method `Async`: `GetTotalAsync`.
> - Always take a `CancellationToken` and pass it down.
> - Never return `null` for a `Task`; return `Task.CompletedTask` / `Task.FromResult(...)`.
> - Never `return` a `Task` from inside `try { … } catch { … }` without `await` — the exception escapes the `catch`.

> [!info] Next
> The modern alternative when allocation pressure matters: [[20 - ValueTask vs Task]].

---

**Prev:** [[18 - Asynchronous Program Example]] · **Index:** [[00 - Index]] · **Next:** [[20 - ValueTask vs Task]]

#async/async-await
