---
title: IQueryable در برابر IEnumerable
lang: fa
dir: rtl
chapter: 16
section: Querying
tags:
  - entity-framework
  - ef-core
  - iqueryable
  - linq
  - performance
created: 2026-11-14
---

> [!abstract] فصل ۱۶ — Querying
> `IEnumerable` **در حافظه** اجرا می‌شود؛ `IQueryable` یک **expression tree** می‌سازد که provider آن را به SQL ترجمه می‌کند. دانستن اینکه کدام را در دست دارید تعیین می‌کند `Where` شما روی دیتابیس اجرا شود یا روی یک میلیون سطر در RAM.

# ۱۶ — IQueryable در برابر IEnumerable

## تفاوت

> [!quote] از منبع
> - **IEnumerable**: در نظر گرفته شده برای اجرا روی یک **collection در حافظه**.
> - **IQueryable**: در نظر گرفته شده برای اجرا روی یک **collection «queryable»** (مثلاً یک دیتابیس).

> [!quote] از منبع
> وقتی یک **list در حافظه** داریم، عبارت LINQ مربوط به `Where` روی interface مربوط به **`IEnumerable`** تعریف می‌شود. از سوی دیگر، وقتی از EF Core برای اتصال به یک دیتابیس استفاده می‌کنیم، عبارت LINQ مربوط به `Where` در interface مربوط به **`IQueryable`** تعریف می‌شود.

```text
   IEnumerable<T>                         IQueryable<T>
   ──────────────                         ────────────
   Where(predicate: Func<T,bool>)          Where(predicate: Expression<Func<T,bool>>)
            │                                          │
            ▼                                          ▼
      compiled delegate                     expression tree  ──►  SQL translator
            │                                          │
   runs in the CLR, row by row                  runs in the database engine
```

| | `IEnumerable<T>` | `IQueryable<T>` |
| --- | --- | --- |
| در کدام namespace | `System.Collections.Generic` | `System.Linq` |
| چه نگه می‌دارد | یک delegate | یک **expression tree** + provider |
| فیلتر کجا اجرا می‌شود | در **حافظه** (همهٔ سطرها fetch شده) | در **دیتابیس** |
| چه داده‌ای جابه‌جا می‌شود | کل جدول | سطرهای منطبق |
| `AsEnumerable()` | به ارزیابی در حافظه سوئیچ می‌کند | — |
| Tracking / SQL | ندارد | کامل |

## چرا `AsEnumerable()` یک پرتگاه است

```csharp
// ✅ SQL:  SELECT … FROM Students WHERE Grade > 2
var a = db.Students.Where(s => s.Grade > 2).ToList();

// ❌ fetches EVERY row, then filters in memory — and then again on every enumeration
IEnumerable<Student> all = db.Students;
var b = all.Where(s => s.Grade > 2).ToList();
```

> [!warning] تنزل بی‌صدا
> هر فراخوانی که `IEnumerable` برمی‌گرداند — `AsEnumerable()`، یک helper method که `IEnumerable<T>` می‌گیرد، `ToList()` در میانهٔ یک pipeline — **هر چه بعد از آن می‌آید** را به حافظه منتقل می‌کند. EF Core 3+ برای expressionهای غیرقابل ترجمه exception می‌دهد، اما نمی‌تواند دربارهٔ کدی که به‌شکل `IEnumerable` نوشتید هشدار دهد.

## بهینه‌سازی queryهای LINQ

> [!quote] از منبع — چطور queryهای LINQ می‌توانند بهینه شوند
> - استفاده از **deferred execution** برای پرهیز از ارزیابی‌های غیرلازم.
> - پرهیز از **enumerate چندباره** collectionها.
> - استفاده از **`ForEach`** به‌جای **`Select`** برای side-effectها.
> - استفاده از **`AsParallel()`** برای اجرای موازی query در سناریوهای CPU-bound.

| قاعده | چرا |
| ----- | --- |
| pipeline را تا آخر `IQueryable` نگه دارید | فقط query نهایی به دیتابیس می‌رسد |
| یک‌بار materialize کنید (`ToList()`) | enumerate دوبارهٔ یک query در `DbContext` آن را باز-execute می‌کند |
| فقط ستون‌های لازم را `Select` کنید | result set کوچک‌تر، بدون tracking |
| از `Any()` / `Count()` به‌جای `ToList().Any` استفاده کنید | کار در SQL می‌ماند |
| برای read-only از `AsNoTracking()` استفاده کنید | بدون نسخهٔ snapshot |
| `AsParallel()` فقط برای کار **در حافظه** و CPU-bound | PLINQ روی `IQueryable` معنا ندارد؛ دیتابیس خودش موازی می‌کند |

> [!tip] `Select` همان `ForEach` نیست
> `Select` یک **projection** است — باید خالص باشد. انجام I/O یا تغییر state درون `Select` آن را در لحظه‌ای غیرقابل‌پیش‌بینی اجرا می‌کند (و EF حتی ممکن است اجرایش نکند). برای side-effectها از `foreach` استفاده کنید.

## اجرای deferred در برابر اجرای فوری

```csharp
var q = db.Students.Where(s => s.Grade > 2);     // deferred — no SQL yet

var count  = q.Count();                          // immediate — SQL #1
var list   = q.ToList();                         // immediate — SQL #2
var exists = q.Any();                            // immediate — SQL #3
```

| Deferred (برمی‌گرداند `IQueryable`) | Immediate (الان اجرا می‌شود) |
| ------------------------------- | ------------------------ |
| `Where`، `Select`، `OrderBy`، `Skip`، `Take`، `Include` | `ToList`، `ToArray`، `ToDictionary`، `Single`، `First`، `Count`، `Any`، `Sum`، `Max` |

---

**قبلی:** [[15 - Querying and Loading]] · **فهرست:** [[00 - Index]] · **بعدی:** [[17 - Interview Questions]]

#ef/querying/iqueryable
