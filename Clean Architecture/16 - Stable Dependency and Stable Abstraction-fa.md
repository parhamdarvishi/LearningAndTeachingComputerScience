---
title: Stable Dependency و Stable Abstraction
lang: fa
dir: rtl
chapter: 16
section: اصول Package
tags:
  - clean-architecture
  - sdp
  - sap
  - stability
  - abstractness
created: 2026-11-14
---

> [!abstract] فصل ۱۶ — اصول Package
> **SDP** — در جهت پایداری وابسته شو. **SAP** — یک package پایدار باید abstract باشد. با هم به شما می‌گویند *کدام* پروژه در solution می‌تواند به *کدام* وابسته باشد.

# ۱۶ — Stable Dependency و Stable Abstraction

## دو اصل

> [!quote] Stable Dependency Principle (SDP) · Stable Abstraction Principle (SAP)
> - **Stable Dependency Principle (SDP)** — در جهت **پایداری** وابسته شو.
> - **Stable Abstraction Principle (SAP)** — یک package **پایدار** باید **abstract** باشد.

| اصل | گزارهٔ یک‌خطی | چه چیزی را ممنوع می‌کند |
| --------- | ------------------ | --------------- |
| **SDP** | یک module فقط می‌تواند به moduleهای **پایدارتر** از خودش وابسته باشد | یک هستهٔ پایدار وابسته به یک جزئیات بی‌ثبات (`Domain` که به EF Core ارجاع می‌دهد) |
| **SAP** | پایدار = abstract؛ کد concrete متعلق به packageهای بی‌ثبات است | یک package پایدار اما **concrete** (سخت برای توسعه، پرریسک برای تغییر) |

## اندازه‌گیری پایداری

> [!info] دو متریک
> - **Instability** `I = Ce / (Ca + Ce)` — couplingهای *efferent* (خروجی) روی همهٔ couplingها. `I = 0` → حداکثر پایدار؛ `I = 1` → حداکثر بی‌ثبات.
> - **Abstractness** `A = abstract types / all types` در package. `A = 0` → کاملاً concrete؛ `A = 1` → کاملاً abstract.

```text
   A
   1 ┤  Zone of Uselessness            ✦ "ideal" line
     │  (abstract, nobody uses it)      A + I = 1
     │        ╲
     │         ╲
     │          ╲
     │           ╲
   0 ┤  Zone of Pain ──────────────────────────────  I
     0                                             1
```

| Zone | کجا | بوی بد |
| ---- | ----- | ----- |
| **Zone of Pain** | `A ≈ 0`، `I ≈ 0` — **پایدار و** concrete | هسته‌ای که concrete است و همه به آن وابسته‌اند |
| **Zone of Uselessness** | `A ≈ 1`، `I ≈ 1` — **abstract و** بی‌استفاده | interfaceهایی که هیچ‌کس پیاده یا صدا نمی‌زند |

## چطور به solution اعمال می‌شود

> [!important] نگاشت به چهار پروژه
> | پروژه | Instability `I` | Abstractness `A` | توضیح |
> | ------- | :-------------: | :--------------: | ------- |
> | **Domain** | **0** (به هیچ‌چیز وابسته نیست) | پایین–متوسط | به‌خاطر طراحی پایدار — عاری از فناوری نگهش دارید |
> | **Application** | پایین | متوسط | به داخل وابسته است؛ portها را اعلام می‌کند |
> | **Infrastructure** | بالا | پایین | adapterهای بی‌ثبات — آزادانه جایگزین کنید |
> | **WebApi** | **1** (هیچ‌چیز به آن وابسته نیست) | پایین | concreteترین و بی‌ثبات‌ترین انتها |

> [!example] راه‌حل Zone of Pain
> اگر `Application` باید یک فناوری را صدا بزند، یک **interface** (abstraction، بدون وابستگی) اعلام می‌کند و `Infrastructure` آن را پیاده می‌کند — همین یک حرکت `A` را در لایهٔ درونی بالا می‌برد و `I ≈ 0` را نگه می‌دارد:
> ```csharp
> // Application/Abstractions/Data/IApplicationDbContext.cs   (A ↑ on the stable side)
> public interface IApplicationDbContext
> {
>     Task<int> SaveChangesAsync(CancellationToken ct);
> }
>
> // Infrastructure/Persistence/ApplicationDbContext.cs        (concrete, volatile)
> public sealed class ApplicationDbContext : DbContext, IApplicationDbContext { /* … */ }
> ```

> [!tip] بررسی عملی
> برای هر ارجاع پروژهٔ جدید بپرسید: **«آیا مقصد از من پایدارتر است؟»** اگر نه، ارجاع را با یک interface جایگزین کنید. همین سؤال است که پروژهٔ `Application.Contracts` را توجیه می‌کند → [[13 - Application Contracts]].

> [!info] بعدی
> نیمهٔ دیگر داستان — انسجام درون یک package: [[17 - Principle of Package Cohesion]].

---

**قبلی:** [[15 - Presentation Layer]] · **فهرست:** [[00 - Index]] · **بعدی:** [[17 - Principle of Package Cohesion]]

#clean-architecture/principles
