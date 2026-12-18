---
title: Domain Serviceها
lang: fa
dir: rtl
chapter: 43
section: Eventها و Serviceها
tags:
  - ddd
  - domain-service
  - aggregates
created: 2026-11-14
---

> [!abstract] فصل ۴۳ — Eventها و Serviceها
> وقتی منطق **نمی‌تواند درون یک aggregate زندگی کند**، به یک **Domain Service** منتقل می‌شود — بی‌state، در domain layer، بیان‌شده با ubiquitous language.

# ۴۳ — Domain Serviceها

## تعریف

> [!quote] Domain Service
> domain serviceها objectهایی هستند که **business logic در domain layer** را پیاده می‌کنند و از **چند entity و value object** استفاده می‌کنند. عمدتاً برای **منطق محاسبه‌ای که به چند aggregate نیاز دارد** به کار می‌روند … یا برای **منطق پیچیده درون یک aggregate واحد**.

ادامهٔ تعریف، بازشکافته:

> **aggregateها** را می‌توان به‌اختصار **واحدهایی از objectها که هنگام به‌روزرسانی داده consistency را حفظ می‌کنند** توصیف کرد — بسته‌های مفهومی از entityها و value objectهای مرتبط. entityهایی که به یک aggregate تعلق دارند عموماً به **aggregateهای دیگر تعلق ندارند**.
>
> **مسئولیت application serviceها** است که domain serviceها را به aggregateها برسانند.

## چه وقت یک Domain Service توجیه دارد

| وضعیت | خانهٔ منطق |
| --------- | ------------------ |
| یک قاعده دربارهٔ **یک** aggregate | خودِ aggregate |
| یک محاسبه روی **چند** aggregate | **Domain Service** |
| هماهنگ‌سازی: بار، صدا، ذخیره، انتشار | **Application Service** (نه domain service) |
| I/O، HTTP، دیتابیس | هرگز در domain |

> [!warning] Domain Service در برابر Application Service
> یک **Domain Service** **قواعد کسب‌وکاری** دارد و هم‌گام و خالص است. یک **Application Service** **هماهنگ‌سازی use case** (تراکنش‌ها، repositoryها، eventها) دارد. قاتی‌کردنشان «service»هایی می‌سازد که هم کسب‌وکار هم دیتابیس را می‌شناسند — که همان anemic model با چند قدم اضافه است ([[33 - Domain Model]]).

## مثال

```csharp
// Domain layer — pure business policy, no I/O
public sealed class DiscountPolicy
{
    public Money Calculate(IReadOnlyCollection<Order> customerOrders, Customer customer)
    {
        if (customer.IsVip && customerOrders.Count >= 5)
            return Money.Percent(10, customerOrders.First().Currency);

        return Money.Zero(customerOrders.First().Currency);
    }
}
```

```csharp
// Application layer — orchestration only
public async Task<Money> GetDiscountAsync(CustomerId id)
{
    var customer = await _customers.GetAsync(id);
    var orders   = await _orders.GetForCustomerAsync(id);

    return _discountPolicy.Calculate(orders, customer);   // delegate the rule
}
```

## ویژگی‌ها

| ویژگی | چرا |
| -------------- | --- |
| **بی‌state** | همهٔ state از آرگومان‌ها می‌آید |
| **نام‌گذاری‌شده در UL** | `PricingPolicy`، نه `OrderHelper` |
| **بدون I/O** | بدون دیتابیس یا ساعت قابل تست |
| **در domain layer** | business logic است، نه زیرساخت |
| **درشت، نه زباله‌دان** | یک policy به ازای هر مفهوم |

> [!example] وقتی قاعده واقعاً پیچیده است
> وقتی تغییر state یک object **نیازمندی‌های زیاد همراه با قواعد زیاد** دارد، می‌توانیم آن را **پیچیدگی** بنامیم. دقیقاً همان‌جا یک سرویس اختصاصی یا یک model غنی‌تر aggregate ارزش هزینه‌اش را پیدا می‌کند — ببینید [[44 - Complexity]].

> [!tip] جایگزین یک سرویس
> پیش از ساختن یک Domain Service، بپرسید آیا منطق به **Value Object** تعلق دارد (یک محاسبه روی مقادیر) یا به **aggregate root** (یک قاعده روی فرزندانش). یک سرویس فقط وقتی پاسخ است که **هیچ‌کدام** نمی‌تواند صاحب قاعده باشد.

---

**قبلی:** [[42 - Domain Events]] · **فهرست:** [[00 - Index]] · **بعدی:** [[44 - Complexity]]
