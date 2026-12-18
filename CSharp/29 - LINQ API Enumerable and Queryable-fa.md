---
title: LINQ API — Enumerable و Queryable
lang: fa
dir: rtl
chapter: 29
section: LINQ و ناهمگامی
tags:
  - csharp
  - linq
  - ienumerable
  - iqueryable
created: 2026-11-14
---

> [!abstract] فصل ۲۹ — LINQ و ناهمگامی
> دو کلاس static پشت هر query LINQ — **`Enumerable`** و **`Queryable`** — و تفاوت بین اجرای **درون‌حافظه‌ای** و **از راه دور**.

# ۲۹ — LINQ API — Enumerable و Queryable

## namespaceها و interfaceها

> [!quote] تعریف
> می‌توانیم برای کلاس‌هایی که **`IEnumerable<T>`** یا **`IQueryable<T>`** را پیاده‌سازی می‌کنند query LINQ بنویسیم. namespace **`System.Linq`** کلاس‌ها و interfaceهای لازم برای queryهای LINQ را شامل می‌شود.

queryهای LINQ از **متدهای extension** برای کلاس‌هایی که `IEnumerable` یا `IQueryable` را پیاده‌سازی می‌کنند استفاده می‌کنند. **`Enumerable`** و **`Queryable`** دو **کلاس static** هستند که آن متدهای extension را در خود دارند.

```text
IEnumerable<T>  ──►  Enumerable   (static class, in-memory, LINQ to Objects)
IQueryable<T>   ──►  Queryable    (static class, remote / provider, LINQ to Entities, LINQ to SQL…)
```

## خلاصه

> [!summary] ده خطی که ارزش حفظ کردن دارد
> - برای استفاده از LINQ، از namespace **`System.Linq`** استفاده کنید.
> - API LINQ شامل **دو کلاس static اصلی** است: **`Enumerable`** و **`Queryable`**.
> - کلاس static **`Enumerable`** شامل متدهای extension برای کلاس‌هایی است که interface **`IEnumerable<T>`** را پیاده‌سازی می‌کنند.
> - collectionهای **`IEnumerable<T>`** collectionهای **درون‌حافظه‌ای** هستند مثل `List`، `Dictionary`، `SortedList`، `Queue`، `HashSet`، `LinkedList`.
> - کلاس static **`Queryable`** شامل متدهای extension برای کلاس‌هایی است که interface **`IQueryable<T>`** را پیاده‌سازی می‌کنند.
> - **Providerهای query از راه دور** آن را پیاده‌سازی می‌کنند — مثلاً **LINQ to SQL**، **LINQ to Amazon**.

## Enumerable و LINQ

> [!quote] تعریف
> کلاس **`Enumerable`** شامل متدهای extension برای کلاس‌هایی است که interface **`IEnumerable<T>`** را پیاده‌سازی می‌کنند. مثلاً همهٔ کلاس‌های collection داخلی `IEnumerable<T>` را پیاده‌سازی می‌کنند، پس می‌توانیم queryهای LINQ بنویسیم تا داده را از collectionهای داخلی بازیابی کنیم.

```text
List<T>  Dictionary<,>  HashSet<T>  SortedList<,>  SortedDictionary<,>
SortedSet<T>  LinkedList<T>  Stack<T>  Queue<T>  any custom IEnumerable<T>
                 └────────────── all served by Enumerable ──────────────┘
```

## Queryable

> [!quote] تعریف
> کلاس **`Queryable`** شامل متدهای extension برای کلاس‌هایی است که interface **`IQueryable<T>`** را پیاده‌سازی می‌کنند. `IQueryable<T>` **قابلیت‌های query روی یک منبع دادهٔ مشخص** را فراهم می‌کند که نوع دادهٔ آن **معلوم** است. مثلاً API **Entity Framework**، `IQueryable<T>` را برای پشتیبانی از queryهای LINQ روی پایگاه‌های دادهٔ زیرین مثل **MS SQL Server** پیاده‌سازی می‌کند.

```text
IQueryable<T> ── translated by provider ──►  LINQ to SQL
                                             LINQ to LDAP
                                             PLINQ (ParallelQuery)
```

## Enumerable در برابر Queryable

| | `Enumerable` | `Queryable` |
| --- | ------------ | ----------- |
| ورودی | `IEnumerable<T>` | `IQueryable<T>` |
| کجا اجرا می‌شود | **درون حافظه** (client) | **در منبع** (server) |
| lambda | delegate کامپایل‌شده (`Func<T,…>`) | **درخت عبارت** (`Expression<Func<T,…>>`) |
| ترجمه | ندارد | provider آن را به SQL / LDAP / … تبدیل می‌کند |
| کاربرد معمول | `List<T>`، آرایه‌ها | `DbSet<T>` در EF Core، OData |

> [!danger] اشتباه کلاسیک — `AsEnumerable()` خیلی زود
> ```csharp
> // ❌ pulls the WHOLE table into memory, then filters on the client
> var result = db.Orders.AsEnumerable().Where(o => o.Total > 100).ToList();
>
> // ✅ filters in SQL, returns only the matching rows
> var result = db.Orders.Where(o => o.Total > 100).ToList();
> ```
> هر call که ماده‌ای (materialise) می‌کند (`ToList()`، `ToArray()`، `AsEnumerable()`، `AsAsyncEnumerable()`) ترکیب سمت server را **پایان می‌دهد**.

> [!tip] متدهای materialisation
> `ToList()` · `ToArray()` · `ToDictionary()` · `First()` / `FirstOrDefault()` · `Single()` / `SingleOrDefault()` · `Count()` · `Any()` · `Sum()` / `Min()` / `Max()` / `Average()`.

---

**قبلی:** [[28 - LINQ]] · **بعدی:** [[30 - Query Syntax and Method Syntax]]

#csharp/linq
