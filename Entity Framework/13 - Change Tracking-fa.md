---
title: Change Tracking
lang: fa
dir: rtl
chapter: 13
section: Runtime
tags:
  - entity-framework
  - ef-core
  - change-tracking
  - entity-state
created: 2026-11-14
---

> [!abstract] فصل ۱۳ — Runtime
> درون هر `DbContext` یک **`ChangeTracker`** می‌نشیند. **state** هر entityای که context دیده را ثبت می‌کند — `Added`، `Modified`، `Deleted`، `Unchanged`، `Detached` — و همان state تعیین می‌کند `SaveChanges()` چه SQLای تولید کند.

# ۱۳ — Change Tracking

## `ChangeTracker`

> [!quote] از منبع
> `DbContext` در Entity Framework Core شامل property مربوط به **`ChangeTracker`** از نوع `ChangeTracker` است، که مسئول **track کردن state هر entity** بازیابی‌شده با نمونهٔ `DbContext` است.

> [!quote] از منبع — `context.Entry(x).State`
> state فعلی هر entity tracked از طریق **`context.Entry(x).State`** در دسترس است.

```csharp
var student = db.Students.Single(s => s.Id == 1);
Console.WriteLine(db.Entry(student).State);      // Unchanged

student.Name = "Sara";
Console.WriteLine(db.Entry(student).State);      // Modified (after DetectChanges)

db.Remove(student);
Console.WriteLine(db.Entry(student).State);      // Deleted
```

## پنج state

> [!quote] از منبع — stateها
> - **Added**
> - **Modified**
> - **Deleted**
> - **Unchanged**
> - **Detached**

```text
                       Add()                         Remove()
        ┌─────────────────────────────► Added ──────────────────────────┐
        │                                 │ SaveChanges → INSERT       │
        │                                 ▼                            ▼
   Detached ◄──── AsNoTracking /          Unchanged ──Remove()──► Deleted
   (no state)      new Entity()              ▲   │                  │
        │                                    │   │ modify property  │ SaveChanges
        │  Attach() / Update()               │   ▼                  ▼
        └────────────────────────────────► Modified ──SaveChanges──►  (row gone)
                                             │       → UPDATE
                                             └── SaveChanges ──► Unchanged
```

| State | Track می‌شود؟ | SQL هنگام `SaveChanges()` | چطور تولید می‌شود |
| ----- | -------- | ---------------------- | ------------------ |
| **Added** | ✅ | `INSERT` | `Add`، `AddRange`، یک entity تازه در یک گراف |
| **Modified** | ✅ | `UPDATE` (فقط ستون‌های تغییریافته) | تغییر property روی entity tracked، `Update` |
| **Deleted** | ✅ | `DELETE` | `Remove`، `RemoveRange` |
| **Unchanged** | ✅ | — | نتیجهٔ یک query، یا `Attach` |
| **Detached** | ❌ | — | `AsNoTracking()`، یک `new` ساده، یا context dispose‌شده |

## تشخیص چطور کار می‌کند

> [!info] Snapshot در برابر proxyها
> - **Snapshot tracking** (پیش‌فرض): `DetectChanges()` هر entity tracked را با مقادیر ثبت‌شده در زمان load مقایسه می‌کند. به‌طور خودکار پیش از `SaveChanges()` اجرا می‌شود — ستون‌های `Changed` از همان diff محاسبه می‌شوند.
> - **Proxyها** (`UseChangeTrackingProxies`): propertyها virtual هستند و هر setter فوراً tracker را مطلع می‌کند — برای گراف‌های خیلی بزرگ کم‌هزینه‌تر.

```csharp
// what is on the change tracker right now
var entries = db.ChangeTracker.Entries()
                .Select(e => new { e.Entity.GetType().Name, e.State })
                .ToList();

// ask for a specific view
var modified = db.ChangeTracker.Entries()
                 .Where(e => e.State == EntityState.Modified)
                 .ToList();
```

## نکته‌های کارایی

> [!tip] `AsNoTracking()` برای queryهای read-only
> Tracking دو نسخه از هر entity ذخیره می‌کند (اصلی + فعلی). خواندن ۱۰۰٬۰۰۰ سطری که هرگز تغییرشان نمی‌دهید تقریباً دو برابر حافظه می‌خواهد. برای endpointهای read-only:
>
> ```csharp
> var list = await db.Students.AsNoTracking().ToListAsync();
> ```

| تکنیک | اثر |
| --------- | ------ |
| `AsNoTracking()` | بدون snapshot، بدون identity map — سریع‌ترین |
| `AsNoTrackingWithIdentityResolution()` | حذف تکراری‌ها اما بدون tracking |
| `QueryTrackingBehavior.NoTracking` در سطح global | پیش‌فرض برای appهای read-heavy |
| `ChangeTracker.Clear()` | همه را detach کن (حلقه‌های batch) |
| `AutoDetectChangesEnabled = false` | فقط `DetectChanges()` دستی |

> [!warning] identity map یک تله برای contextهای بلندعمرت است
> یک context tracked برای همان کلید **همان نمونه** را برمی‌گرداند، و دادهٔ تازه‌تر دیتابیس را **نادیده می‌گیرد**. query دوباره روی `Id = 1` بعد از اینکه process دیگری سطر را به‌روز کرده، مقادیر *قدیمی* را از حافظه به شما می‌دهد. این دلیل واقعی آن است که `DbContext` باید **scoped** باشد (ببینید [[04 - DbContext Lifetime]]).

---

**قبلی:** [[12 - Keys, Views and Hierarchies]] · **فهرست:** [[00 - Index]] · **بعدی:** [[14 - Migrations]]

#ef/runtime/change-tracking
