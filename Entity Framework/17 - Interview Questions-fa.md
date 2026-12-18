---
title: سؤالات مصاحبه
lang: fa
dir: rtl
chapter: 17
section: ضمیمه
tags:
  - entity-framework
  - ef-core
  - interview
  - questions
created: 2026-11-14
---

> [!abstract] فصل ۱۷ — ضمیمه
> پرسش‌وپاسخ‌های سبک مصاحبه که در پایان مطالب منبع جمع شده‌اند، هر کدام پاسخ داده‌شده و لینک‌شده به فصلی که آن را به‌تفصیل پوشش می‌دهد.

# ۱۷ — سؤالات مصاحبه

## چطور می‌توان queryهای LINQ را برای کارایی بهتر بهینه کرد؟

> [!question] پرسش
> چطور می‌توان queryهای LINQ را برای کارایی بهتر بهینه کرد؟

> [!success] پاسخ
> - استفاده از **deferred execution** برای پرهیز از ارزیابی‌های غیرلازم.
> - پرهیز از **enumerate چندباره** collectionها.
> - استفاده از **`ForEach`** به‌جای **`Select`** برای side-effectها.
> - استفاده از **`AsParallel()`** برای اجرای موازی query در سناریوهای **CPU-bound**.

برای مکانیزم `IEnumerable` / `IQueryable` که این بر آن تکیه دارد، [[16 - IQueryable vs IEnumerable]] را ببینید.

## `DbContext` در برابر `ObjectContext`

> [!question] تفاوت‌های `DbContext` و `ObjectContext` در Entity Framework چیست؟

> [!success] پاسخ
> `DbContext` یک **API ساده‌تر و مدرن‌تر** است که در **Entity Framework 4.1** معرفی شد، با هدف اینکه کار با EF شهودی‌تر باشد. `ObjectContext` بخشی از API **قدیمی‌تر** EF است: پیچیده‌تر، اما **کنترل و customization بیشتری** فراهم می‌کند. `DbContext` یک **wrapper دور `ObjectContext`** است، و بیشتر توسعه‌های جدید باید از `DbContext` استفاده کنند.

| | `ObjectContext` | `DbContext` |
| --- | --- | --- |
| از | EF 1 | EF 4.1 |
| سطح | سطح پایین | wrapper راحت |
| مجموعه‌ها | `ObjectSet<T>` | `DbSet<T>` |
| سبک API | EDMX / entity client | POCO + LINQ |
| توصیه‌شده | legacy | ✅ امروز |

## Lazy loading و تله‌هایش

> [!question] Entity Framework چطور lazy loading را مدیریت می‌کند، و تله‌های بالقوه‌اش چیست؟

> [!success] پاسخ
> Lazy loading **بارگذاری entityهای مرتبط را تا زمان دسترسی به آن‌ها در کد به تعویق می‌اندازد**. این می‌تواند به مسائل کارایی منجر شود اگر درست مدیریت نشود — مثل **«مسئلهٔ query مربوط به N+1»**، که در آن چندین query به دیتابیس فرستاده می‌شود، **یکی برای هر entity مرتبط**.

در [[15 - Querying and Loading]] پوشش داده شده.

## هدف `DbSet`

> [!question] هدف کلاس `DbSet` در Entity Framework چیست؟

> [!success] پاسخ
> `DbSet` نمایان‌گر یک **collection از entityها** است که می‌توانید از دیتابیس **query** کنید یا **تغییرات** را در آن **ذخیره** کنید. به‌عنوان یک **دروازه برای عملیات CRUD** در Entity Framework عمل می‌کند و SQL و ساختار دیتابیس زیرین را abstract می‌کند.

در [[03 - Create First App With EF]] پوشش داده شده.

## هم‌روندی

> [!question] Entity Framework چطور concurrency را مدیریت می‌کند، و چند استراتژی رایج برای حل تعارض‌های concurrency چیست؟

> [!success] پاسخ
> Entity Framework از **optimistic concurrency control** استفاده می‌کند: دیتابیس **قبل از ذخیرهٔ تغییرات** برای تعارض بررسی می‌شود. یک استراتژی رایج برای حل تعارض‌ها استفاده از ستون **`RowVersion`** است، که بررسی می‌شود تا مطمئن شود entity **از زمان بازیابی توسط کاربر دیگری تغییر نکرده است**.

در [[08 - Interceptors]] (`IsRowVersion`) و [[05 - Saving Data]] پوشش داده شده.

## استراتژی‌های inheritance

> [!question] Entity Framework چطور استراتژی‌های inheritance را پیاده می‌کند، و تفاوت TPH، TPT و TPC چیست؟

> [!success] پاسخ
> Entity Framework از سه استراتژی inheritance پشتیبانی می‌کند:
> - **`TPH`** (Table Per Hierarchy): همهٔ typeهای سلسله‌مراتب در **یک جدول** با **ستون discriminator** ذخیره می‌شوند.
> - **`TPT`** (Table Per Type): **هر type** در سلسله‌مراتب **جدول خودش** را دارد.
> - **`TPC`** (Table Per Concrete Class): هر type **concrete** در سلسله‌مراتب **جدول خودش** را دارد، بدون هیچ جدول کلاس پایهٔ مشترکی.

در [[11 - Inheritance Mapping - TPH and TPT]] پوشش داده شده.

## Cache کردن query

> [!question] Entity Framework چطور query caching را مدیریت می‌کند، و چطور می‌توانید رفتار cache را کنترل کنید؟

> [!success] پاسخ
> Entity Framework به‌طور پیش‌فرض **query planها** را cache می‌کند اما **نتایج query را نه**. cache کردن query plan کمک می‌کند از کامپایل دوبارهٔ queryها در اجراهای بعدی پرهیز شود. می‌توانید رفتار cache را با استفاده از **compiled queryها** یا تنظیم رفتار در **سطح application** کنترل کنید.

| Cache | چه چیزی ذخیره می‌شود | کنترل‌شونده توسط |
| ----- | -------------- | ------------- |
| **Query plan** | SQL کامپایل‌شده برای یک شکل مشخص از expression tree | شکل `IQueryable`، `EF.CompileQuery` |
| **Identity map** | یک نمونه به ازای هر کلید، به ازای هر context | lifetime context — ببینید [[04 - DbContext Lifetime]] |
| **Result cache** | *هیچ*، به‌طور پیش‌فرض | خودتان `IMemoryCache` اضافه کنید |

> [!warning] parameterize کنید — وگرنه cache plan را از دست می‌دهید
> `Where(s => s.Id == 1)` و `Where(s => s.Id == 2)` فقط وقتی یک plan را به اشتراک می‌گذارند که مقدار یک **parameter** باشد. SQL ساخته‌شده با الحاق رشته یا `EF.Constant` cache را می‌شکند و مداوم دوباره کامپایل می‌شود.

---

**قبلی:** [[16 - IQueryable vs IEnumerable]] · **فهرست:** [[00 - Index]] · **بعدی:** [[Style Snippet]]

#ef/appendix/interview
