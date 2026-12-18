---
title: Thread Safety و Race Conditionها
lang: fa
dir: rtl
chapter: 24
section: همگام‌سازی و ایمنی
tags:
  - async
  - thread-safety
  - race-condition
  - interview
created: 2026-11-15
---

> [!abstract] فصل ۲۴ — همگام‌سازی و ایمنی
> مسائل thread safety وقتی ظاهر می‌شوند که threadها به **shared state** بدون همگام‌سازی دست می‌زنند. این یادداشت سؤال و دو دفاع اول را پوشش می‌دهد: **`lock`** و **collectionهای thread-safe**.

# ۲۴ — Thread Safety و Race Conditionها

## سؤال

> [!quote] از منبع
> **مسائل thread safety چیست و چطور در applicationهای .NET می‌توان از آن‌ها پیشگیری کرد؟**
>
> مسائل thread safety وقتی رخ می‌دهند که چند thread به resourceهای مشترک بدون همگام‌سازی مناسب دست می‌زنند، که به **race condition**ها یا **وضعیت خراب (corrupted state)** منجر می‌شود. thread safety را می‌توان با استفاده از مکانیزم‌های همگام‌سازی مثل قفل‌ها (دستور `lock`) یا با استفاده از collectionهای thread-safe تضمین کرد.

## شمارندهٔ کلاسیک خراب

```csharp
private int _count;                      // shared

public void Increment() => _count++;     // ❌ not atomic

// resolved by the CPU as three steps:
//   read  _count  →  add 1  →  write _count
// two threads can read the same value and both write the same result.
```

```csharp
// ✅ 1. lock — mutual exclusion
private readonly object _gate = new();
private int _count;

public void Increment()
{
    lock (_gate) { _count++; }
}

// ✅ 2. Interlocked — lock-free for single operations
private int _count2;
public void Increment2() => Interlocked.Increment(ref _count2);
```

```csharp
// ✅ 3. thread-safe collections and types
private readonly ConcurrentDictionary<string, int> _hits = new();
private readonly ConcurrentQueue<Order> _queue = new();

public void Hit(string key) => _hits.AddOrUpdate(key, 1, (_, v) => v + 1);
```

## سه دستهٔ مسائل

| مسئله | چه چیزی می‌شکند | دفاع معمول |
| ------- | ----------- | --------------- |
| **Race condition** | نتیجه به ترتیب درهم‌تنیدگی بستگی دارد | `lock`، `Interlocked`، immutability |
| **Torn / corrupted state** | خواننده نیمی از یک به‌روزرسانی را می‌بیند | `lock`، `volatile`، copy-on-write |
| **Stale read** | یک thread هرگز نوشتهٔ دیگری را نمی‌بیند | memory barrierها، `volatile`، `Interlocked` |

> [!warning] `lock` مجانی نیست، و قابل ترکیب (compose) نیست
> - یک قفل داخل قفل به **ترتیب معکوس** در جای دیگر یک **deadlock** است — ببینید [[26 - Deadlocks and SpinLock]].
> - نمی‌توانید داخل یک `lock` `await` کنید (کامپایلر اجازه نمی‌دهد). کد async به `SemaphoreSlim` نیاز دارد — ببینید [[25 - Threading Primitives Compared]].
> - بهترین راه‌حل اغلب **به اشتراک نگذاشتن** است: به هر task object خودش را بدهید، یا object را immutable کنید.

> [!tip] نردبان تصمیم
> ۱. **بدون shared state** → کاری لازم نیست (بهترین).
> ۲. **مشترک و immutable** → کاری لازم نیست.
> ۳. **یک متغیر / شمارندهٔ واحد** → `Interlocked`.
> ۴. **یک collection** → typeهای `Concurrent*`.
> ۵. **یک invariant چندمرحله‌ای** → `lock` (sync) یا `SemaphoreSlim` (async).
> ۶. **در سراسر processها** → `Mutex`، `Semaphore` نام‌دار — ببینید [[25 - Threading Primitives Compared]].

---

**قبلی:** [[23 - Thread Sleep vs Task Delay]] · **فهرست:** [[00 - Index]] · **بعدی:** [[25 - Threading Primitives Compared]]

#async/synchronization
