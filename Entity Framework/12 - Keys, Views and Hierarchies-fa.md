---
title: کلیدها، Viewها و سلسله‌مراتب
lang: fa
dir: rtl
chapter: 12
section: Relationshipها
tags:
  - entity-framework
  - ef-core
  - keys
  - views
  - relationships
created: 2026-11-14
---

> [!abstract] فصل ۱۲ — Relationshipها
> سه باقی‌مانده که در الگوهای کلاسیک جا نمی‌شوند: **composite keyها** (فقط Fluent API)، **database viewها** که به‌شکل entityهای read-only با `HasNoKey()` نگاشت می‌شوند، و relationshipهای **hierarchical** خودارجاع.

# ۱۲ — کلیدها، Viewها و سلسله‌مراتب

## Composite keyها

> [!quote] از منبع
> Entity Framework **از composite keyها با `DataAnnotations` پشتیبانی نمی‌کند**. به‌جایش، باید composite keyها را با **Fluent API** در متد `OnModelCreating` کلاس `DbContext` پیکربندی کنید.

```csharp
public class Enrollment
{
    public int StudentId { get; set; }
    public int CourseId  { get; set; }
    public int Grade     { get; set; }
}

protected override void OnModelCreating(ModelBuilder modelBuilder)
{
    modelBuilder.Entity<Enrollment>()
                .HasKey(e => new { e.StudentId, e.CourseId });   // composite PK
}
```

> [!info] composite keyها اثرات زنجیره‌ای دارند
> - foreign key از یک entity دیگر باید **کل tuple باشد**:
>   `.HasForeignKey(x => new { x.StudentId, x.CourseId })`.
> - دیگر `Find(1)` کار نمی‌کند — باید `Find(studentId, courseId)` صدا بزنید.
> - ترتیب درج در `SaveChanges()` از **ترتیب کلید پیکربندی‌شده** تبعیت می‌کند، نه ترتیب اعلان در C#.

| تلاش | نتیجه |
| ------- | ------ |
| `[Key]` روی دو property | ❌ `InvalidOperationException` (annotationها از composite key پشتیبانی نمی‌کنند) |
| `HasKey(e => new { e.A, e.B })` | ✅ |
| `HasAlternateKey(e => new { e.A, e.B })` | ✅ قید unique، PK دست‌نخورده |

## Database viewها با Entity Framework

> [!quote] از منبع
> Entity Framework می‌تواند **database viewها را به entityها نگاشت کند** با رفتار با view به‌شکل یک **جدول read-only**. می‌توانید از **`HasNoKey()`** در Fluent API استفاده کنید تا view را پیکربندی کنید، چون viewها معمولاً primary key ندارند.

```csharp
public class OrderSummary
{
    public int     CustomerId { get; set; }
    public string  Name       { get; set; } = "";
    public decimal Total      { get; set; }
}

protected override void OnModelCreating(ModelBuilder modelBuilder)
{
    modelBuilder.Entity<OrderSummary>(entity =>
    {
        entity.HasNoKey();                       // mandatory for a view
        entity.ToView("vw_OrderSummary");        // mapped to the SQL view
    });
}

var summaries = db.Set<OrderSummary>().AsNoTracking().ToList();
```

> [!warning] یک entity بدون کلید قابل ذخیره نیست
> `HasNoKey()` typeای تولید می‌کند که فقط می‌توانید **query** کنید. `Add` / `Update` / `Delete` exception می‌دهند، و `SaveChanges()` آن را نادیده می‌گیرد. اگر نیاز به نوشتن دارید، به یک جدول واقعی نگاشت کنید.

| قابلیت | Table entity | View entity |
| ------- | ------------ | ----------- |
| کلید | لازم | `HasNoKey()` |
| خواندن | ✅ | ✅ |
| نوشتن | ✅ | ❌ |
| Migrationها می‌سازندش | ✅ | ❌ (view باید وجود داشته باشد) |
| به‌طور پیش‌فرض track می‌شود | ✅ | ✅ — از `AsNoTracking()` استفاده کنید |

## Relationshipهای hierarchical

> [!quote] از منبع
> یک relationship از نوع **hierarchical** یک relationship **خودارجاع** است — سطری به سطر دیگری **در همان جدول** اشاره می‌کند.

```text
   Employees
   ┌────┬──────────┬───────────────┐
   │ Id │ Name     │ ManagerId (FK)│
   ├────┼──────────┼───────────────┤
   │  1 │ Sara     │ NULL          │  ← root
   │  2 │ John     │ 1             │  ┐
   │  3 │ Mary     │ 1             │  ├─ children of Sara
   │  4 │ Dave     │ 3             │  ┘  ← grandchild
   └────┴──────────┴───────────────┘
```

```csharp
public class Employee
{
    public int Id { get; set; }
    public string Name { get; set; } = "";

    public int? ManagerId { get; set; }            // NULL for the root
    public Employee? Manager { get; set; }         // parent
    public List<Employee> Reports { get; set; } = new();   // children
}

modelBuilder.Entity<Employee>()
    .HasOne(e => e.Manager)
    .WithMany(e => e.Reports)
    .HasForeignKey(e => e.ManagerId)
    .OnDelete(DeleteBehavior.Restrict);            // SQL Server: no cascade on self-reference
```

> [!tip] گرفتن یک درخت کامل
> SQL Server در واژگان EF `WITH RECURSIVE` ندارد. دو گزینهٔ عملی: **`Include` کردن سطح اول** و واگذار کردن بقیه به lazy/explicit loading، یا افزودن یک **CTE بازگشتی** به‌شکل view بدون کلید و query کردن آن.

> [!warning] حذف‌های آبشاری خودارجاع
> `DeleteBehavior.Cascade` روی یک self-reference باعث می‌شود SQL Server migration را رد کند (*«may cause cycles or multiple cascade paths»*). از `Restrict` / `NoAction` استفاده کنید و فرزندان را خودتان از پایین به بالا حذف کنید.

---

**قبلی:** [[11 - Inheritance Mapping - TPH and TPT]] · **فهرست:** [[00 - Index]] · **بعدی:** [[13 - Change Tracking]]

#ef/relationships/keys-views-hierarchies
