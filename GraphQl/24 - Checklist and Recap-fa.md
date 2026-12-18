---
title: چک‌لیست و Recap
lang: fa
dir: rtl
chapter: 24
section: Recap
tags:
  - graphql
  - recap
  - checklist
created: 2026-11-15
---

> [!abstract] فصل ۲۴ — Recap
> کل پوشه در یک صفحه: **مدل ذهنی**، **تصمیم‌ها**، و
> **چک‌لیست**ی که پیش از ship باید اجرا کنید.

# ۲۴ — چک‌لیست و Recap

## مدل ذهنی در چهار خط

1. **Schema** = قرارداد — typeها و فیلدها، بدون داده.
2. **Operation** = `query` (خواندن)، `mutation` (نوشتن)، `subscription` (زنده).
3. **Selection set** = *دقیقاً* فیلدهایی که client می‌خواهد.
4. **Resolver** = کدی که هر مقدار را تولید می‌کند.

## نقشهٔ فصل‌ها

| # | یادداشت | ایدهٔ اصلی |
| :-: | ---- | --------- |
| 01 | [[01 - What is GraphQL]] | یک query language **و** یک runtime |
| 02 | [[02 - REST vs GraphQL]] | یک endpoint، یک call، شکل تعریف‌شده توسط client |
| 03 | [[03 - GraphQL Versions]] | پایداری به ازای هر feature؛ deprecate کن، version نده |
| 04 | [[04 - Anatomy of a GraphQL Server]] | schema + entry point |
| 05 | [[05 - Schema Definition Language]] | SDL زبان مشترک قرارداد است |
| 06 | [[06 - Data Types]] | `!` در GraphQL در برابر `?` در C# |
| 07 | [[07 - Lists and Non-Null Types]] | چهار قرارداد لیست |
| 08 | [[08 - Anatomy of a GraphQL Operation]] | selection set → شکل پاسخ |
| 09 | [[09 - Dotnet GraphQL Frameworks]] | Hot Chocolate در برابر GraphQL.NET |
| 10 | [[10 - Packages and Project Setup]] | سه بسته + دو خط |
| 11 | [[11 - Build a GraphQL Server Type]] | annotation / code-first / schema-first |
| 12 | [[12 - Sample Get Data]] | اولین query، اولین پاسخ |
| 13 | [[13 - Aliases]] | همان فیلد، آرگومان‌های متفاوت |
| 14 | [[14 - Fragmentation]] | selection setهای قابل‌استفادهٔ مجدد |
| 15 | [[15 - Variables]] | ورودی‌های typed و injection-safe |
| 16 | [[16 - Mutation]] | نوشتن‌ها، فیلدهای سطح بالای سری |
| 17 | [[17 - Filter and Sort]] | `where:` / `order:` که به SQL push می‌شوند |
| 18 | [[18 - Query in GraphQL]] | filter + sort + page + project |
| 19 | [[19 - Concatenate and Group By]] | به یک فیلد صریح نیاز دارد |
| 20 | [[20 - Types in GraphQL]] | کاتالوگ type + `Query` |
| 21 | [[21 - Voyager]] | schema به‌شکل یک گراف |
| 22 | [[22 - Better Documentation]] | descriptionها همان documentation هستند |
| 23 | [[23 - Accessing a Specific Field]] | authorization به ازای هر فیلد |

## تصمیم‌های طراحی که مهم‌اند

| تصمیم | پیش‌فرض امن |
| -------- | ------------ |
| **Frameworkها** | Hot Chocolate |
| **سبک schema** | annotation-based، code-first برای نام‌گذاری/shape |
| **نام‌گذاری فیلد** | `camelCase` (خودکار) |
| **Nullability** | `!` فقط وقتی تا ابد تضمین‌شده است |
| **لیست‌ها** | `[User!]!` وقتی سطرها هرگز null نیستند |
| **ورودی‌ها** | **variableها**، هرگز string interpolation |
| **دسترسی داده** | **`IQueryable`** برگردانید، نه `IEnumerable` |
| **صفحه‌بندی** | `[UsePaging]` + حداکثر اندازهٔ صفحه |
| **Authorization** | به ازای هر فیلد، به‌طور پیش‌فرض رد کن |

## چک‌لیست پیش از production

> [!todo] پیش از ship
> - [ ] **Paging** روی هر فیلد لیست (`[UsePaging]`، `maxPageSize`)
> - [ ] **حداکثر depth** و **حداکثر complexity** پیکربندی‌شده
> - [ ] **Timeout** و `CancellationToken` که به resolverها جاری می‌شود
> - [ ] **Authorization** روی هر mutation و هر فیلد حساس
> - [ ] **Introspection غیرفعال** (یا محدود) در production
> - [ ] **Banana Cake Pop / Voyager** فقط در development
> - [ ] **Persisted queryها** (یا یک allow-list) به‌جای queryهای آزاد
> - [ ] **Descriptionها** روی هر فیلد عمومی
> - [ ] **مدیریت `errors`** در client — هرگز به `200 OK` اعتماد نکن
> - [ ] **N+1** حذف‌شده (DataLoader / `[UseProjection]`)

## سه جمله برای به‌خاطر سپردن

> [!success] اگر همه چیز را فراموش کردید
> 1. **Schema همان قرارداد است** — گراف را طراحی کنید، نه endpointها را.
> 2. **client شکل را می‌فرستد؛ server داده را می‌فرستد.**
> 3. **یک endpoint یعنی authorization در resolverها زندگی می‌کند** — نه در URL.

---

**قبلی:** [[23 - Accessing a Specific Field]] · **فهرست:** [[00 - Index]] · **بعدی:** [[25 - Style Snippet]]

#graphql/recap
