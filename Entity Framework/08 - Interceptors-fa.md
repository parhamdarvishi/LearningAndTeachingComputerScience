---
title: Interceptorها
lang: fa
dir: rtl
chapter: 8
section: Modelling
tags:
  - entity-framework
  - ef-core
  - interceptors
  - extensibility
created: 2026-11-14
---

> [!abstract] فصل ۰۸ — Modelling
> یک **interceptor** همان **نقطهٔ extensibility رسمی** EF Core است: یک hook که به شما اجازه می‌دهد آنچه framework در آستانهٔ انجامش است را ببینید یا تغییر دهید — ذخیرهٔ یک تغییر، اجرای یک command، باز کردن یک اتصال — بدون subclass کردن context یا patch کردن provider.

# ۰۸ — Interceptorها

## چرا طراح آن را گذاشته است

> [!quote] از منبع (ترجمه‌شده)
> طراح framework یک `Interceptor` فراهم کرده — خودش یک **extensibility point** است. وجود دارد تا **اگر خواستید چیزی به سامانه اضافه کنید، آسان باشد**.

به بیان دیگر: EF Core یک جعبهٔ سیاه میان کد شما و دیتابیس است، و هر گام از آن جعبه یک درز دارد که می‌توانید در آن hook کنید.

| Interceptor | چه وقت فعال می‌شود | کاربرد معمول |
| ----------- | ------------ | ----------- |
| `SaveChangesInterceptor` | `SaveChanges` / `SaveChangesAsync` | ستون‌های audit، soft delete، اعتبارسنجی |
| `DbCommandInterceptor` | هر command مربوط به SQL | logging، زمان‌سنجی، retry، بازنویسی SQL |
| `DbConnectionInterceptor` | باز / بسته کردن اتصال | resiliency، telemetry |
| `DbTransactionInterceptor` | commit / rollback | distributed tracing |
| `ISaveChangesInterceptor` (async) | همان، به‌صورت async | نوشتن‌های audit غیربلاک‌کننده |

## یک save-changes interceptor

```csharp
public class AuditInterceptor : SaveChangesInterceptor
{
    public override InterceptionResult<int> SavingChanges(
        DbContextEventData eventData, InterceptionResult<int> result)
    {
        var context = eventData.Context!;
        var now     = DateTime.UtcNow;

        foreach (var entry in context.ChangeTracker.Entries<IAuditable>())
        {
            if (entry.State == EntityState.Added)
            {
                entry.Property(e => e.CreatedAt).CurrentValue = now;
                entry.Property(e => e.CreatedAt).IsModified = false;   // already set
            }

            if (entry.State == EntityState.Modified)
                entry.Property(e => e.UpdatedAt).CurrentValue = now;
        }

        return result;     // continue with the normal save
    }
}
```

```csharp
// register it while adding the DbContext
builder.Services.AddDbContext<AppDbContext>((sp, options) =>
    options.UseSqlServer(cs)
           .AddInterceptors(new AuditInterceptor()));
```

## Interceptor در برابر بقیهٔ راه‌ها

| تکنیک | SQL را می‌بیند؟ | entityها را می‌بیند؟ | دامنه |
| --------- | ------------- | ------------------ | ----- |
| **Interceptor** | ✅ | ✅ (save interceptorها) | کل context |
| override کردن `SaveChanges` در context | جزئی | ✅ | همان context |
| Fluent API / conventionها | ❌ | فقط model | model |
| Trigger در دیتابیس | ✅ (سمت سرور) | ❌ | جدول |
| Repository decorator | ❌ | ✅ | همان repository |

> [!tip] کاربردهای کلاسیک
> - **ستون‌های audit** — `CreatedAt`، `UpdatedAt`، `CreatedBy` (ببینید shadow propertyها در [[07 - Configuration in EF]]).
> - **Soft delete** — بازنویسی `Deleted` به `Modified` و تنظیم `IsDeleted = true`.
> - **Retry در optimistic-concurrency** — گرفتن `DbUpdateConcurrencyException` و یک‌بار retry.
> - **Logging queryهای کند** — زمان‌سنجی هر command در `ReaderExecuted`.

> [!warning] آن را سریع و بی‌عارضه نگه دارید
> interceptor **درون** pipeline ذخیره اجرا می‌شود. یک فراخوانی HTTP هم‌گام یا یک `SaveChanges()` دوم در آن‌جا dead-lock می‌کند یا بازگشتی می‌شود. برای I/O واقعی از overloadهای async استفاده کنید و هرگز از طریق همان context ذخیره نکنید.

## `rowversion` — همراه `IsRowVersion()`

> [!example] از منبع — یک `Author` با یک shadow concurrency token
> ```csharp
> OnModelCreating(ModelBuilder modelBuilder)
> {
>     modelBuilder.Entity<Author>()
>                 .Property<byte[]>("Version")
>                 .IsRowVersion();
> }
> ```

```text
   UPDATE Authors SET FirstName = @p0 WHERE AuthorId = @id AND Version = @oldVersion
   ├── 1 row  → success
   └── 0 rows → DbUpdateConcurrencyException  ("someone else changed the row")
```

> [!info] Change tracker + shadow property
> ستون `Version` توسط change tracker **خوانده و نوشته** می‌شود: پس از یک `UPDATE` موفق، SQL Server مقدار جدیدی تولید می‌کند و context آن را در shadow property ذخیره می‌کند، تا `UPDATE` بعدی با همان مقداری مقایسه کند که همین حالا گرفته است.

---

**قبلی:** [[07 - Configuration in EF]] · **فهرست:** [[00 - Index]] · **بعدی:** [[09 - Relations]]

#ef/modelling/interceptors
