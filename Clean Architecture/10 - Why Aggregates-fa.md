---
title: چرا Aggregateها
lang: fa
dir: rtl
chapter: 10
section: Aggregateها
tags:
  - clean-architecture
  - aggregate
  - consistency
  - coupling
  - concurrency
created: 2026-11-14
---

> [!abstract] فصل ۱۰ — Aggregateها
> Aggregateها وجود دارند تا **invariantها را اتمیک سازگار نگه دارند**، **coupling را با پنهان کردن جزئیات درونی کم کنند**، **concurrency را قابل مدیریت کنند**، و برای repositoryها و domain eventها **جاهای روشن** بدهند.

# ۱۰ — چرا Aggregateها

## چهار دلیل

> [!important] چرا Aggregate؟
> - invariantها را **اتمیک** (درون یک تراکنش واحد) سازگار نگه دارید.
> - coupling را با پنهان کردن جزئیات درونی پشت root کم کنید.
> - concurrency را قابل مدیریت کنید (hotspotهای نوشتن کوچک‌تر).
> - جاهای روشنی برای repositoryها و domain eventها بدهید.

| دلیل | بدون aggregate | با aggregate |
| ------ | ------------------ | --------------- |
| **Invariantهای اتمیک** | قوانین در سرویس‌ها چک می‌شوند، نیمه‌اعمال می‌شوند | root آن‌ها را قبل از commit تراکنش چک می‌کند |
| **Coupling** | هر کدی می‌تواند به هر object درونی دست بزند | فقط متدهای عمومی root state را تغییر می‌دهند |
| **Concurrency** | قفل کردن یک جدول کامل یا یک گراف object بزرگ | قفل کردن یک aggregate کوچک = یک hotspot نوشتن کوچک |
| **Repositoryها** | یک repository برای هر جدول | یک repository **برای هر aggregate root** |
| **Eventها** | eventها «جایی» raise می‌شوند | root رویدادهای خوشهٔ خودش را raise می‌کند |

## در Clean Architecture چطور بازی می‌شود

> [!info] هر دلیل به یک لایه map می‌شود
> - **Invariantهای اتمیک** → **Domain** ([[05 - Domain Layer]]): متدهای root قبل از اینکه وضعیت نامعتبر وجود داشته باشد `DomainException` می‌دهند.
> - **Coupling** → **Domain** به‌جای لیست‌های قابل تغییر، `IReadOnlyCollection<…>` را expose می‌کند.
> - **Concurrency** → **Infrastructure** ([[14 - Infrastructure Layer]]): EF Core یک concurrency token از نوع rowversion / `xmin` روی aggregate root اضافه می‌کند.
> - **Repositoryها** → **Application**، `IOrderRepository` را اعلام می‌کند؛ **یکی برای هر aggregate root**، هرگز یکی برای هر entity.
> - **Domain eventها** → روی root جمع می‌شوند، توسط **Infrastructure** پس از commit تراکنش dispatch می‌شوند.

> [!example] یک repository برای هر aggregate root
> ```csharp
> // Application/Common/Interfaces/IOrderRepository.cs
> public interface IOrderRepository                 // Order = aggregate root
> {
>     Task<Order?> GetAsync(Guid id, CancellationToken ct);
>     Task AddAsync(Order order, CancellationToken ct);
> }
>
> // There is NO IOrderLineRepository — OrderLine is reachable only through Order.
> ```

> [!tip] قاعدهٔ اندازه
> **کوچک زیباست.** یک aggregate بزرگ یعنی یک تراکنش بزرگ، قفل بیشتر و رقابت بیشتر. آن را بشکنید و قطعات را با **domain eventها** وصل کنید → [[11 - Golden Rules]].

> [!info] مطالب مرتبط DDD
> *[[39 - Why Aggregates]]* و *[[40 - Communication between Aggregates]]*.

---

**قبلی:** [[09 - Aggregate]] · **فهرست:** [[00 - Index]] · **بعدی:** [[11 - Golden Rules]]

#clean-architecture/aggregates
