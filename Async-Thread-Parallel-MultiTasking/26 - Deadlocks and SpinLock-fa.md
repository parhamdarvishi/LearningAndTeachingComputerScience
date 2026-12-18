---
title: Deadlock و SpinLock
lang: fa
dir: rtl
chapter: 26
section: همگام‌سازی و ایمنی
tags:
  - async
  - deadlock
  - spinlock
  - synchronization
created: 2026-11-15
---

> [!abstract] فصل ۲۶ — همگام‌سازی و ایمنی
> آخرین فصل حلقه را می‌بندد: **deadlock** — چطور threadها یکدیگر را منجمد می‌کنند — و **`SpinLock`**، primitiveی که یک خواب را با سیکل‌های سوختهٔ CPU معاوضه می‌کند.

# ۲۶ — Deadlock و SpinLock

## Deadlock

> [!quote] از منبع
> **deadlock چیست و چطور می‌توان از آن در multithreading .NET پرهیز کرد؟**
>
> deadlock وقتی رخ می‌دهد که دو یا چند thread **به‌طور نامحدود** منتظر resourceهایی هستند که در اختیار یکدیگر است، و باعث **انجماد (freeze)** برنامه می‌شوند. می‌توان با تضمین یک **ترتیب قفل‌گذاری یکسان (consistent)**، استفاده از **timeoutها** (`Monitor.TryEnter`)، یا **پرهیز از قفل‌های تودرتو** از deadlock پرهیز کرد.

```text
  Thread A                            Thread B
  ──────────────────────────          ──────────────────────────
  lock (_x)   ← holds X               lock (_y)   ← holds Y
      │                                   │
      ▼                                   ▼
  lock (_y)   ← WAITS for Y   ⇄       lock (_x)   ← WAITS for X
                 nobody can move — deadlock
```

| پیشگیری | چگونه |
| ---------- | --- |
| **ترتیب قفل‌گذاری یکسان** | هر مسیر کدی `_x` را می‌گیرد و سپس `_y`، هرگز برعکس |
| **Timeoutها** | `Monitor.TryEnter(obj, timeout)` — عقب‌نشینی و تلاش مجدد به‌جای انتظار ابدی |
| **بدون قفل تودرتو** | یک قفل برای هر critical section؛ هر چه بخش کوچک‌تر، بهتر |
| **Lock-free** | `Interlocked`، collectionهای `Concurrent*`، دادهٔ immutable |
| **انتظام async** | هرگز `.Result` / `.Wait()` روی یک task که به context گرفته‌شده نیاز دارد |

> [!danger] deadlock async — همان که در applicationهای واقعی نیش می‌زند
> در یک UI app یا ASP.NET کلاسیک، `SynchronizationContext` گرفته می‌شود. اگر روی thread context `SomeAsyncMethod().Result` را صدا بزنید، continuation **به همان thread** در صف می‌رود، و آن thread **یعنی منتظر آن block شده است**. راه‌حل: تا انتها `await` کنید، یا در کد library از `ConfigureAwait(false)` استفاده کنید.

```csharp
// ❌ classic deadlock
var data = GetDataAsync().Result;

// ✅
var data = await GetDataAsync();
```

## `SpinLock`

> [!quote] از منبع (مختصر)
> منبع روی سؤال **«`SpinLock` چیست و کِی آن را به مکانیزم‌های قفل‌گذاری سنتی ترجیح می‌دهید؟»** می‌ایستد بدون پاسخ، پس پاسخ اینجاست:
>
> **`SpinLock`** یک primitive mutual-exclusion سبک و **struct**-محور است که به‌جای خواباندن thread، روی یک پرچم **busy-wait (spin)** می‌کند؛ پس هرگز kernel wait handle تخصیص نمی‌دهد و در رقابت هیچ context switchی ایجاد نمی‌کند.

```csharp
private SpinLock _spin = new(enableThreadOwnerTracking: false);

public void Add(int value)
{
    bool taken = false;
    try
    {
        _spin.Enter(ref taken);
        _total += value;
    }
    finally
    {
        if (taken) _spin.Exit();
    }
}
```

| | **`lock` / `Monitor`** | **`SpinLock`** |
| --- | --- | --- |
| در رقابت | thread را **block** می‌کند → context switch | در user mode **spin** می‌کند |
| بهترین وقتی که | critical section طولانی است، یا رقابت نادر اما طولانی | بخش **بسیار کوتاه** است (چند assignment) |
| بدترین وقتی که | رقابت بسیار بالاست (سوییچ‌های بسیار) | بخش طولانی است (یک core کامل را می‌سوزاند) |
| تخصیص heap | فقط object قفل | **هیچ** — یک struct است |
| Re-entrant | ✅ | ❌ (و struct هرگز نباید کپی شود) |

> [!warning] قواعد `SpinLock`
> - critical section را **کوچک** نگه دارید — چند دستور.
> - **هرگز** در حین نگه‌داشتن آن `await` نکنید، I/O نکنید یا کد ناشناس صدا نزنید.
> - هرگز آن را در یک **readonly field** از کلاسی که جابه‌جا می‌کنید ذخیره نکنید — کپی کردن struct، قفل را کپی می‌کند (قلمروی هشدار کامپایلر `CS0188`). الگوی رسمی یک field خصوصی است که با ارجاع استفاده می‌شود.
> - معادل `Wait` / `Pulse` ندارد، و قابلیت میان‌process ندارد.

> [!success] کل پوشه در یک خط
> **Concurrency** چگونگی *ساختاردهی به انتظار* است، **parallelism** چگونگی *استفاده از coreها*، و **synchronization** بهایی است که وقتی این دو به shared state می‌رسند می‌پردازید. هر چیزی بالای این خط مجانی است؛ هر چیزی پایین آن باید اندازه‌گیری شود.

---

**قبلی:** [[25 - Threading Primitives Compared]] · **فهرست:** [[00 - Index]] · **بعدی:** [[27 - Style Snippet]]

#async/synchronization
