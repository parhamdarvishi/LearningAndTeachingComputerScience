---
title: الگوی CQRS
lang: fa
dir: rtl
chapter: 53
section: Architecture
tags:
  - rest-api
  - aspnet-core
  - cqrs
  - architecture
created: 2026-12-19
---

> [!abstract] فصل ۵۳ — Architecture
> **CQRS** — جداسازی مدل نوشتن از مدل خواندن.

# ۵۳ — الگوی CQRS

## تعریف

> **CQRS** کوته‌نوشت **Command and Query Responsibility Segregation** است و برای **جداسازی خواندن‌ها (queryها) و نوشتن‌ها (commandها)** استفاده می‌شود.

```text
                 ┌──────────────┐
   Commands ────►│ Write model  │────► Write DB (normalized, invariants)
   (POST/PUT)    └──────────────┘
                 ┌──────────────┐
   Queries  ────►│ Read model   │────► Read DB / projection (denormalized)
   (GET)         └──────────────┘
```

## Command در برابر Query

| جنبه | Command | Query |
| ------ | ------- | ----- |
| فعل | `POST` `PUT` `PATCH` `DELETE` | `GET` |
| قصد | تغییر state | برگرداندن داده |
| برمی‌گرداند | `201`، `204`، یک id، یا `Result` | DTO/projection |
| side effect | ✅ بله | ❌ هیچ (idempotent) |
| validation | business invariantها | فیلترها / paging |

## مزیت‌ها

| مزیت | توضیح |
| ------- | ----------- |
| **مدل‌های متمرکز** | مدل نوشتن invariantها را اعمال می‌کند؛ مدل خواندن queryها را بهینه می‌کند |
| **Scalability** | storeهای خواندن و نوشتن می‌توانند مستقل scale شوند |
| **handlerهای ساده‌تر** | یک کلاس به‌ازای هر use case به‌جای یک god-service |
| **Testability** | هر handler یک دلیل برای تغییر دارد |

## هزینه‌ها

> [!warning] CQRS رایگان نیست
> - کلاس‌های بیشتر و indirection بیشتر
> - eventual consistency اگر storeهای جدا استفاده شوند
> - تکرار بین DTOهای خواندن و نوشتن
> برای APIهای CRUD کوچک، serviceهای ساده معمولاً بهترند. CQRS را **به‌ازای هر bounded context** اعمال کنید، نه همه‌جا.

> [!example] فرم «سبک» آن
> برای بهره بردن به دو database نیاز ندارید. فقط serviceها را جدا کنید:
> ```csharp
> public interface IProductQueries { Task<ProductDto?> GetAsync(int id, CancellationToken ct); }
> public interface IProductCommands { Task<int> CreateAsync(CreateProductDto dto, CancellationToken ct); }
> ```

---

**قبلی:** [[52 - Problem Details]] · **بعدی:** [[54 - MediatR]] · **مرتبط:** [[85 - Anemic vs Rich Domain Model]]

#rest-api/cqrs
