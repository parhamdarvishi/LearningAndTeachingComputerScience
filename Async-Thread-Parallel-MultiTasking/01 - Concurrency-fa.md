---
title: Concurrency
lang: fa
dir: rtl
chapter: 1
section: مبانی
tags:
  - async
  - concurrency
  - foundations
created: 2026-11-15
---

> [!abstract] فصل ۰۱ — مبانی
> **Concurrency** یعنی <mark>انجام بیش از یک کار در یک زمان</mark>. **Multithreading** یکی از شکل‌های آن است: concurrency با **چند thread اجرا** پیاده‌سازی می‌شود، و در .NET در **thread pool** ادامه پیدا می‌کند.

# ۰۱ — Concurrency

## تعریف

> [!quote] از منبع
> **Concurrency** — انجام بیش از یک کار در یک زمان.
>
> **Multithreading** — شکلی از concurrency که از چند thread اجرا استفاده می‌کند. Multithreading در **thread pool** ادامه پیدا می‌کند.

## جایگاه concurrency

| اصطلاح | معنا در یک خط | واحد کار |
| ---- | ---------------- | ------------ |
| **Concurrency** | چند task در بازه‌های زمانی هم‌پوشان پیش می‌روند — «بیش از یک کار در یک زمان» | *taskها* |
| **Multithreading** | concurrency پیاده‌سازی‌شده با چند **OS thread** | *threadها* |
| **Thread pool** | مجموعه‌ای مدیریت‌شده از threadهای قابل استفادهٔ مجدد که work itemها را برای شما اجرا می‌کند | *work itemها* |

```text
Concurrency ─── the umbrella idea: more than one thing at a time
   │
   ├── Multithreading ──► several threads of execution
   │        └── Thread pool ──► reused, managed threads
   │
   ├── Asynchrony (async / await) ──► free the thread while waiting
   │
   └── Parallelism ──► work split across several CPU cores
```

> [!info] یک جمله که واژه‌ها را از هم جدا می‌کند
> **Concurrency** دربارهٔ **سروکار داشتن با** کارهای بسیاری در یک زمان است؛ **parallelism** دربارهٔ **انجام دادن** کارهای بسیاری در یک زمان. Multithreading همان *ابزار* است؛ اینکه این ابزار به شما concurrency بدهد یا parallelism، به **سخت‌افزار و بار کاری** بستگی دارد — ببینید [[08 - IO Bound vs CPU Bound]] و [[07 - Parallel Processing]].

> [!tip] چرا thread pool مهم است
> ساختن thread گران است (stack، kernel object، نگه‌داری scheduler). **thread pool** threadها را زنده نگه می‌دارد و دوباره استفاده می‌کند، و همین دقیقاً دلیل آن است که ساختن *بی‌مرزِ* thread یک anti-pattern است و `Task` و `ThreadPool.QueueUserWorkItem` وجود دارند — ببینید [[21 - Multithreading in .NET and the Task Class]].

---

**قبلی:** [[00 - Index]] · **فهرست:** [[00 - Index]] · **بعدی:** [[02 - Process]]

#async/foundations
