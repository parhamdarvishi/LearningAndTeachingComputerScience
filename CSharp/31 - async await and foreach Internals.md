---
title: async await and foreach Internals
chapter: 31
section: LINQ and Asynchrony
tags:
  - csharp
  - async
  - await
  - foreach
created: 2026-11-14
---

> [!abstract] Chapter 31 — LINQ and Asynchrony
> Where **`async` / `await`** pays off — and how **`foreach`** actually works under the hood.

# 31 — async await and foreach Internals

## Understanding async and await

> [!quote] Definition
> **C# 5** introduced two keywords for working with the **`Task`** type that enable easy multithreading. The pair of keywords is especially useful for the following:

- **Implementing multitasking for a graphical user interface (GUI)** — the UI thread stays responsive.
- **Improving the scalability of web applications and web services** — threads are released while waiting for I/O.
- **Preventing blocking calls when interacting with the filesystem, databases and remote services** — all of which tend to take a long time to complete their work.

```csharp
public async Task<int> CountWordsAsync(string path, CancellationToken ct)
{
    string text = await File.ReadAllTextAsync(path, ct);   // thread released while waiting
    return text.Split(' ', StringSplitOptions.RemoveEmptyEntries).Length;
}
```

> [!info] What `await` really does
> `await` does **not** create a thread. It **suspends** the method and returns control to the caller until the awaited `Task` completes; then the continuation resumes (on the captured context, or on the thread pool). That is why async is about **scalability**, not about "running code in parallel".

> [!warning] The three classic mistakes
> - `async void` — cannot be awaited, exceptions are unobservable. Use `async Task` (or `async Task<T>`).
> - `.Result` / `.Wait()` — blocks a thread and can **deadlock** in UI / legacy ASP.NET contexts. `await` instead.
> - Fire-and-forget without logging — a dropped `Task` swallows its exception.

## Understanding how foreach works internally

> [!quote] Definition
> The creator of any type that represents **multiple items** — an array or a collection — should make sure a programmer can use the **`foreach`** statement to **enumerate** through the type's items.

Technically, the `foreach` statement works on any type that follows these rules:

- The type must have a method named **`GetEnumerator`** that returns an object.
- The returned object must have a property named **`Current`** and a method named **`MoveNext`**.
- The **`MoveNext`** method must **change the value of `Current`** and return **`true`** if there are more items, or **`false`** if there are no more items.

```csharp
public class Countdown
{
    public IEnumerator<int> GetEnumerator()
    {
        for (int i = 3; i > 0; i--) yield return i;      // the compiler writes MoveNext/Current
    }
}

foreach (var n in new Countdown())   // 3 2 1
{
    Console.WriteLine(n);
}
```

```text
foreach (var item in collection)
{
    // body
}

             ↓ the compiler writes roughly ↓

var e = collection.GetEnumerator();
try
{
    while (e.MoveNext())
    {
        var item = e.Current;
        // body
    }
}
finally { e.Dispose(); }        // if the enumerator is IDisposable
```

> [!info] The interfaces behind the rules
> There are interfaces named **`IEnumerable`** and **`IEnumerable<T>`** that **formally define** these rules — but technically the compiler **does not require** the type to implement these interfaces (the *pattern* is enough). See [[29 - LINQ API Enumerable and Queryable]].

> [!tip] `yield return` = state machine
> An iterator method with `yield` is compiled into a class that implements `IEnumerable<T>` / `IEnumerator<T>` — the exact three members the rules demand. `foreach` + `yield` is lazily evaluated, which is what makes LINQ streaming work. See [[41 - Disposable, Volatile and Async Streams]] for `await foreach`.

---

**Prev:** [[30 - Query Syntax and Method Syntax]] · **Next:** [[32 - Tuples and Records]]

#csharp/async
