---
title: Multithreading در .NET و کلاس Task
lang: fa
dir: rtl
chapter: 21
section: Multitasking با Task
tags:
  - async
  - task
  - multithreading
  - interview
created: 2026-11-15
---

> [!abstract] فصل ۲۱ — Multitasking با Task
> دو سؤال، یک پاسخ: multithreading در .NET چطور کار می‌کند، و کلاس **`Task`** چطور آن را قابل مدیریت می‌کند.

# ۲۱ — Multithreading در .NET و کلاس Task

## multithreading چطور کار می‌کند

> [!quote] از منبع
> **multithreading در .NET چطور کار می‌کند و مفاهیم کلیدی پشت آن چیست؟**
>
> multithreading در .NET به یک application اجازه می‌دهد چند thread را هم‌زمان اجرا کند. هر thread مستقل اجرا می‌شود، و threadها را می‌توان با کلاس `Thread` یا از طریق کلاس `Task` برای مدیریت سطح‌بالاتر concurrency ساخت.

| سطح | API | شما چه چیزی را مدیریت می‌کنید |
| ----- | --- | ---------- |
| خام | `Thread` | طول عمر thread، affinity، پرچم foreground |
| work item pooled | `ThreadPool.QueueUserWorkItem` | هیچ — اما بدون نتیجه، بدون `await` |
| **Task (توصیه‌شده)** | `Task.Run`، `Task.Factory.StartNew` | *task*، نه thread |
| زبان | `async` / `await` | هیچ چیز مرتبط با thread |

## کلاس `Task` چه چیزی اضافه می‌کند

> [!quote] از منبع
> **کلاس `Task` چیست و چطور multithreading را در .NET ساده می‌کند؟**
>
> کلاس `Task` در .NET نمایندهٔ یک عملیات ناهمگام است و multithreading را با مدیریت thread poolها و ارائهٔ abstractionهای سطح‌بالاتر برای اجرای taskها به‌صورت هم‌زمان بدون مدیریت مستقیم threadها ساده می‌کند. کلاس `Task` به‌طور گسترده با الگوی `async`/`await` استفاده می‌شود.

```csharp
// raw threads: you own start, exception capture, join, and thread count
var threads = urls.Select(u => { var t = new Thread(() => Fetch(u)); t.Start(); return t; });
foreach (var t in threads) t.Join();

// Task: the pool owns the threads, you own the composition
var tasks = urls.Select(u => FetchAsync(u));
var pages = await Task.WhenAll(tasks);
```

| `Thread` به شما می‌دهد | `Task` به شما می‌دهد |
| ------------------ | ---------------- |
| `Start()` / `Join()` | `await`، `WhenAll`، `WhenAny` |
| exceptionها با try/catch **داخل** thread | exceptionها **ذخیره** و در `await` دوباره throw می‌شوند (درونش `AggregateException`، که `await` آن را unwrap می‌کند) |
| کانال نتیجه ندارد | `Task<T>` نتیجه را حمل می‌کند |
| خودتان thread را انتخاب می‌کنید | زمان‌بندی thread pool |
| continuation دستی | `ContinueWith`، یا فقط یک `await` دیگر |

> [!info] «نمایندهٔ یک عملیات ناهمگام»
> یک `Task` یک **وعده (promise)** است، نه یک thread. یک `Task` I/O ممکن است با **هیچ threadی** تمام شود؛ یک `Task` CPU روی یک pool thread اجرا می‌شود. به همین دلیل `Task` برای هر دو دنیا کار می‌کند، و به همین دلیل `Task.Run` همیشه ابزار درست نیست — ببینید [[22 - Task Run Advantages and Disadvantages]].

> [!tip] سه متدی که باید بشناسید
> - `Task.WhenAll` — انتظار برای **همه**، fail-fast روی اولین exception (اما همهٔ taskها هنوز اجرا می‌شوند).
> - `Task.WhenAny` — انتظار برای **اولین**، برای timeout و race استفاده می‌شود.
> - `Task.CompletedTask` — نمونهٔ «از قبل انجام‌شده»؛ به‌جای `null` برگردانید.

---

**قبلی:** [[20 - ValueTask vs Task]] · **فهرست:** [[00 - Index]] · **بعدی:** [[22 - Task Run Advantages and Disadvantages]]

#async/tasks
