---
title: نمونهٔ برنامهٔ ناهمگام
lang: fa
dir: rtl
chapter: 18
section: ناهمگامی در C#
tags:
  - async
  - await
  - csharp
  - example
created: 2026-11-15
---

> [!abstract] فصل ۱۸ — ناهمگامی در C#
> مثال منبع، بازیابی‌شده به C# معتبر: نسخهٔ **sync** main thread را برای ۴ ثانیه منجمد می‌کند؛ نسخهٔ **async** می‌گذارد `ShortProcess` بلافاصله اجرا شود.

# ۱۸ — نمونهٔ برنامهٔ ناهمگام

## نسخهٔ همگام (synchronous)

> [!quote] از منبع (بازیابی‌شده)
> `LongProcess(); ShortProcess();`
>
> `static void LongProcess()` — `LongProcess Started` را می‌نویسد، سپس `Thread.Sleep(4000)` برای نگه‌داشتن اجرا به مدت **۴ ثانیه**، سپس `LongProcess Completed` را می‌نویسد.
>
> `static void ShortProcess()` — `ShortProcess Started` را می‌نویسد، کاری می‌کند، `ShortProcess Completed` را می‌نویسد.

```csharp
// ❌ synchronous: the main thread is frozen for 4 seconds
static void Main(string[] args)
{
    LongProcess();     // blocks here for 4 s
    ShortProcess();    // only runs afterwards
}

static void LongProcess()
{
    Console.WriteLine("LongProcess Started");
    Thread.Sleep(4000);                      // hold execution for 4 seconds
    Console.WriteLine("LongProcess Completed");
}

static void ShortProcess()
{
    Console.WriteLine("ShortProcess Started");
    // do something here
    Console.WriteLine("ShortProcess Completed");
}
```

```text
  OUTPUT (sync)                     TIMELINE
  LongProcess Started               t=0  ── LongProcess starts
                                    t=4s ── LongProcess Completed
  LongProcess Completed                  ── ShortProcess starts
  ShortProcess Started                   ── ... finishes
  ShortProcess Completed            the UI / caller is frozen the whole time
```

## نسخهٔ ناهمگام

> [!quote] از منبع (بازیابی‌شده)
> منبع سپس `LongProcess` را به **`static async void LongProcess()`** تغییر می‌دهد و `Thread.Sleep(4000)` را با **`await Task.Delay(4000)`** عوض می‌کند — «نگه‌داشتن اجرا به مدت ۴ ثانیه».

```csharp
// ✅ asynchronous: the caller is released while waiting
static async Task Main(string[] args)
{
    LongProcess();     // starts, returns at the first real await
    ShortProcess();    // runs immediately
    await Task.Delay(4500);   // keep the console alive to see the rest
}

static async void LongProcess()          // ⚠️ async void — see the warning
{
    Console.WriteLine("LongProcess Started");
    await Task.Delay(4000);              // hold execution for 4 seconds,
                                         // WITHOUT blocking the thread
    Console.WriteLine("LongProcess Completed");
}

static void ShortProcess()
{
    Console.WriteLine("ShortProcess Started");
    // do something here
    Console.WriteLine("ShortProcess Completed");
}
```

```text
  OUTPUT (async)                    TIMELINE
  LongProcess Started               t=0  ── LongProcess starts, hits await,
  ShortProcess Started                   ── thread released
  ShortProcess Completed            t=0  ── ShortProcess runs immediately
  LongProcess Completed             t=4s ── continuation resumes
```

> [!warning] `async void` فقط برای event handlerهاست
> نسخهٔ منبع از `async void` استفاده می‌کند تا دمو کوتاه شود. در کد واقعی این یک باگ است: caller نمی‌تواند `await`ش کند، نمی‌تواند exceptionهایش را بگیرد، و نمی‌تواند بداند کِی تمام شده. امضای درست `async Task` است، که موضوع یادداشت بعد است: [[19 - Async Task and Async Task of T]].

> [!info] `Task.Delay` در برابر `Thread.Sleep`
> تنها تغییری که برنامه را concurrent کرد `Thread.Sleep(4000)` → `await Task.Delay(4000)` است. اینکه چرا همین یک تبدیل این‌قدر مهم است در [[23 - Thread Sleep vs Task Delay]] توضیح داده شده.

---

**قبلی:** [[17 - Async Await in CSharp]] · **فهرست:** [[00 - Index]] · **بعدی:** [[19 - Async Task and Async Task of T]]

#async/async-await
