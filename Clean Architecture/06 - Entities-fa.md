---
title: Entities
lang: fa
dir: rtl
chapter: 6
section: لایهٔ Domain
tags:
  - clean-architecture
  - entity
  - identity
  - business-logic
created: 2026-11-14
---

> [!abstract] فصل ۶ — لایهٔ Domain
> یک **کلاس** یک قالب بسیار عمومی برای یک object است. یک **entity** **اهمیت معنایی بیشتری** دارد: به یک **مفهوم business** — یک کارمند، یک دانشجو — و در نتیجه به **business logic** گره خورده است. با **Id** آن شناسایی می‌شود، نه با ویژگی‌هایش.

# ۶ — Entities

## کلاس در برابر Entity

> [!quote] Entities — ایده
> یک **کلاس** یک **قالب** برای یک object و یک **مفهوم بسیار عمومی** است. یک **entity** **اهمیت معنایی بیشتری** دارد و به یک **مفهوم** گره خورده است — و معمولاً به **business logic**. دربارهٔ یک **object واقعی** است: یک کارمند، یک دانشجو، …

| جنبه | کلاس | Entity |
| ------ | ----- | ------ |
| سطح | قالب عمومی | یک مفهوم از **این** business |
| با چه چیزی شناسایی می‌شود | نوعش | **Id** آن |
| business logic دارد | معمولاً نه | **بله** — قوانین روی آن زندگی می‌کنند |
| کجا زندگی می‌کند | هر جا | فقط لایهٔ **Domain** |

## قاعدهٔ هویت

> [!important] چه چیزی آن را entity می‌کند
> - **مالک یک هویت (`Id`)** است — و آن هویت هرگز تغییر نمی‌کند.
> - **ویژگی‌هایش** آزادانه **می‌توانند تغییر کنند**؛ object همان *چیز* باقی می‌ماند.
> - **قوانین business** آن توسط متدهای خودش اجرا می‌شوند، نه توسط caller.

```csharp
// Domain/Entities/Order.cs — no EF Core, no attributes from the outer layers
public sealed class Order
{
    public Guid Id { get; private set; }              // identity
    public CustomerId CustomerId { get; private set; } // reference by Id (see ch. 11)
    public Money Total { get; private set; }           // value object (ch. 7)
    public OrderStatus Status { get; private set; }    // attribute

    private Order() { }                                // for the ORM

    public static Order Place(CustomerId customerId, Money total)
    {
        if (total.Amount <= 0)
            throw new DomainException("An order must have a positive total.");

        return new Order { Id = Guid.NewGuid(), CustomerId = customerId, Total = total, Status = OrderStatus.Placed };
    }

    public void Pay()
    {
        if (Status != OrderStatus.Placed)
            throw new DomainException("Only a placed order can be paid.");
        Status = OrderStatus.Paid;
    }
}
```

> [!tip] آزمون
> *«اگر همهٔ ویژگی‌های این object تغییر کند، آیا هنوز همان چیز است؟»*
> **بله** → یک **Entity** است (مشتری‌ای که آدرس عوض می‌کند همان مشتری است).
> **نه** → یک **Value Object** است → [[07 - Value Objects]].

> [!warning] اشتباهات رایج در یک solution لایه‌ای
> - گذاشتن **`[Table]`، `[Column]`، `[Key]`** روی entity → اکنون Domain به infrastructure وابسته می‌شود. به‌جایش در لایهٔ Infrastructure map کنید.
> - expose کردن `public set;` همه‌جا → قوانین می‌توانند دور زده شوند؛ از private setter و متدهای business استفاده کنید.
> - استفادهٔ مستقیم از entity به‌عنوان **API DTO** → قرارداد روی wire و مدل به دلایل متفاوتی تغییر می‌کنند.

> [!info] بعدی
> نیمهٔ دیگر مدل چیست — objectهایی **بدون** هویت: [[07 - Value Objects]].

---

**قبلی:** [[05 - Domain Layer]] · **فهرست:** [[00 - Index]] · **بعدی:** [[07 - Value Objects]]

#clean-architecture/domain-layer
