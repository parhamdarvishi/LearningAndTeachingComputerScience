---
title: Component در برابر Code
lang: fa
dir: rtl
chapter: 7
section: Componentها
tags:
  - c4-model
  - component
  - code
  - programming-languages
created: 2026-11-15
---

> [!abstract] فصل ۷ — Componentها
> یک component **یک level از abstraction بالاتر از بلوک‌های ساختمانی سطح code** در هر زبانی است که استفاده می‌کنید. اینکه یک component *از چه چیزی ساخته شده* به **paradigm برنامه‌نویسی** بستگی دارد.

# ۷ — Component در برابر Code

> [!quote] عیناً
> یک component راهی است برای **یک پله بالا رفتن از abstraction** نسبت به بلوک‌های ساختمانی سطح code که در زبان برنامه‌نویسی مورد استفاده‌تان دارید.

## نگاشت به ازای هر paradigm

| Paradigm | زبان‌ها | یک component از چه چیزی ساخته می‌شود |
| -------- | --------- | --------------------------- |
| **Object-oriented** | Java، C#، C++ و غیره | یک component از **classها و interfaceها** ساخته می‌شود. |
| **Procedural** | C و غیره | یک component می‌تواند از **تعدادی فایل C در یک directory مشخص** ساخته شده باشد. |
| **JavaScript** | JavaScript | یک component می‌تواند یک **JavaScript module** باشد که از **تعدادی object و function** ساخته شده است. |
| **Functional** | F#، Haskell و غیره | یک component می‌تواند یک **module** باشد (مفهومی که زبان‌هایی مثل F# و Haskell پشتیبانی می‌کنند)، که یک **گروه‌بندی منطقی از functionها، typeها و غیره** است. |

## یک ایده، چهار شکل

```text
               COMPONENT  "Accounts"
    ┌───────────────────────────────────────────────┐
    │  OOP       ─►  IAccountsService + AccountsService
    │                  + Account + IAccountRepository
    │  C         ─►  src/accounts/*.c  (*.h)
    │  JS        ─►  import * as accounts from "./accounts"
    │  F#        ─►  module Accounts
    └───────────────────────────────────────────────┘
             ▼
           CODE   (classes, interfaces, enums,
                   functions, objects, files…)
```

> [!info] نکتهٔ ثابت
> **واژه** برای code element با زبان عوض می‌شود؛ **level** عوض نمی‌شود. یک component همیشه «یک گام zoom پایین‌تر از container، یک گام zoom بالاتر از symbolهای فردی که می‌نویسید» است.

> [!tip] چرا این برای reviewها مهم است
> در یک **architecture review** شما دربارهٔ componentها بحث می‌کنید، نه دربارهٔ فایل‌ها. هیچ‌کس اهمیت نمی‌دهد که `AccountsService.cs` در `Services/` است یا `Accounts/` — چیزی که مهم است این است که آیا «Accounts» allowed است مستقیم با «Payments» حرف بزند یا فقط از طریق یک interface.

> [!warning] اجازه ندهید ساختار پوشه‌ها تصمیم بگیرد
> وسوسه‌انگیز است که بگوییم «یک folder = یک component». این کار تصادفاً **solution layout** شما را به **architecture** شما تبدیل می‌کند. Layout یک دغدغهٔ packaging orthogonal است (ببینید [[06 - Component]])؛ مرز component دربارهٔ **مسئولیت و interface** است.

> [!info] بعدی
> آخرین و عمیق‌ترین سطح → [[08 - Code]].

---

**قبلی:** [[06 - Component]] · **فهرست:** [[00 - Index]] · **بعدی:** [[08 - Code]]

#c4-model/component-code
