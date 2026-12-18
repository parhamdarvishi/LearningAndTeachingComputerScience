---
title: انواع Dependency Injection
lang: fa
dir: rtl
chapter: 4
section: Coupling و انواع Injection
tags:
  - dependency-injection
  - constructor-injection
  - property-injection
  - method-injection
  - setter-injection
created: 2026-11-15
---

> [!abstract] فصل ۴ — Coupling و انواع Injection
> **سه** نوع dependency injection وجود دارد، و تنها در **دری** که injector استفاده می‌کند فرق دارند: **constructor**، یک **property** عمومی (setter)، یا یک **متد** عمومی. constructor injection پیش‌فرض ASP.NET Core است.

# ۴ — انواع Dependency Injection

## دسته‌بندی

<!-- Start of picture text (reconstructed) -->
```text
   Types of DI
   ├── Constructor Injection    → through the client class constructor
   ├── Property Injection       → through a public property  (a.k.a. Setter Injection)
   └── Method Injection         → through a public method
```
<!-- End of picture text -->

## ۱. Constructor Injection

> [!quote] تعریف
> **Constructor:** وقتی Injector شیء وابستگی (یعنی Service Object) را **از طریق constructor کلاس Client** به کلاس Client تزریق می‌کند، به آن Constructor Dependency Injection می‌گویند.

> [!example] کد
> ```csharp
> public class ReportService
> {
>     private readonly IReportRepository _repository;
>     private readonly IClock _clock;
>
>     public ReportService(IReportRepository repository, IClock clock)   // ← the door
>     {
>         _repository = repository;
>         _clock = clock;
>     }
> }
> ```
> ```csharp
> // the injector = the built-in container
> builder.Services.AddScoped<IReportRepository, ReportRepository>();
> builder.Services.AddSingleton<IClock, SystemClock>();
> builder.Services.AddScoped<ReportService>();
> ```

> [!success] چرا پیش‌فرض توصیه‌شده است
> - وابستگی **الزامی** است — object نمی‌تواند در وضعیت نامعتبر وجود داشته باشد.
> - fieldها می‌توانند `readonly` باشند، پس بعداً قابل تخصیص مجدد نیستند.
> - وابستگی‌ها در **API عمومی** کلاس **دیده می‌شوند**.
> - تنها شکلی است که container داخلی ASP.NET Core **به‌طور پیش‌فرض** پشتیبانی می‌کند.

## ۲. Property Injection (معروف به Setter Injection)

> [!quote] تعریف
> **Property:** وقتی Injector شیء وابستگی (یعنی Service Object) را **از طریق property عمومی** کلاس Client به کلاس Client تزریق می‌کند، به آن Property Dependency Injection می‌گویند. *به این Setter Injection هم می‌گویند.*

> [!example] کد
> ```csharp
> public class ReportService
> {
>     public IReportRepository Repository { get; set; } = default!;   // ← the door
> }
> ```

> [!warning] چه وقت قابل قبول است — و چه وقت نه
> - ✅ وابستگی‌های **اختیاری**، یا وابستگی‌هایی که باید پس از ساخت تنظیم شوند (property injection برای *view modelها*، *middleware* و برخی frameworkها معمول است).
> - ❌ آن را برای وابستگی‌های الزامی به کار نبرید: object می‌تواند پیش از تنظیم property استفاده شود و `NullReferenceException` خیلی دور از علت ظاهر می‌شود.
> - ⚠️ container داخلی propertyها را به‌طور خودکار پر **نمی‌کند** — به یک container ثالث (مثل `PropertiesAutowired` در Autofac) نیاز دارید.

## ۳. Method Injection

> [!quote] تعریف
> **Method:** وقتی Injector شیء وابستگی (یعنی Service Object) را **از طریق یک متد عمومی** کلاس Client به کلاس Client تزریق می‌کند، به آن Method Dependency Injection می‌گویند.

> [!example] کد
> ```csharp
> public class ReportService
> {
>     public void Generate(ExportOptions options, IReportRenderer renderer)   // ← the door
>     {
>         renderer.Render(options);
>     }
> }
> ```

> [!tip] مثال کلاسیک: actionهای controller
> یک **پارامتر action** در ASP.NET Core، method injection انجام‌شده توسط framework است — پارامتر *بخشی از گراف constructor* client نیست:
> ```csharp
> [HttpGet("{id:guid}")]
> public IActionResult Get(Guid id, [FromServices] IReportCache cache) =>
>     Ok(cache.GetOrLoad(id));
> ```
> نسخهٔ keyed آن `[FromKeyedServices("small")]` همان مکانیزم است — ببینید [[09 - Keyed Services]].

## کنار هم

| جنبه | Constructor | Property (setter) | Method |
| ------ | ----------- | ----------------- | ------ |
| در | constructor | یک property عمومی | یک پارامتر متد عمومی |
| وابستگی الزامی است | ✅ کامپایلر اجرا می‌کند | ❌ به‌طور ماهوی اختیاری | ⚠️ به ازای هر فراخوانی |
| می‌تواند `readonly` باشد | ✅ | ❌ | — |
| object می‌تواند نیمه‌آماده ساخته شود | ❌ | ✅ *(یک ریسک)* | ✅ *(یک ریسک)* |
| پشتیبانی توسط container داخلی | ✅ **به‌طور پیش‌فرض** | ❌ *(نیازمند container ثالث)* | ⚠️ از طریق `[FromServices]` |
| lifetime وابستگی | کل عمر object | از لحظهٔ تنظیم | مدت فراخوانی |
| کاربرد معمول | سرویس‌ها، repositoryها، handlerها | همکاران اختیاری / late-bound | context هر درخواست، پارامترهای action |

> [!important] قاعدهٔ تصمیم
> **الزامی و در زمان ساخت معلوم → constructor.** **اختیاری و بعداً قابل جایگزینی → property.** **فقط برای یک عملیات لازم → method.**

> [!warning] فهرست منبع bulletهای موازی را جابه‌جا کرده
> bulletهای اصلی *Method* را با تعریف *property* و *Property* را با تعریف *method* جفت می‌کنند. جدول بالا از تعریف‌های **متعارف** استفاده می‌کند، که همان‌هایی هستند که بقیهٔ این مطالب (و خود ASP.NET Core) دنبال می‌کنند.

> [!info] بعدی
> DI به‌شکلی که در ASP.NET Core ساخته شده: [[05 - DI in ASP.NET Core]].

---

**قبلی:** [[03 - Tight Coupling and the DI Design Pattern]] · **فهرست:** [[00 - Index]] · **بعدی:** [[05 - DI in ASP.NET Core]]

#dependency-injection/injection-types
