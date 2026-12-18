---
title: ذخیرهٔ Value Objectها در پایگاه داده
lang: fa
dir: rtl
chapter: 8
section: لایهٔ Domain
tags:
  - clean-architecture
  - value-object
  - owned-types
  - persistence
  - ef-core
created: 2026-11-14
---

> [!abstract] فصل ۸ — لایهٔ Domain
> طراحی وسوسه‌انگیز — یک جدول `Address` با `Id` مخصوص خودش — **دو قاعدهٔ** Value Objectها را **می‌شکند**. طراحی درست، Value Object را **در مالکیت** entity خودش نگه می‌دارد و آن را به‌شکل یک **Owned Type** در EF Core map می‌کند.

# ۸ — ذخیرهٔ Value Objectها در پایگاه داده

## طراحی وسوسه‌انگیز (و اشتباه)

> [!danger] دو اشکال عمده
> چنین طراحی، هرچند از **دیدگاه پایگاه داده معتبر** به نظر می‌رسد، **دو اشکال عمده** دارد:
>
> **۱. مسئلهٔ `Id`.** جدول آدرس یک **`Id` جداگانه** دارد — که یعنی برای کار صحیح این جدول، باید یک فیلد `Id` معرفی کنیم. این به نوبهٔ خود یعنی به کلاس `Address` یک **هویت** مشخص می‌دهیم، و آن **تعریف Value Object را نقض می‌کند**.
>
> **۲. مسئلهٔ طول عمر.** با این راه‌حل می‌توانیم به‌طور بالقوه **Value Objectها را از entityها جدا کنیم**: ردیف `Address` اکنون می‌تواند **به‌تنهایی زندگی کند**، چون می‌توانیم یک ردیف `Person` را از پایگاه داده حذف کنیم **بدون حذف ردیف آدرس مربوطه**. این قاعدهٔ دیگری را نقض می‌کند که می‌گوید **طول عمر Value Objectها باید کاملاً به طول عمر entityهای مالک‌شان گره بخورد**.

```text
   ❌ Separate table (wrong)                ✅ Owned columns (right)
   ─────────────────────────               ─────────────────────────────
   Person                Address            Person
   ──────────────        ─────────────      ──────────────────────────────────
   Id  | Name            Id | City | ...    Id | Name | City | Street | Postal
   1   | Ann              7 | Berlin         1 | Ann  | Berlin | Hauptstr. | 10115
```

## طراحی درست — owned typeها

> [!important] قاعده
> یک Value Object **در مالکیت** entity خودش است: بدون `Id`، بدون جدول جداگانه، و طول عمرش دقیقاً طول عمر مالک است.

> [!example] Map کردن در لایهٔ **Infrastructure** (نه در Domain)
> ```csharp
> // Domain — pure, no persistence attributes
> public sealed class Customer
> {
>     public Guid Id { get; private set; }
>     public Address Address { get; private set; } = default!;
> }
>
> // Infrastructure/Persistence/Configurations/CustomerConfiguration.cs
> public sealed class CustomerConfiguration : IEntityTypeConfiguration<Customer>
> {
>     public void Configure(EntityTypeBuilder<Customer> builder)
>     {
>         builder.HasKey(c => c.Id);
>
>         builder.OwnsOne(c => c.Address, a =>
>         {
>             a.Property(x => x.City).HasColumnName("City").HasMaxLength(100).IsRequired();
>             a.Property(x => x.Street).HasColumnName("Street").HasMaxLength(200).IsRequired();
>             a.Property(x => x.Number).HasColumnName("StreetNumber").IsRequired();
>             a.Property(x => x.PostalCode).HasColumnName("PostalCode").HasMaxLength(20).IsRequired();
>         });
>     }
> }
> ```

| رویکرد | `Id` دارد | جدول جداگانه | طول عمر گره‌خورده به entity | درست؟ |
| -------- | :------: | :------------: | :---------------------: | :------: |
| جدول جداگانهٔ `Address` | ❌ بله | ❌ بله | ❌ نه | ❌ |
| **Owned type، همان جدول** | ✅ نه | ✅ نه | ✅ بله | ✅ |
| Owned type، جدول جداگانه (`ToTable`) | ✅ نه | ⚠️ بله | ✅ بله | ✅ |

> [!tip] map کجا زندگی می‌کند
> در Clean Architecture map کردن یک دغدغهٔ **Infrastructure** است ([[14 - Infrastructure Layer]]): کلاس Domain عاری از `[Column]`، `[Key]` و `DbContext` می‌ماند. جزئیات EF Core در *[[10 - Owned Types and Table Splitting]]* است.

> [!info] مطالب مرتبط DDD
> *[[36 - Storing Value Objects in DB]]*.

---

**قبلی:** [[07 - Value Objects]] · **فهرست:** [[00 - Index]] · **بعدی:** [[09 - Aggregate]]

#clean-architecture/domain-layer
