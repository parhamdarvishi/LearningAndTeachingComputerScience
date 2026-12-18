---
title: Garbage Collector و Performance
lang: fa
dir: rtl
chapter: 43
section: Runtime، حافظه و مصاحبه
tags:
  - csharp
  - gc
  - performance
created: 2026-11-14
---

> [!abstract] فصل ۴۳ — Runtime، حافظه و مصاحبه
> **GC نسل‌محور** چطور کار می‌کند، چطور **گلوگاه‌ها را پیدا کنیم**، و سه راه ارزان برای سریع‌تر کردن C#.

# ۴۳ — Garbage Collector و Performance

## نسل‌های garbage collector در .NET

> [!question] نسل‌های مختلف در garbage collector .NET چیستند، و چرا این مدل نسل‌محور مهم است؟
> .NET از یک **garbage collector نسل‌محور (generational)** با سه نسل استفاده می‌کند — **Gen 0**، **Gen 1** و **Gen 2**. objectها بر اساس **طول عمرشان** دسته‌بندی می‌شوند:

| نسل | طول عمر | جمع‌آوری |
| ---------- | -------- | --------- |
| **Gen 0** | objectهای **کوتاه‌عمر** (متغیرهای موقت) | **مکرر** |
| **Gen 1** | objectهای **متوسط‌عمر** | کمتر |
| **Gen 2** | objectهای **طولانی‌عمر** (دادهٔ static، cacheها) | به‌ندرت (GC کامل) |

> [!quote] چرا مهم است
> مدل نسل‌محور **performance را بهینه می‌کند** با جمع‌آوری **objectهای کوتاه‌عمر به‌طور مکرر** در حالی که **از جمع‌آوری مکرر objectهای طولانی‌عمر پرهیز می‌کند**.

```text
new object ──► Gen 0 ──(survives)──► Gen 1 ──(survives)──► Gen 2
               fast, small             medium              slow, full heap
```

> [!info] Large Object Heap (LOH)
> objectهای **≥ 85 KB** مستقیماً به **LOH** می‌روند، که با Gen 2 جمع‌آوری می‌شود. پس آرایه‌های بزرگ گران‌اند — آن‌ها را pool کن.

## شناسایی گلوگاه‌های performance

> [!question] چطور گلوگاه‌های performance را در یک application C# شناسایی می‌کنید؟
> گلوگاه‌ها را می‌توان با **ابزارهای profiling** مثل **Visual Studio Profiler**، **dotTrace** یا **PerfView** شناسایی کرد. این ابزارها بینش دقیقی دربارهٔ **مصرف CPU، تخصیص حافظه، garbage collection و عملیات I/O** می‌دهند و به **یافتن دقیق کندترین بخش‌های** application کمک می‌کنند.

| ابزار | بهترین برای |
| ---- | -------- |
| **Visual Studio Profiler** | CPU و حافظه، نقطهٔ ورود آسان |
| **dotTrace / dotMemory** (JetBrains) | تحلیل عمیق CPU و تخصیص |
| **PerfView** | ETW traceها، سطح GC و JIT |
| **BenchmarkDotNet** | micro-benchmark با آمار |
| `dotnet-counters` / `dotnet-trace` | تشخیص زندهٔ production |

> [!tip] اول اندازه بگیر
> «بهینه‌سازی زودهنگام ریشهٔ همهٔ شرارت‌هاست.» Profile کن → **۳ گلوگاه اصلی** را پیدا کن → رفع کن → دوباره اندازه بگیر. بهینه‌کردن کدی که ۱٪ زمان اجراست هدر دادن تلاش است.

## Memory pooling

> [!question] memory pooling چیست، و چطور می‌توان برای بهینه‌سازی performance در C# از آن استفاده کرد؟
> **Memory pooling** شامل **استفادهٔ مجدد از objectها یا بافرهای حافظه** به‌جای **تخصیص و آزادسازی مکرر** آن‌هاست. **`ArrayPool<T>`** و **`ObjectPool<T>`** در .NET نمونه‌هایی از مکانیزم‌های pooling هستند که می‌توانند **فشار روی garbage collector را کم کنند** و **performance را در سناریوهای پرتخصیص بهبود دهند**.

```csharp
var pool = ArrayPool<byte>.Shared;
byte[] buffer = pool.Rent(1024);

try
{
    // use buffer
}
finally
{
    pool.Return(buffer, clearArray: true);     // ALWAYS return
}
```

## fieldهای readonly و performance

> [!question] مزایای استفاده از fieldهای `readonly` از نظر بهینه‌سازی performance چیستند؟
> علامت‌گذاری fieldها به **`readonly`** به کامپایلر اجازه می‌دهد **تهاجمی‌تر بهینه‌سازی‌شان کند**، چون تضمین می‌کند مقدار **پس از مقداردهی اولیه تغییر نمی‌کند**. این می‌تواند به **performance بهتر** منجر شود، به‌ویژه وقتی field **مکرراً دسترسی می‌یابد**.

| ابزار | اثر |
| ---- | ------ |
| field `readonly` | بدون کپی دفاعی، inlining بهتر، انتشار thread-safe |
| `readonly struct` | بدون کپی دفاعی وقتی با `in` پاس می‌شود |
| کلاس `sealed` | devirtualisation فراخوانی‌ها |
| `Span<T>` / `stackalloc` | بدون تخصیص heap برای بافرهای کوچک |
| `StringBuilder` | جلوگیری از الحاق رشتهٔ O(n²) |
| `static readonly` در برابر `const` | ببینید [[20 - Expression-Bodied Members and const]] |

> [!info] مرتبط
> [[38 - Runtime vs Compile Time]] · [[45 - Static in Memory]] · [[40 - Lock, Covariance and Contravariance]]

---

**قبلی:** [[42 - params, in and Copy Semantics]] · **بعدی:** [[44 - Interview Questions]]

#csharp/performance
